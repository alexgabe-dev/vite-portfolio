import { canRecordPage } from './analytics-schema';

type Pixel = ((...args: unknown[]) => void) & {
 callMethod?: (...args: unknown[]) => void;
 queue: unknown[];
 push?: Pixel;
 loaded?: boolean;
 version?: string;
 disablePushState?: boolean;
};
export type MetaPixelWindow = Window & { fbq?: Pixel; _fbq?: Pixel };
export type MetaContactMethod = 'email' | 'phone' | 'copy_email';
export const META_EVENT_ENDPOINT = '/api/meta-event/';

// Random, single-use event ID shared by the Pixel and the Conversions API copy.
export function metaEventId(win: Window, prefix: 'vzp' | 'vzc') {
 const bytes = new Uint8Array(16);
 win.crypto.getRandomValues(bytes);
 return prefix + '_' + Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
}

export function createMetaPixel(win: MetaPixelWindow, id: string) {
 let loaded = false;
 let scriptReady = false;
 let granted = false;
 const pending: (() => void)[] = [];
 const eligible = () => Boolean(id && /^(www\.)?vizitor\.hu$/.test(win.location.hostname) &&
   canRecordPage(win.location.href, win.document.referrer, true));
 // Server copy waits for fbevents.js, so the first request already carries the _fbp cookie.
 const relay = (body: Record<string, string>) => {
  const send = () => {
   win.fetch?.(META_EVENT_ENDPOINT, { method: 'POST', keepalive: true, credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, url: win.location.origin + win.location.pathname }) })
    .catch(() => { /* Measurement must never affect the page. */ });
  };
  if (scriptReady) send(); else pending.push(send);
 };

 function contact(method: MetaContactMethod) {
  if (!loaded || !granted || !eligible()) return;
  const eventId = metaEventId(win, 'vzc');
  win.fbq?.('trackSingle', id, 'Contact', { contact_method: method }, { eventID: eventId });
  relay({ event_name: 'Contact', event_id: eventId, method });
 }

 return {
  eligible,
  started: () => loaded,
  apply(allowed: boolean) {
   granted = allowed;
   if (!allowed) {
    if (loaded) win.fbq?.('consent', 'revoke');
    return;
   }
   if (loaded || win.fbq || !eligible()) return;

   const fbq: Pixel = Object.assign(function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(arguments);
   }, { queue: [] as unknown[], loaded: true, version: '2.0' });
   fbq.push = fbq;
   // Pages are full documents; history/hash changes must not create extra, unpaired PageViews.
   fbq.disablePushState = true;
   win.fbq = win._fbq = fbq;
   loaded = true;
   fbq('consent', 'grant');
   fbq('set', 'autoConfig', false, id);
   fbq('init', id);
   const pageViewId = metaEventId(win, 'vzp');
   fbq('trackSingle', id, 'PageView', {}, { eventID: pageViewId });
   relay({ event_name: 'PageView', event_id: pageViewId });

   const script = win.document.createElement('script');
   script.async = true;
   script.src = 'https://connect.facebook.net/en_US/fbevents.js';
   const flush = () => { if (scriptReady) return; scriptReady = true; win.setTimeout(() => pending.splice(0).forEach(send => send()), 0); };
   script.onload = flush;
   // Blocked Pixel script: the server copy still carries IP and user agent.
   script.onerror = flush;
   win.document.head.appendChild(script);
   win.document.addEventListener('click', event => {
    const link = (event.target as Element | null)?.closest?.('a[href^="mailto:"], a[href^="tel:"]');
    if (link) contact(link.getAttribute('href')!.startsWith('tel:') ? 'phone' : 'email');
   }, { capture: true, passive: true });
  },
  lead(eventId: string) {
   if (loaded && granted && eligible() && /^vz_[a-f0-9]{32}$/.test(eventId)) {
    win.fbq?.('trackSingle', id, 'Lead', { lead_source: 'website_inquiry' }, { eventID: eventId });
   }
  },
  contact,
 };
}
