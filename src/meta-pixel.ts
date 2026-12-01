import { canRecordPage } from './analytics-schema';

type Pixel = ((...args: unknown[]) => void) & {
 callMethod?: (...args: unknown[]) => void;
 queue: unknown[];
 push?: Pixel;
 loaded?: boolean;
 version?: string;
};
export type MetaPixelWindow = Window & { fbq?: Pixel; _fbq?: Pixel };

export function createMetaPixel(win: MetaPixelWindow, id: string) {
 let loaded = false;
 const eligible = () => Boolean(id && /^(www\.)?vizitor\.hu$/.test(win.location.hostname) &&
   canRecordPage(win.location.href, win.document.referrer, true));

 return {
  eligible,
  started: () => loaded,
  apply(allowed: boolean) {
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
   win.fbq = win._fbq = fbq;
   loaded = true;
   fbq('consent', 'grant');
   fbq('set', 'autoConfig', false, id);
   fbq('init', id);
   fbq('trackSingle', id, 'PageView');

   const script = win.document.createElement('script');
   script.async = true;
   script.src = 'https://connect.facebook.net/en_US/fbevents.js';
   win.document.head.appendChild(script);
  },
  lead(eventId: string) {
   if (loaded && eligible() && /^vz_[a-f0-9]{32}$/.test(eventId)) {
    win.fbq?.('trackSingle', id, 'Lead', {}, { eventID: eventId });
   }
  },
 };
}
