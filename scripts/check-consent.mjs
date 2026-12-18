import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import { readFile, mkdir } from 'node:fs/promises';
await mkdir('.cache', { recursive: true });
await build({ entryPoints: ['src/consent.ts'], outfile: '.cache/check-consent-module.mjs', bundle: true, platform: 'node', format: 'esm' });
const { CONSENT_KEY, CONSENT_MAX_AGE, parseConsent, consentSignals, consentRevision, createConsentManager } = await import(pathToFileURL(process.cwd() + '/.cache/check-consent-module.mjs'));
const config = { analyticsId: 'G-6XTDE9Y48B', gtmId: 'GTM-KGN8CMBL' };
const revision = consentRevision(config);
const record = (analytics, savedAt = Date.now(), version = revision) => JSON.stringify({ analytics, experience: false, savedAt, revision: version });
function fake(raw = null, storageFails = false) {
 const store = new Map(raw ? [[CONSENT_KEY, raw]] : []);
 const listeners = new Map(); const scripts = []; const cookieWrites = [];
 const win = {
  Event, dataLayer: [],
  localStorage: { getItem: k => { if (storageFails) throw Error('blocked'); return store.get(k) || null; }, setItem: (k, v) => { if (storageFails) throw Error('blocked'); store.set(k, v); }, removeItem: k => store.delete(k) },
  location: { href: 'https://vizitor.hu/kapcsolat/', origin: 'https://vizitor.hu', hostname: 'vizitor.hu', pathname: '/kapcsolat/', reload: () => { win.reloads++; } },
  document: { title: 'Vizitor', referrer: '', visibilityState: 'visible', head: { appendChild: s => scripts.push(s) }, createElement: () => ({ dataset: {} }), querySelector: () => null, addEventListener() {}, removeEventListener() {} },
  reloads: 0, setInterval: () => 1, clearInterval() {}, setTimeout: fn => fn(), crypto: globalThis.crypto,
  relayed: [], fetch: (url, options) => { win.relayed.push({ url, body: JSON.parse(options.body) }); return Promise.resolve(new Response(null, { status: 204 })); },
  addEventListener: (name, fn) => listeners.set(name, fn), removeEventListener: name => listeners.delete(name), dispatchEvent: event => { listeners.get(event.type)?.(event); return true; },
 };
 Object.defineProperty(win.document, 'cookie', { get: () => '_ga=old; _ga_6XTDE9Y48B=old; FPLC=old; cookieyes-consent=old; _gcl_au=old; _fbp=old; session=keep', set: v => cookieWrites.push(v) });
 return { win, scripts, store, cookieWrites, listeners };
}
for (const raw of [null, '{', '{}', record(true, Date.now() - CONSENT_MAX_AGE), record(true, Date.now() + 10000), record(true, Date.now(), 'old-version'), JSON.stringify({ analytics: 'true', savedAt: Date.now(), revision })]) assert.equal(parseConsent(raw, revision), null);
assert.equal(parseConsent(record(false), revision).analytics, false);
assert.equal(parseConsent(record(true), revision).analytics, true);
const fresh = fake(); const manager = createConsentManager(fresh.win, config);
// Consent Mode advanced: GTM loads before consent with every signal denied and only a cookieless page_view.
assert.deepEqual(fresh.scripts.map(s => s.src), ['https://www.googletagmanager.com/gtm.js?id=GTM-KGN8CMBL']); assert.equal(manager.getChoice(), null);
assert.equal(fresh.win['ga-disable-' + config.analyticsId], false);
assert.equal(fresh.win.dataLayer.filter(args => args[0] === 'consent').at(-1)[2].analytics_storage, 'denied');
for(const name of ['cookieyes-consent','_gcl_au','_fbp']) assert.ok(fresh.cookieWrites.some(value=>value.startsWith(name+'=')));
assert.deepEqual([...fresh.win.dataLayer[0]].slice(0, 2), ['consent', 'default']);
assert.deepEqual(fresh.win.dataLayer[0][2], consentSignals(false));
manager.save(false); assert.equal(fresh.scripts.length, 1); assert.equal(JSON.parse(fresh.store.get(CONSENT_KEY)).analytics, false);
manager.save(true); assert.equal(fresh.scripts.length, 1); assert.equal(fresh.scripts[0].src, 'https://www.googletagmanager.com/gtm.js?id=GTM-KGN8CMBL');
assert.ok(!fresh.win.dataLayer.some(command => command[0] === 'config'));
const layerEvents = fresh.win.dataLayer.filter(entry => entry.event);
assert.deepEqual(layerEvents.map(entry => entry.event), ['gtm.js', 'vizitor_analytics']);
assert.equal(layerEvents[1].vizitor_event, 'page_view');
assert.equal(layerEvents[1].vizitor_params.page_location, fresh.win.location.href);
manager.save(true); assert.equal(fresh.scripts.length, 1);
for (const command of fresh.win.dataLayer.filter(args => args[0] === 'consent')) {
 for (const name of ['ad_storage', 'ad_user_data', 'ad_personalization']) assert.equal(command[2][name], 'denied');
}
manager.save(false); assert.equal(fresh.win.reloads, 1); assert.equal(fresh.win.dataLayer.filter(args => args[0] === 'consent').at(-1)[2].analytics_storage, 'denied');
assert.ok(fresh.cookieWrites.some(value => value.startsWith('_ga='))); assert.ok(fresh.cookieWrites.some(value => value.startsWith('FPLC='))); assert.ok(!fresh.cookieWrites.some(value => value.startsWith('session=')));
const accepted = fake(record(true)); createConsentManager(accepted.win, config); assert.equal(accepted.scripts.length, 1);
const rejected = fake(record(false)); createConsentManager(rejected.win, config); assert.equal(rejected.scripts.length, 1);
const expired = fake(record(true, Date.now() - CONSENT_MAX_AGE)); assert.equal(createConsentManager(expired.win, config).getChoice(), null); assert.equal(expired.scripts.length, 1); assert.equal(expired.store.has(CONSENT_KEY), false);
const deniedStorage = fake(null, true); const memory = createConsentManager(deniedStorage.win, config); assert.equal(memory.save(true), false); assert.equal(memory.getChoice().analytics, true); memory.save(false); assert.equal(deniedStorage.win.dataLayer.filter(args => args[0] === 'consent').at(-1)[2].analytics_storage, 'denied');
const crossTab = fake(record(true)); createConsentManager(crossTab.win, config); crossTab.store.set(CONSENT_KEY, record(false)); crossTab.listeners.get('storage')({ key: CONSENT_KEY }); assert.equal(crossTab.win.reloads, 1);
const unavailable = fake(); const noTags = createConsentManager(unavailable.win, {}); noTags.save(true); assert.equal(unavailable.scripts.length, 0); assert.equal(noTags.getChoice().analytics, false);
const campaignLanding = 'https://vizitor.hu/weboldalkeszites/?gclid=Fixture-123&utm_medium=cpc';
const adCookies = writes => writes.some(value => value.startsWith('_gcl_au='));
const googleUpdate = test => test.win.dataLayer.filter(args => args[0] === 'consent').at(-1)[2];
const landingEvent = test => test.win.dataLayer.find(entry => entry.vizitor_event === 'page_view');
const analyticsOnly = fake(); analyticsOnly.win.location.href = campaignLanding;
createConsentManager(analyticsOnly.win, config).save(true);
assert.equal(googleUpdate(analyticsOnly).ad_storage, 'denied');
assert.equal(landingEvent(analyticsOnly).vizitor_params.page_location, 'https://vizitor.hu/weboldalkeszites/?utm_medium=cpc');
assert.equal(adCookies(analyticsOnly.cookieWrites), true);
const ads = fake(); ads.win.location.href = campaignLanding;
const adsManager = createConsentManager(ads.win, config);
adsManager.save(false, false, false, true);
assert.equal(adsManager.getChoice().googleAds, false);
assert.equal(ads.scripts.length, 1);
ads.cookieWrites.length = 0;
adsManager.save(true, false, false, true);
assert.deepEqual(googleUpdate(ads), { ...consentSignals(true), ad_storage: 'granted', ad_user_data: 'granted' });
assert.equal(new URL(landingEvent(ads).vizitor_params.page_location).searchParams.get('gclid'), null);
assert.equal(new URL(ads.win.dataLayer.filter(args => args[0] === 'set' && args[1]?.page_location).at(-1)[1].page_location).searchParams.get('gclid'), 'Fixture-123');
assert.equal(adCookies(ads.cookieWrites), false);
assert.equal(ads.scripts.length, 1);
const followingPage = fake(ads.store.get(CONSENT_KEY));
createConsentManager(followingPage.win, config);
assert.equal(googleUpdate(followingPage).ad_storage, 'granted');
assert.equal(adCookies(followingPage.cookieWrites), false);
assert.equal(landingEvent(followingPage).vizitor_params.page_location, 'https://vizitor.hu/kapcsolat/');
adsManager.save(true);
assert.equal(googleUpdate(ads).ad_storage, 'denied');
assert.equal(adCookies(ads.cookieWrites), true);
assert.equal(ads.win.reloads, 1);
assert.equal(ads.win.dataLayer.filter(entry => entry.vizitor_event === 'page_view').length, 1);
const adsCrossTab = createConsentManager(followingPage.win, config);
followingPage.store.set(CONSENT_KEY, record(true));
followingPage.listeners.get('storage')({ key: CONSENT_KEY });
assert.equal(adsCrossTab.getChoice().googleAds, false);
assert.equal(followingPage.win.reloads, 1);
const html = await readFile('dist/index.html', 'utf8');
const { readdir } = await import('node:fs/promises');
async function checkPages(directory) {
 for (const entry of await readdir(directory, { withFileTypes: true })) {
  const name = directory + '/' + entry.name;
  if (entry.isDirectory()) await checkPages(name);
  else if (entry.name.endsWith('.html')) {
   const page = await readFile(name, 'utf8');
   assert.ok(page.indexOf("gtag('consent','default'") >= 0, name + ': missing default');
   assert.ok(page.indexOf("gtag('consent','default'") < page.indexOf('type="module"'), name + ': late default');
   assert.ok(page.includes('Sütibeállítások'), name + ': missing settings');
   assert.ok(page.includes('consent-google-ads'), name + ': missing Google Ads measurement choice');
   assert.ok(!/<script[^>]+src=["'][^"']*(googletagmanager|google-analytics|cookieyes|clarity\.ms|connect\.facebook\.net)/i.test(page), name + ': ungated tag');
  }
 }
}
await checkPages('dist');
const own = test => test.scripts.filter(script => !String(script.src).includes('googletagmanager.com'));
const withClarity = { ...config, clarityId: 'zi62e7q2g4' };
const clarityOnly = fake(); const clarityManager = createConsentManager(clarityOnly.win, withClarity);
assert.equal(own(clarityOnly).length, 0);
clarityManager.save(false, true);
assert.deepEqual(own(clarityOnly).map(s => s.src), ['https://www.clarity.ms/tag/zi62e7q2g4']);
assert.deepEqual([...clarityOnly.win.clarity.q[0]], ['consentv2', { analytics_Storage: 'granted', ad_Storage: 'denied' }]);
clarityManager.save(false, true); assert.equal(own(clarityOnly).length, 1);
clarityManager.save(false, false); assert.equal(clarityOnly.win.reloads, 1);
assert.deepEqual([...clarityOnly.win.clarity.q.at(-1)], ['stop']);
const both = fake(); const bothManager = createConsentManager(both.win, withClarity);
bothManager.save(true, true); assert.equal(both.scripts.length, 2); bothManager.save(true, true); assert.equal(both.scripts.length, 2);
const noReplay = fake();
noReplay.win.document.querySelector = selector => selector === '[data-vizitor-no-replay]' ? {} : null;
createConsentManager(noReplay.win, withClarity).save(true, true);
assert.deepEqual(own(noReplay), []);
const privateUrl = fake(); privateUrl.win.location.href = 'https://vizitor.hu/kapcsolat/?email=visitor@example.com';
createConsentManager(privateUrl.win, withClarity).save(false, true); assert.equal(own(privateUrl).length, 0);
assert.equal(parseConsent(record(true), consentRevision(withClarity)), null);
const metaConfig = { ...withClarity, metaPixelId: '123456789012345' };
const meta = fake(record(true, Date.now(), consentRevision(withClarity)));
const metaManager = createConsentManager(meta.win, metaConfig);
assert.equal(metaManager.getChoice(), null);
assert.equal(own(meta).length, 0);
metaManager.save(false, false, true);
assert.deepEqual(own(meta).map(script => script.src), ['https://connect.facebook.net/en_US/fbevents.js']);
assert.ok(metaManager.metaLeadAllowed());
assert.equal(meta.win.fbq.disablePushState, true);
const pageView = [...meta.win.fbq.queue.find(args => args[2] === 'PageView')];
assert.match(pageView[4].eventID, /^vzp_[a-f0-9]{32}$/);
assert.equal(meta.win.relayed.length, 0);
own(meta)[0].onload();
assert.deepEqual(meta.win.relayed, [{ url: '/api/meta-event/', body: { event_name: 'PageView', event_id: pageView[4].eventID, url: 'https://vizitor.hu/kapcsolat/' } }]);
metaManager.trackMetaContact('copy_email');
const contactEvent = [...meta.win.fbq.queue.at(-1)];
assert.deepEqual(contactEvent.slice(0, 4), ['trackSingle', metaConfig.metaPixelId, 'Contact', { contact_method: 'copy_email' }]);
assert.deepEqual(meta.win.relayed.at(-1).body, { event_name: 'Contact', event_id: contactEvent[4].eventID, method: 'copy_email', url: 'https://vizitor.hu/kapcsolat/' });
metaManager.trackMetaLead('vz_' + 'a'.repeat(32));
assert.deepEqual([...meta.win.fbq.queue.at(-1)], ['trackSingle', metaConfig.metaPixelId, 'Lead', { lead_source: 'website_inquiry' }, { eventID: 'vz_' + 'a'.repeat(32) }]);
metaManager.save(false, false, false);
assert.equal(meta.win.reloads, 1);
assert.deepEqual([...meta.win.fbq.queue.at(-1)], ['consent', 'revoke']);
assert.equal(metaManager.metaLeadAllowed(), false);
const relayedBefore = meta.win.relayed.length;
metaManager.trackMetaContact('email');
assert.equal(meta.win.relayed.length, relayedBefore);
const internalBrowser = fake(); internalBrowser.win.location.search = '?belso=1';
const internalManager = createConsentManager(internalBrowser.win, metaConfig);
internalManager.save(true, true, true, true);
assert.equal(internalManager.internal, true); assert.equal(internalBrowser.scripts.length, 0); assert.equal(internalManager.metaLeadAllowed(), false);
assert.equal(internalBrowser.store.get('vizitor.internal'), '1');
const backOn = fake(); backOn.store.set('vizitor.internal', '1'); backOn.win.location.search = '?belso=0';
createConsentManager(backOn.win, metaConfig).save(true, false, true);
assert.equal(backOn.store.has('vizitor.internal'), false); assert.ok(backOn.scripts.length > 0);
const privateMeta = fake();
privateMeta.win.location.href = 'https://vizitor.hu/kapcsolat/?email=visitor@example.com';
createConsentManager(privateMeta.win, metaConfig).save(false, false, true);
assert.equal(own(privateMeta).length, 0);

assert.ok(html.indexOf("gtag('consent','default'") < html.indexOf('type="module"'));
assert.ok(!/<script[^>]+src=["'][^"']*(googletagmanager|google-analytics|cookieyes|clarity\.ms)/i.test(html));
assert.ok(html.includes('Sütibeállítások'));
assert.ok(!/GTM-KGN8CMBL|cdn-cookieyes/.test(html));
console.log('Consent checks passed: advanced Consent Mode (denied defaults, cookieless page_view only), all v2 signals, valid/expired/changed records, equal persistence, single loader, withdrawal + cookie cleanup, cross-tab withdrawal, blocked storage, absent IDs and HTML ordering.');
