import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { mkdir, readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
await mkdir('.cache', { recursive: true });
await build({ entryPoints: ['src/analytics-schema.ts'], outfile: '.cache/check-analytics-module.mjs', bundle: true, platform: 'node', format: 'esm' });
const { cleanEvent, safePageContext, canRecordPage, eventSchemas, contentGroup, isOwnResource } = await import(pathToFileURL(process.cwd() + '/.cache/check-analytics-module.mjs'));
assert.deepEqual(cleanEvent('generate_lead', { form_id: 'inquiry', service_count: 2, has_package: true, lead_source: 'website_inquiry', email: 'private@example.com', message: 'SECRET', value: 500000 }), { form_id: 'inquiry', service_count: 2, has_package: true, lead_source: 'website_inquiry' });
assert.deepEqual(cleanEvent('inquiry_interest', { service_id: 'other', selection: 'selected', email: 'private@example.com' }), { service_id: 'other', selection: 'selected' });
assert.deepEqual(cleanEvent('inquiry_validation', {form_id:'inquiry', error_type:'interest_required', message:'SECRET'}), {form_id:'inquiry', error_type:'interest_required'});
assert.equal(cleanEvent('__proto__', {}), null);
assert.equal(cleanEvent('unregistered_event', {}), null);
assert.deepEqual(cleanEvent('package_select', { package_id: 'private@example.com', listed_price: Infinity, billing_period: 'secret' }), {});
assert.deepEqual(cleanEvent('external_link', { link_domain: 'private.example', link_url: 'https://private.example/?email=a@b.hu' }), {});
assert.deepEqual(cleanEvent('inquiry_error', { form_id: 'inquiry', error_type: 'private error message', http_status: 500, stack: 'SECRET' }), { form_id: 'inquiry', http_status: 500 });
assert.deepEqual(cleanEvent('calculator_field_change', { calculator_field: 'regular_orders', calculator_input_method: 'slider', value: 12345, email: 'private@example.com' }), { calculator_field: 'regular_orders', calculator_input_method: 'slider' });
assert.deepEqual(cleanEvent('calculator_input_invalid', { calculator_field: 'private@example.com', error: 'SECRET' }), {});
assert.deepEqual(cleanEvent('calculator_result', { required_orders: 7200, difference: -123456 }), {});
const context = safePageContext('https://vizitor.hu/kapcsolat/?email=private@example.com&message=SECRET&utm_source=facebook&utm_campaign=launch-2026#private', 'https://source.example/private?token=SECRET', 'Vizitor');
assert.equal(context.page_location, 'https://vizitor.hu/kapcsolat/?utm_source=facebook&utm_campaign=launch-2026');
assert.equal(context.page_referrer, 'https://source.example/');
assert.equal(safePageContext('https://vizitor.hu/private@example.com/', '', '').page_path, '/404/');
assert.ok(!safePageContext('https://vizitor.hu/?utm_campaign=private%40example.com', '', '').page_location.includes('utm_'));
const adsLanding = 'https://vizitor.hu/weboldalkeszites/?gclid=Test-click_123&utm_medium=cpc&email=private%40example.com';
assert.equal(safePageContext(adsLanding, '', 'Vizitor').page_location, 'https://vizitor.hu/weboldalkeszites/?utm_medium=cpc');
assert.equal(safePageContext(adsLanding, '', 'Vizitor', true).page_location, 'https://vizitor.hu/weboldalkeszites/?utm_medium=cpc&gclid=Test-click_123');
for (const url of [
 'https://vizitor.hu/?gclid=first&gclid=second',
 'https://vizitor.hu/?gclid=private%40example.com',
 'https://vizitor.hu/?gclid=' + 'a'.repeat(257),
 'https://vizitor.hu/unknown/?gclid=Test-click_123',
]) assert.equal(new URL(safePageContext(url, adsLanding, 'Vizitor', true).page_location).searchParams.has('gclid'), false);
assert.equal(safePageContext('https://vizitor.hu/kapcsolat/', adsLanding, 'Vizitor', true).page_referrer, 'https://vizitor.hu/');
assert.equal(canRecordPage(adsLanding, '', true), false);
for (const key of ['gbraid', 'wbraid']) {
 const landing = 'https://vizitor.hu/weboldalkeszites/?' + key + '=0AAAA_test-1';
 assert.equal(new URL(safePageContext(landing, '', '').page_location).searchParams.has(key), false);
 assert.equal(safePageContext(landing, '', '', true).page_location, landing);
 assert.equal(canRecordPage(landing), false);
}
assert.equal(safePageContext('https://vizitor.hu/?utm_id=120215467890123', '', '').page_location, 'https://vizitor.hu/?utm_id=120215467890123');
assert.ok(!safePageContext('https://vizitor.hu/?utm_campaign=120215467890123', '', '').page_location.includes('utm_'));
assert.equal(isOwnResource('https://connect.facebook.net/en_US/fbevents.js', 'https://vizitor.hu'), false);
assert.equal(isOwnResource('chrome-extension://abc/x.js', 'https://vizitor.hu'), false);
assert.equal(isOwnResource('https://vizitor.hu/assets/index.js', 'https://vizitor.hu'), true);
assert.equal(canRecordPage('https://vizitor.hu/kapcsolat/'), true);
assert.equal(canRecordPage('https://vizitor.hu/?utm_source=google&utm_campaign=launch'), true);
for (const url of ['https://vizitor.hu/?email=private@example.com', 'https://vizitor.hu/?q=SECRET', 'https://vizitor.hu/?utm_campaign=private%40example.com', 'https://vizitor.hu/?utm_source=first&utm_source=second', 'https://vizitor.hu/private-customer/', 'https://vizitor.hu/#private']) assert.equal(canRecordPage(url), false);
assert.equal(canRecordPage('https://vizitor.hu/', 'https://vizitor.hu/?email=private@example.com'), false);
assert.equal(canRecordPage('https://vizitor.hu/', 'https://source.example/private?token=SECRET'), false);
assert.equal(canRecordPage('https://vizitor.hu/', 'https://www.google.com/'), true);
assert.equal(contentGroup('/'), 'Főoldal'); assert.equal(contentGroup('/weboldalkeszites/'), 'Szolgáltatás'); assert.equal(contentGroup('/arak/'), 'Árak');
assert.equal(contentGroup('/adatok/kkv-weboldalak-2026/'), 'Nyílt adatok'); assert.equal(contentGroup('/blog/'), 'Blog – lista'); assert.equal(contentGroup('/404/'), '404');
assert.equal(safePageContext('https://vizitor.hu/kapcsolat/?email=x@y.hu', '', '').content_group, 'Kapcsolat');
for (const name of Object.keys(eventSchemas)) assert.ok(name.length <= 40 && /^[a-z][a-z_]+$/.test(name));
const contact = await readFile('src/components/ContactSection.tsx', 'utf8');
assert.ok(contact.indexOf("track('generate_lead'") > contact.indexOf("if(!response.ok||result?.ok!==true)"));
assert.ok(contact.includes('data-clarity-mask="true"'));
assert.ok(!contact.includes("<a href={'mailto:info@vizitor.hu?subject='"));
console.log('Analytics checks passed: event/parameter allowlists, PII rejection, campaign-only URLs, sanitized referrer/404, Clarity URL exclusions, success-only lead event and masked contact UI.');
