import { createHmac } from 'node:crypto';
import { isIP } from 'node:net';

const pixelIdPattern = /^\d{10,25}$/;
const clickCookiePattern = /^fb\.\d{1,2}\.\d{10,15}\.[A-Za-z0-9_-]{1,256}$/;

function attributionCookie(request, name) {
  const value = request.headers.get('cookie')?.split(';')
    .map(cookie => cookie.trim()).find(cookie => cookie.startsWith(name + '='))?.slice(name.length + 1);
  return value && clickCookiePattern.test(value) ? value : undefined;
}

export async function sendMetaLead(request, { env, fetchImpl, now, mailIds }) {
  const origin = request.headers.get('origin');
  const pixelId = env.META_PIXEL_ID;
  if (env.VERCEL_ENV !== 'production' || !/^https:\/\/(www\.)?vizitor\.hu$/.test(origin || '') ||
      !pixelIdPattern.test(pixelId || '')) return undefined;

  const eventId = 'vz_' + createHmac('sha256', env.RESEND_API_KEY)
    .update(JSON.stringify(mailIds)).digest('hex').slice(0, 32);
  const token = env.META_CAPI_ACCESS_TOKEN;
  const agent = request.headers.get('user-agent')?.trim();
  if (!token || !agent || agent.length > 512) return eventId;

  const ip = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim();
  const fbp = attributionCookie(request, '_fbp');
  const fbc = attributionCookie(request, '_fbc');
  const userData = { client_user_agent: agent, client_ip_address: ip && isIP(ip) ? ip : undefined, fbp, fbc };
  if (!userData.client_ip_address && !fbp && !fbc) return eventId;

  try {
    const response = await fetchImpl('https://graph.facebook.com/v25.0/' + pixelId + '/events', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: [{
        event_name: 'Lead', event_time: Math.floor(now / 1000), event_id: eventId,
        event_source_url: origin + '/kapcsolat/', action_source: 'website', user_data: userData,
      }] }),
      signal: AbortSignal.timeout(2200),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || result?.events_received !== 1) console.error('Meta lead event not accepted', { status: response.status });
  } catch {
    console.error('Meta lead event unavailable');
  }
  return eventId;
}
