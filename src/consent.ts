import { safePageContext, canRecordPage } from './analytics-schema';
import { createMetaPixel, type MetaContactMethod, type MetaPixelWindow } from './meta-pixel';
export const CONSENT_KEY = 'vizitor.consent.v1';
// Owner/test browsers: /?belso=1 turns every measurement off in this browser, /?belso=0 turns it back on.
export const INTERNAL_KEY = 'vizitor.internal';
export const CONSENT_MAX_AGE = 180 * 24 * 60 * 60 * 1000;
export type ConsentChoice = { analytics: boolean; experience: boolean; meta: boolean; googleAds: boolean; savedAt: number; revision: string };
export type ConsentConfig = { analyticsId?: string; gtmId?: string; clarityId?: string; metaPixelId?: string };
type ConsentWindow = MetaPixelWindow & typeof globalThis & {
 dataLayer?: unknown[];
 gtag?: (...args: unknown[]) => void;
 clarity?: ((...args: unknown[]) => void) & { q?: IArguments[] };
};
export function consentRevision(config: ConsentConfig) { return '2026-12-18.2:' + (config.analyticsId || 'none') + ':' + (config.clarityId || 'none') + (config.metaPixelId ? ':meta:' + config.metaPixelId : ''); }
export function parseConsent(raw: string | null, revision: string, now = Date.now()): ConsentChoice | null {
 try {
  const value = JSON.parse(raw || 'null');
  return value && value.revision === revision && typeof value.analytics === 'boolean' && typeof value.experience === 'boolean' &&
   Number.isFinite(value.savedAt) && value.savedAt <= now && now - value.savedAt < CONSENT_MAX_AGE
   ? { analytics: value.analytics, experience: value.experience, meta: value.meta === true, googleAds: value.analytics && value.googleAds === true, savedAt: value.savedAt, revision } : null;
 } catch { return null; }
}
export function consentSignals(analytics: boolean, googleAds = false) {
 const adMeasurement = analytics && googleAds ? 'granted' : 'denied';
 return { analytics_storage: analytics ? 'granted' : 'denied', ad_storage: adMeasurement,
  ad_user_data: adMeasurement, ad_personalization: 'denied', personalization_storage: 'denied',
  functionality_storage: 'denied', security_storage: 'granted' };
}
export function createConsentManager(win: ConsentWindow, config: ConsentConfig) {
 const analyticsId = /^G-[A-Z0-9]+$/.test(config.analyticsId || '') ? config.analyticsId! : '';
 const gtmId = /^GTM-[A-Z0-9]+$/.test(config.gtmId || '') ? config.gtmId! : '';
 const hasAnalytics = Boolean(analyticsId && gtmId);
 const clarityId = /^[a-z0-9]{5,30}$/.test(config.clarityId || '') ? config.clarityId! : '';
 const metaPixelId = /^\d{10,25}$/.test(config.metaPixelId || '') ? config.metaPixelId! : '';
 const revision = consentRevision({ analyticsId, clarityId, metaPixelId });
 const pixel = createMetaPixel(win, metaPixelId);
 const read = () => {
  try {
   const raw = win.localStorage.getItem(CONSENT_KEY);
   const parsed = parseConsent(raw, revision);
   if (raw && !parsed) win.localStorage.removeItem(CONSENT_KEY);
   return parsed;
  } catch { return null; }
 };
 let internal = false;
 try {
  const flag = new URLSearchParams(win.location.search ?? '').get('belso');
  if (flag === '1') win.localStorage.setItem(INTERNAL_KEY, '1');
  if (flag === '0') win.localStorage.removeItem(INTERNAL_KEY);
  internal = win.localStorage.getItem(INTERNAL_KEY) === '1';
 } catch { /* Storage blocked: measure normally. */ }
 let choice = read();
 // Effective permissions: an internal browser behaves as if everything was declined.
 const active = () => internal ? null : choice;
 let loaded = false;
 let clarityLoaded = false;
 let googleAdsActive = false;
 win.dataLayer = win.dataLayer || [];
 win.gtag = win.gtag || function () { win.dataLayer!.push(arguments); };
 // The inline head bootstrap runs first; keep tests and alternative entry points fail-closed too.
 if (!win.dataLayer.length) win.gtag('consent', 'default', consentSignals(false));
 const announce = () => win.dispatchEvent(new win.Event('vizitor:consent-change'));
 function clearCookies(pattern: RegExp) {
  const domains = ['', ...win.location.hostname.split('.').map((_, i, parts) => parts.slice(i).join('.'))];
  const paths = ['/', ...win.location.pathname.split('/').filter(Boolean).map((_, i, parts) => '/' + parts.slice(0, i + 1).join('/'))];
  for (const cookie of win.document.cookie.split(';')) {
   const name = cookie.trim().split('=')[0];
   if (!pattern.test(name)) continue;
   for (const domain of domains) for (const path of paths) {
    win.document.cookie = name + '=; Max-Age=0; path=' + path + (domain ? '; domain=' + domain : '') + '; SameSite=Lax';
   }
  }
 }
 // FP* cookies come from the server-side GTM (tracking.vizitor.hu) on the same site.
 const clearAnalyticsCookies = () => clearCookies(/^(_ga($|_)|_gid$|_gat($|_)|_gac_|FPLC$|FPID$|FPGSID$|FPAU$|FPGCL)/);
 const clearClarityCookies = () => {
  clearCookies(/^_cl(ck|sk)$/);
  try { win.sessionStorage.removeItem('CLID'); win.sessionStorage.removeItem('_cltk'); } catch { /* Optional storage may be blocked. */ }
 };
 function applyClarity() {
  const allowed = Boolean(clarityId && active()?.experience && !win.document.querySelector('[data-vizitor-no-replay]') && canRecordPage(win.location.href, win.document.referrer));
  if (!allowed) {
   if (clarityLoaded) win.clarity?.('stop');
   clearClarityCookies(); return;
  }
  win.clarity = win.clarity || function () { (win.clarity!.q = win.clarity!.q || []).push(arguments); };
  win.clarity('consentv2', { analytics_Storage: 'granted', ad_Storage: 'denied' });
  if (clarityLoaded) return;
  clarityLoaded = true;
  const script = win.document.createElement('script'); script.async = true;
  script.src = 'https://www.clarity.ms/tag/' + clarityId; script.dataset.vizitorClarity = '';
  win.document.head.appendChild(script);
 }
 // Consent Mode v2 advanced: the Google tag always loads (except internal browsers) with denied defaults.
 // Without consent it sends only cookieless, identifier-free pings for page_view and generate_lead.
 let grantedAnalytics = false;
 function apply() {
  const allowed = Boolean(hasAnalytics && active()?.analytics);
  googleAdsActive = allowed && active()?.googleAds === true;
  clearCookies(/^cookieyes-consent$/);
  if (!googleAdsActive) clearCookies(/^_gcl_[a-z0-9_]+$/);
  pixel.apply(Boolean(active()?.meta));
  if (!active()?.meta) clearCookies(/^_fb[pc]$/);
  applyClarity();
  if (analyticsId) (win as unknown as Record<string, unknown>)['ga-disable-' + analyticsId] = internal || !hasAnalytics;
  win.gtag!('consent', 'update', consentSignals(allowed, googleAdsActive));
  if (!allowed) clearAnalyticsCookies();
  if (internal || !hasAnalytics) return;
  // Keep the Google tag's default page context in sync when the ad measurement choice changes.
  const context = safePageContext(win.location.href, win.document.referrer, win.document.title, googleAdsActive);
  win.gtag!('set', { page_location: context.page_location, page_referrer: context.page_referrer });
  grantedAnalytics ||= allowed;
  // No repeated page_view after a later grant (no double counting): the next event carries the same
  // page_location (campaign parameters) and page_referrer, so the session keeps its source.
  if (loaded) return;
  loaded = true;
  win.dataLayer!.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  win.dataLayer!.push({ event: 'vizitor_analytics', vizitor_event: 'page_view', vizitor_params: context });
  const script = win.document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtm.js?id=' + gtmId;
  script.dataset.vizitorAnalytics = '';
  win.document.head.appendChild(script);
 }
 function save(analytics: boolean, experience = false, meta = false, googleAds = false) {
  const revoke = (grantedAnalytics && !analytics) || (googleAdsActive && !googleAds) || (clarityLoaded && !experience) || (pixel.started() && !meta);
  choice = { analytics: hasAnalytics && analytics, experience: Boolean(clarityId && experience), meta: Boolean(metaPixelId && meta), googleAds: hasAnalytics && analytics && googleAds, savedAt: Date.now(), revision };
  let persisted = true;
  try { win.localStorage.setItem(CONSENT_KEY, JSON.stringify(choice)); } catch {
   persisted = false;
   // If a quota error prevents saving a rejection, do not retain an earlier grant.
   try { win.localStorage.removeItem(CONSENT_KEY); } catch { /* In-memory denial still disables collection. */ }
  }
  apply(); announce();
  // A fresh document removes the running library as well as its timers/listeners.
  if (revoke && persisted) win.location.reload();
  return persisted;
 }
 const sync = (event: StorageEvent) => {
  if (event.key !== CONSENT_KEY && event.key !== null) return;
  const hadGoogleAds = googleAdsActive;
  choice = read();
  apply(); announce();
  if ((grantedAnalytics && !choice?.analytics) || (hadGoogleAds && !googleAdsActive) || (clarityLoaded && !choice?.experience) || (pixel.started() && !choice?.meta)) win.location.reload();
 };
 win.addEventListener('storage', sync);
 // Respect expiry in a long-open or restored tab too, not only at navigation.
 const refresh = () => {
  if (win.document.visibilityState === 'hidden') return;
  if (choice && !parseConsent(JSON.stringify(choice), revision)) {
   choice = read(); apply(); announce(); if ((grantedAnalytics && !choice?.analytics) || (clarityLoaded && !choice?.experience) || (pixel.started() && !choice?.meta)) win.location.reload();
  }
 };
 win.document.addEventListener('visibilitychange', refresh);
 win.addEventListener('pageshow', refresh);
 const expiryTimer = win.setInterval(refresh, 60000);
 apply();
 return {
  getChoice: () => choice,
  hasAnalytics,
  hasExperience: Boolean(clarityId),
  hasMeta: Boolean(metaPixelId),
  internal,
  metaLeadAllowed: () => Boolean(!internal && choice?.meta && parseConsent(JSON.stringify(choice), revision)?.meta && pixel.eligible()),
  trackMetaLead: (eventId: string) => {
   if (!internal && choice?.meta && parseConsent(JSON.stringify(choice), revision)?.meta) pixel.lead(eventId);
  },
  trackMetaContact: (method: MetaContactMethod) => {
   if (!internal && choice?.meta && parseConsent(JSON.stringify(choice), revision)?.meta) pixel.contact(method);
  },
  save,
  openSettings: () => win.dispatchEvent(new win.Event('vizitor:consent-open')),
  destroy: () => { win.removeEventListener('storage', sync); win.removeEventListener('pageshow', refresh); win.document.removeEventListener('visibilitychange', refresh); win.clearInterval(expiryTimer); },
 };
}
let manager: ReturnType<typeof createConsentManager>;
export function initConsent(config: ConsentConfig) { manager ||= createConsentManager(window, config); return manager; }
export function getConsentManager() { return manager; }
export function openConsentSettings() { manager?.openSettings(); }
