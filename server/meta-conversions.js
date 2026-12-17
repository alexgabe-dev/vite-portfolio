import { createHash, createHmac } from 'node:crypto';
import { isIP } from 'node:net';

const pixelIdPattern = /^\d{10,25}$/;
const clickCookiePattern = /^fb\.\d{1,2}\.\d{10,15}\.[A-Za-z0-9_-]{1,256}$/;
const siteOrigin = /^https:\/\/(www\.)?vizitor\.hu$/;
const sha256 = value => createHash('sha256').update(value).digest('hex');

function attributionCookie(request, name) {
  const value = request.headers.get('cookie')?.split(';')
    .map(cookie => cookie.trim()).find(cookie => cookie.startsWith(name + '='))?.slice(name.length + 1);
  return value && clickCookiePattern.test(value) ? value : undefined;
}

// Only the canonical page address: no query string, fragment or form content.
export function pageUrl(value, origin) {
  try {
    const url = new URL(value);
    if (url.origin !== origin || url.pathname.length > 200 || !/^\/[a-z0-9\-/]*$/.test(url.pathname)) return undefined;
    return url.origin + url.pathname;
  } catch { return undefined; }
}

export function metaEnabled(request, env) {
  const origin = request.headers.get('origin');
  return env.VERCEL_ENV === 'production' && siteOrigin.test(origin || '') && pixelIdPattern.test(env.META_PIXEL_ID || '');
}

export function browserUserData(request) {
  const agent = request.headers.get('user-agent')?.trim();
  if (!agent || agent.length > 512) return undefined;
  const ip = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim();
  const fbp = attributionCookie(request, '_fbp');
  const fbc = attributionCookie(request, '_fbc');
  const userData = { client_user_agent: agent, client_ip_address: ip && isIP(ip) ? ip : undefined, fbp, fbc };
  return userData.client_ip_address || fbp || fbc ? userData : undefined;
}

export async function sendMetaEvent(event, { env, fetchImpl }) {
  const token = env.META_CAPI_ACCESS_TOKEN;
  if (!token) return false;
  try {
    const response = await fetchImpl('https://graph.facebook.com/v25.0/' + env.META_PIXEL_ID + '/events', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: [{ action_source: 'website', ...event }] }),
      signal: AbortSignal.timeout(2200),
    });
    const result = await response.json().catch(() => null);
    if (response.ok && result?.events_received === 1) return true;
    console.error('Meta event not accepted', { event: event.event_name, status: response.status });
  } catch {
    console.error('Meta event unavailable', { event: event.event_name });
  }
  return false;
}

export async function sendMetaLead(request, { env, fetchImpl, now, mailIds, email }) {
  if (!metaEnabled(request, env)) return undefined;
  const origin = request.headers.get('origin');
  const eventId = 'vz_' + createHmac('sha256', env.RESEND_API_KEY)
    .update(JSON.stringify(mailIds)).digest('hex').slice(0, 32);
  const userData = browserUserData(request);
  if (!env.META_CAPI_ACCESS_TOKEN || !userData) return eventId;

  // Meta normalisation: trimmed, lowercase e-mail, SHA-256. Plain text never leaves the server.
  const normalized = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (normalized) { userData.em = [sha256(normalized)]; userData.external_id = [sha256('vizitor:' + normalized)]; }
  await sendMetaEvent({
    event_name: 'Lead', event_time: Math.floor(now / 1000), event_id: eventId,
    event_source_url: pageUrl(request.headers.get('referer') || '', origin) || origin + '/kapcsolat/',
    user_data: userData, custom_data: { lead_source: 'website_inquiry' },
  }, { env, fetchImpl });
  return eventId;
}
