import { getConsentManager, parseConsent, consentRevision } from './consent';
import { consentConfig } from './consent-config';
import { cleanEvent, safePageContext, type AnalyticsEvent, type EventParams } from './analytics-schema';

export function analyticsAllowed() {
 if (typeof window === 'undefined') return false;
 const manager = getConsentManager();
 const choice = manager?.getChoice();
 return Boolean(!manager?.internal && manager?.hasAnalytics && choice?.analytics && parseConsent(JSON.stringify(choice), consentRevision(consentConfig)));
}
export function track(name: AnalyticsEvent, params: EventParams = {}) {
 const manager = typeof window !== 'undefined' ? getConsentManager() : undefined;
 if (manager?.internal) return false;
 const choice = parseConsent(JSON.stringify(manager?.getChoice() ?? null), consentRevision(consentConfig));
 // mailto:/tel: links are measured by the Pixel's own listener; this covers the copy button.
 if (name === 'contact_click' && params.method === 'copy_email') manager?.trackMetaContact('copy_email');
 const recording = choice?.experience === true;
 const analytics = Boolean(manager?.hasAnalytics && choice?.analytics);
 // Consent Mode advanced: only the conversion goes out as a cookieless ping without consent.
 const cookieless = !analytics && Boolean(manager?.hasAnalytics) && name === 'generate_lead';
 if (!analytics && !recording && !cookieless) return false;
 const clean = cleanEvent(name, params);
 if (!clean) return false;
 if (recording && ['generate_lead', 'inquiry_submit', 'package_select', 'contact_click'].includes(name)) {
  (window as unknown as { clarity?: (...args: unknown[]) => void }).clarity?.('event', name);
 }
 if (!analytics && !cookieless) return recording;
 const context = safePageContext(location.href, document.referrer, document.title, choice?.googleAds === true);
 const { dataLayer, gtag } = window as unknown as { dataLayer: unknown[]; gtag?: (...args: unknown[]) => void };
 if (name.startsWith('calculator_') || name === 'dataset_download') {
  // Use the Google tag already initialized by GTM. Only send to Vizitor's GA4 destination.
  if (!gtag) return false;
  gtag('event', name, { ...clean, ...context, send_to: consentConfig.analyticsId });
 } else {
  // GTM merges nested data-layer objects. Clear the last event's parameters first.
  dataLayer.push({ vizitor_params: null });
  dataLayer.push({ event: 'vizitor_analytics', vizitor_event: name, vizitor_params: { ...clean, ...context } });
 }
 window.dispatchEvent(new CustomEvent('vizitor:analytics-event', { detail: { name, params: clean } }));
 return true;
}

// Google normalisation for enhanced conversions: trimmed, lowercase; gmail.com/googlemail.com without dots in the local part.
export function normalizeEmail(value: string) {
 const email = value.trim().toLowerCase();
 const [local, domain] = email.split('@');
 return domain === 'gmail.com' || domain === 'googlemail.com' ? local.replace(/\./g, '') + '@' + domain : email;
}
// Enhanced conversions: SHA-256 e-mail for Google, only with Google Ads consent, set before generate_lead.
export async function provideGoogleUserData(email: string) {
 const manager = typeof window !== 'undefined' ? getConsentManager() : undefined;
 const choice = parseConsent(JSON.stringify(manager?.getChoice() ?? null), consentRevision(consentConfig));
 if (!manager || manager.internal || !manager.hasAnalytics || !choice?.analytics || !choice.googleAds || !window.crypto?.subtle) return false;
 try {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(normalizeEmail(email)));
  const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.('set', 'user_data', { sha256_email_address: hash });
  return true;
 } catch { return false; }
}
