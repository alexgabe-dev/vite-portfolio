import { createHash } from 'node:crypto';
import { browserUserData, metaEnabled, pageUrl, sendMetaEvent } from './meta-conversions.js';

// Server copy of browser Pixel events. The browser only calls this after Meta consent,
// and the shared event_id lets Meta deduplicate the two copies.
const MAX_BYTES = 2000;
const WINDOW = 15 * 60 * 1000;
const buckets = new Map();
const events = { PageView: /^vzp_[a-f0-9]{32}$/, Contact: /^vzc_[a-f0-9]{32}$/ };
const methods = new Set(['email', 'phone', 'copy_email']);
const reply = status => new Response(null, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });

function takeRateLimit(key, now) {
  for (const [id, bucket] of buckets) if (now - bucket.at >= WINDOW) buckets.delete(id);
  if (buckets.size >= 10000 && !buckets.has(key)) return false;
  const bucket = buckets.get(key) || { at: now, count: 0 };
  buckets.set(key, bucket);
  return ++bucket.count <= 150;
}

export async function handleMetaEvent(request, { env = process.env, fetchImpl = fetch, now = Date.now(), rateLimit = takeRateLimit } = {}) {
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST', 'Cache-Control': 'no-store' } });
  if (!metaEnabled(request, env)) return reply(204);
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') return reply(415);
  let input;
  try {
    const text = await request.text();
    if (text.length > MAX_BYTES) return reply(413);
    input = JSON.parse(text);
  } catch { return reply(400); }
  const pattern = events[input?.event_name];
  const origin = request.headers.get('origin');
  const url = pageUrl(String(input?.url || ''), origin);
  if (!pattern || typeof input.event_id !== 'string' || !pattern.test(input.event_id) || !url) return reply(400);
  if (input.event_name === 'Contact' && !methods.has(input.method)) return reply(400);
  const userData = browserUserData(request);
  if (!userData) return reply(204);
  const key = createHash('sha256').update(userData.client_ip_address || userData.fbp || userData.fbc).digest('hex');
  if (!await rateLimit(key, now)) return reply(429);
  await sendMetaEvent({
    event_name: input.event_name, event_time: Math.floor(now / 1000), event_id: input.event_id,
    event_source_url: url, user_data: userData,
    ...(input.event_name === 'Contact' ? { custom_data: { contact_method: input.method } } : {}),
  }, { env, fetchImpl });
  return reply(204);
}
