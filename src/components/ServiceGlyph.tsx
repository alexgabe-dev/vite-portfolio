import type { ReactNode } from 'react';

/*
 * Line icons drawn for the services page on a 24px grid (1.5px stroke, round caps).
 * Elements with className "ga" pick up the orange accent; "gd" paths draw themselves in on reveal.
 * Area icons use a 48px grid and carry small looping details animated in CSS.
 */
// Built on first use: top-level JSX would count as a side effect and pull this module into the main bundle.
const buildGlyphs = () => ({
  browser: <><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M3 9h18"/><circle className="ga" cx="6" cy="6.8" r=".6" fill="currentColor" stroke="none"/><path className="gd" d="M7 13h6m-6 3h10"/></>,
  target: <><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle className="ga" cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/></>,
  cart: <><path d="M3 4h2.3l2.2 10.5h10.3L20 7.5H6.2"/><circle cx="9" cy="18.5" r="1.4"/><circle cx="16.5" cy="18.5" r="1.4"/><path className="ga gd" d="M10.5 10.8h5"/></>,
  app: <><rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect className="ga" x="13.5" y="13.5" width="7.5" height="7.5" rx="3.75"/></>,
  refresh: <><path d="M19.5 9A8 8 0 0 0 5.2 7.5M4.5 15a8 8 0 0 0 14.3 1.5"/><path className="ga" d="M19.8 4v5h-5M4.2 20v-5h5"/></>,
  code: <><path d="m8 7-5 5 5 5m8-10 5 5-5 5"/><path className="ga" d="m13.5 4.5-3 15"/></>,
  shield: <><path d="M12 3 4.5 6v5.5c0 4.7 3.2 8 7.5 9.5 4.3-1.5 7.5-4.8 7.5-9.5V6L12 3Z"/><path className="ga gd" d="m8.8 12 2.2 2.2 4.4-4.6"/></>,
  layers: <><path d="m12 3.5 9 4.5-9 4.5L3 8l9-4.5Z"/><path d="m3 12 9 4.5 9-4.5"/><path className="ga" d="m3 16 9 4.5 9-4.5"/></>,
  scan: <><path d="M3 8V5.5A2.5 2.5 0 0 1 5.5 3H8m8 0h2.5A2.5 2.5 0 0 1 21 5.5V8m0 8v2.5a2.5 2.5 0 0 1-2.5 2.5H16m-8 0H5.5A2.5 2.5 0 0 1 3 18.5V16"/><path className="ga gd" d="M3.5 12h17"/></>,
  heading: <><path d="M5 5v14M13 5v14M5 12h8"/><path className="ga" d="M16.5 9.5 19 8v11"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/><path className="ga gd" d="M7.8 10.5a2.7 2.7 0 0 1 2.7-2.7"/></>,
  sparkle: <><path d="M10 3.5c.6 3.9 2.6 5.9 6.5 6.5-3.9.6-5.9 2.6-6.5 6.5-.6-3.9-2.6-5.9-6.5-6.5 3.9-.6 5.9-2.6 6.5-6.5Z"/><path className="ga" d="M18 14.5c.3 1.9 1.2 2.8 3 3-1.8.3-2.7 1.2-3 3-.3-1.8-1.2-2.7-3-3 1.8-.2 2.7-1.1 3-3Z"/></>,
  braces: <><path d="M8 4H7a2 2 0 0 0-2 2v3.5a2 2 0 0 1-2 2v1a2 2 0 0 1 2 2V18a2 2 0 0 0 2 2h1m8-16h1a2 2 0 0 1 2 2v3.5a2 2 0 0 0 2 2v1a2 2 0 0 0-2 2V18a2 2 0 0 1-2 2h-1"/><circle className="ga" cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/></>,
  pin: <><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle className="ga" cx="12" cy="10" r="2.3"/></>,
  route: <><circle cx="6" cy="18" r="2.2"/><circle className="ga" cx="18" cy="6" r="2.2"/><path className="gd" d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/></>,
  chart: <><path d="M3.5 20.5h17"/><path d="M6.5 16.5v-4m5 4V8m5 8.5v-6"/><path className="ga gd" d="m5 9 5-4.5 4 3 5-4"/></>,
  'search-ad': <><rect x="3" y="5" width="18" height="14" rx="2.5"/><path className="ga" d="M6.5 15.5 8.7 9l2.2 6.5M7.3 13.5h2.8"/><path d="M13.5 9.5h4m-4 3h4m-4 3h2.5"/></>,
  social: <><path d="M4 18.5V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6.5a3 3 0 0 1-3 3H8.5L4 20"/><path className="ga" d="M12 13.5s-3.2-1.8-3.2-4A1.8 1.8 0 0 1 12 8.3a1.8 1.8 0 0 1 3.2 1.2c0 2.2-3.2 4-3.2 4Z"/></>,
  repeat: <><path d="M4 11V9.5A3.5 3.5 0 0 1 7.5 6H20m0 0-3-3m3 3-3 3"/><path className="ga" d="M20 13v1.5a3.5 3.5 0 0 1-3.5 3.5H4m0 0 3 3m-3-3 3-3"/></>,
  magnet: <><path d="M5 4h4v8a3 3 0 0 0 6 0V4h4v8a7 7 0 0 1-14 0V4Z"/><path className="ga" d="M5 8h4m6 0h4"/></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle className="ga" cx="8.5" cy="9.5" r="1.8"/><path d="m3.5 17 5-4.5 4 3.5 3-2.5 5 4"/></>,
  funnel: <><path d="M3.5 4.5h17l-6.5 8v6l-4 2v-8l-6.5-8Z"/><path className="ga gd" d="M7 8.5h10"/></>,
  tag: <><path d="M3.5 12.3V4.5a1 1 0 0 1 1-1h7.8l8.7 8.7a1.5 1.5 0 0 1 0 2.1l-6.5 6.5a1.5 1.5 0 0 1-2.1 0L3.5 12.3Z"/><circle className="ga" cx="8" cy="8" r="1.6"/></>,
  server: <><rect x="3.5" y="3.5" width="17" height="7" rx="2"/><rect x="3.5" y="13.5" width="17" height="7" rx="2"/><path className="ga" d="M7 7h.01M7 17h.01" strokeWidth="2.4"/><path d="M11 7h6m-6 10h6"/></>,
  pulse: <><path d="M3 12h4l2.5-6 5 12 2.5-6h4"/><circle className="ga" cx="21" cy="12" r="1" fill="currentColor" stroke="none"/></>,
  toggle: <><rect x="2.5" y="7" width="19" height="10" rx="5"/><circle className="ga" cx="16.5" cy="12" r="3" fill="currentColor" stroke="none"/></>,
  cookie: <><path d="M20.5 12.5A8.5 8.5 0 1 1 11.5 3.5a3 3 0 0 0 3.8 3.8 3 3 0 0 0 5.2 5.2Z"/><circle className="ga" cx="9" cy="10" r="1" fill="currentColor" stroke="none"/><circle className="ga" cx="14.5" cy="15" r="1" fill="currentColor" stroke="none"/><circle cx="9.5" cy="15.5" r=".8" fill="currentColor" stroke="none"/></>,
  checklist: <><path d="M11 6.5h9.5M11 12h9.5M11 17.5h9.5"/><path className="ga" d="m3.5 6.5 1.5 1.5 3-3m-4.5 7 1.5 1.5 3-3m-4.5 7 1.5 1.5 3-3"/></>,
  dashboard: <><rect x="3" y="3.5" width="18" height="17" rx="2.5"/><path d="M3 9h18M10 9v11.5"/><path className="ga gd" d="m12.5 17 2.5-3 2 1.8 2-3"/></>,
  flow: <><rect x="3" y="3.5" width="7" height="5" rx="1.5"/><rect x="14" y="15.5" width="7" height="5" rx="1.5"/><path className="ga gd" d="M6.5 8.5V12a3 3 0 0 0 3 3h4.5m0 0-2-2m2 2-2 2"/></>,
  users: <><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path className="ga" d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18.5 14.5a6.5 6.5 0 0 1 3 5.5"/></>,
  plug: <><path d="M9 3v4.5M15 3v4.5M6.5 7.5h11V11a5.5 5.5 0 0 1-11 0V7.5Z"/><path className="ga" d="M12 16.5V21"/></>,
  nodes: <><circle cx="5.5" cy="12" r="2.5"/><circle className="ga" cx="18.5" cy="5.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/><path className="gd" d="M8 12h3l5-5.2M11 12l5 5.2"/></>,
  inbox: <><path d="M3.5 13.5 6 5h12l2.5 8.5V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19v-5.5Z"/><path className="ga" d="M3.5 13.5H8.5l1.2 2.5h4.6l1.2-2.5h5"/></>,
  chat: <><path d="M20.5 11.5a8 8 0 0 1-11.7 7.1L3.5 20l1.4-4.8A8 8 0 1 1 20.5 11.5Z"/><path className="ga" d="M8.5 11.5h.01m3.5 0h.01m3.5 0h.01" strokeWidth="2.4"/></>,
  bolt: <><path d="M13.5 2.5 4.5 14h7l-1 7.5 9-11.5h-7l1-7.5Z"/><path className="ga gd" d="M13 10h6.5"/></>,
  gauge: <><path d="M3.5 17a8.5 8.5 0 1 1 17 0"/><path d="M12 8.5V7m-5.5 3.5-1-1m12 1 1-1"/><path className="ga" d="m12 17 4-5"/><circle cx="12" cy="17" r="1.3" fill="currentColor" stroke="none"/></>,
  globe: <><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.4 3.5 5.3 3.5 8.5s-1 6.1-3.5 8.5c-2.5-2.4-3.5-5.3-3.5-8.5s1-6.1 3.5-8.5Z"/><circle className="ga" cx="18.5" cy="5.5" r="1.3" fill="currentColor" stroke="none"/></>,
  cloud: <><path d="M7 18.5a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.4 1.5 4 4 0 0 1-.3 7.5H7Z"/><path className="ga gd" d="m9.5 14 2 2 3.5-3.5"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2.5"/><path className="ga gd" d="m3.5 6.5 8.5 6.5 8.5-6.5"/></>,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6"/>,
  check: <path d="m5 12 4.5 4.5L19 7"/>,
  // ---- Area icons, 48px grid ----
  'area-web': <><rect x="5" y="9" width="38" height="28" rx="4"/><path d="M5 16h38"/><circle cx="10" cy="12.5" r=".9" fill="currentColor" stroke="none"/><circle cx="13.5" cy="12.5" r=".9" fill="currentColor" stroke="none"/><rect className="ga" x="10" y="21" width="12" height="10" rx="2"/><path className="gd" d="M27 22h11m-11 4.5h8m-8 4.5h5"/><path className="ga gl" d="M18 41h12"/></>,
  'area-seo': <><circle cx="21" cy="21" r="12"/><path d="m30 30 10 10"/><path className="ga gd" d="m14.5 25 4.5-5 3.5 3 6-7"/><path className="ga" d="M25.5 16h3v3"/><circle className="ga gl" cx="38" cy="10" r="2"/></>,
  'area-ads': <><path d="M8 20v8a2 2 0 0 0 2 2h4l14 8V10L14 18h-4a2 2 0 0 0-2 2Z"/><path d="M14 30v7a2.5 2.5 0 0 0 5 0v-5"/><path className="ga gl" d="M35 17a9 9 0 0 1 0 14"/><path className="ga gl gl2" d="M39.5 12.5a15 15 0 0 1 0 23"/></>,
  'area-analytics': <><path d="M6 41h36"/><rect x="9" y="27" width="6" height="10" rx="1.5"/><rect x="21" y="19" width="6" height="18" rx="1.5"/><rect className="ga" x="33" y="11" width="6" height="26" rx="1.5"/><path className="ga gd" d="m8 20 10-8 8 5 13-11"/></>,
  'area-automation': <><circle cx="17" cy="24" r="6"/><path d="M17 14v-3m0 26v-3m10-10h3M4 24h3m17-7 2-2M8 33l2-2m14 0 2 2M8 15l2 2"/><circle className="ga gs" cx="34" cy="12" r="4.5"/><path className="ga" d="M34 5.5v2m0 9v2m6.5-6.5h-2m-9 0h-2"/><path className="gd" d="M30 32h12m0 0-4-4m4 4-4 4"/></>,
  'area-performance': <><path d="M7 33a17 17 0 1 1 34 0"/><path d="M24 16v3m-12 3 2 2m22-2-2 2"/><path className="ga gn" d="m24 33 8-10"/><circle cx="24" cy="33" r="2.5" fill="currentColor" stroke="none"/><path className="ga" d="M17 40h14"/></>,
}) satisfies Record<string, ReactNode>;
let glyphs: ReturnType<typeof buildGlyphs> | undefined;

export type GlyphName = keyof ReturnType<typeof buildGlyphs>;

export function ServiceGlyph({ name, size = 24, className }: { name: GlyphName; size?: number; className?: string }) {
  const area = name.startsWith('area-');
  return <svg className={'svc-glyph' + (className ? ' ' + className : '')} viewBox={area ? '0 0 48 48' : '0 0 24 24'} width={size} height={size} fill="none" stroke="currentColor" strokeWidth={area ? 1.6 : 1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{(glyphs ??= buildGlyphs())[name]}</svg>;
}
