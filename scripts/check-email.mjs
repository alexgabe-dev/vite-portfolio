import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import { handleContact, validateLead } from '../server/contact.js';
import { leadEmail, receiptEmail } from '../server/email-templates.js';
import { readFile } from 'node:fs/promises';

const lead={name:'Teszt Érdeklődő',email:'delivered@resend.dev',message:'Weboldalt szeretnék.\nKöszönöm!',service:'Weboldal',package:'Induló',_gotcha:''};
const env={RESEND_API_KEY:'offline-test-key',NODE_ENV:'production',VERCEL_ENV:'production'};
const calls=[];
const fetchImpl=async(url,options)=>{calls.push({url,...options});return Response.json({data:[{id:'lead-test'},{id:'receipt-test'}]});};
const request=(data=lead,options={})=>new Request('https://vizitor.hu/api/contact/',{method:'POST',headers:{origin:'https://vizitor.hu','content-type':'application/json',...options.headers},body:JSON.stringify(data)});
const send=(req=request(),options={})=>handleContact(req,{env,fetchImpl,rateLimit:()=>true,...options});
assert.equal((await send()).status,200);
assert.deepEqual(await (await send()).json(),{ok:true});
const emails=JSON.parse(calls[0].body);
assert.equal(calls[0].url,'https://api.resend.com/emails/batch');
assert.deepEqual(emails[0].to,['info@vizitor.hu']);
assert.equal(emails[0].reply_to,lead.email);
assert.deepEqual(emails[1].to,[lead.email]);
assert.equal(emails[1].reply_to,'info@vizitor.hu');
assert.equal(calls[0].headers['Idempotency-Key'],calls[1].headers['Idempotency-Key']);
assert.ok(!calls[0].headers['Idempotency-Key'].includes(lead.email));
await send(request({...lead,message:'Másik üzenet'}));
assert.notEqual(calls[0].headers['Idempotency-Key'],calls[2].headers['Idempotency-Key']);
const categoriesOnly={email:lead.email,services:['seo','website']};
assert.equal((await send(request(categoriesOnly))).status,200);
const categoriesCall=calls.at(-1);
const [categorized,receipt]=JSON.parse(categoriesCall.body);
for(const body of [categorized.html,categorized.text]) {
  assert.ok(body.includes('Weboldal, SEO / GEO'));
  assert.ok(body.includes('Nincs megjegyzés'));
}
assert.deepEqual(receipt,emails[1],'Optional form fields must not change the receipt');
await send(request({...categoriesOnly,services:['website','seo','seo']}));
assert.equal(calls.at(-1).headers['Idempotency-Key'],categoriesCall.headers['Idempotency-Key']);
await send(request({email:lead.email,services:[],message:'Csak egy megjegyzés.'}));
assert.match(JSON.parse(calls.at(-1).body)[0].text,/Nincs megadva[\s\S]*Csak egy megjegyzés/);
const count=calls.length;
for(const bad of [{...lead,email:'a@b.hu\r\nBcc: victim@example.com'},{...lead,message:''},{email:lead.email,services:[]},{email:lead.email,services:[],message:'  '},{...lead,services:['invalid']},{...lead,services:['__proto__']},{...lead,services:'website'},{...lead,services:Array(7).fill('website')},{...lead,name:'x'.repeat(101)},{...lead,email:['a@b.hu']},{...lead,package:'x'.repeat(201)},{...lead,message:'a\u0000b'},null,[]]) assert.equal((await send(request(bad))).status,400);
assert.equal((await send(request(lead,{headers:{origin:'https://attacker.example'}}))).status,403);
assert.equal((await send(request(lead,{headers:{'content-type':'text/plain'}}))).status,415);
assert.equal((await send(request({...lead,message:'a'.repeat(25000)}))).status,413);
assert.equal((await send(request(),{env:{NODE_ENV:'production'}})).status,503);
assert.equal((await send(request(),{env:{...env,VERCEL_ENV:'preview'}})).status,503);
assert.equal((await send(request(),{rateLimit:()=>false})).status,429);
assert.equal((await send(new Request('https://vizitor.hu/api/contact/'))).status,405);
assert.equal((await send(request({...lead,_gotcha:'spam'}))).status,200);
assert.equal(calls.length,count,'Invalid, spam or blocked requests must not contact Resend');
const oldError=console.error;console.error=()=>{};
try {
  for(const response of [Response.json({message:'PRIVATE_PROVIDER_ERROR'},{status:500}),Response.json({data:[{id:'only-one'}]}),Response.json({data:[{id:''},{id:'second'}]})]) {
    const failed=await send(request(),{fetchImpl:async()=>response});assert.equal(failed.status,502);assert.deepEqual(await failed.json(),{ok:false});
  }
  assert.equal((await send(request(),{fetchImpl:async()=>{throw new Error('PRIVATE');}})).status,502);
  assert.equal((await send(request(),{fetchImpl:async()=>Response.json({},{status:429})})).status,429);
}finally{console.error=oldError;}
for(let i=0;i<5;i++) assert.equal((await send(request(),{rateLimit:undefined,now:100})).status,200);
assert.equal((await send(request(),{rateLimit:undefined,now:100})).status,429);
assert.equal((await send(request(),{rateLimit:undefined,now:900101})).status,200);
const metaEnv={...env,META_PIXEL_ID:'123456789012345',META_CAPI_ACCESS_TOKEN:'offline-meta-key'};
const metaRequest=(fields={})=>request({...lead,metaConsent:true,...fields},{headers:{
  'user-agent':'Vizitor test browser','x-vercel-forwarded-for':'192.0.2.1',
  cookie:'_fbp=fb.1.1764800000000.123456789; _fbc=private@example.test',
}});
const metaCalls=[];
const captureMeta=async(url,options)=>{
  if(url.startsWith('https://api.resend.com/'))return Response.json({data:[{id:'lead-test'},{id:'receipt-test'}]});
  metaCalls.push({url,params:JSON.parse(options.body),authorization:options.headers.Authorization});
  return Response.json({events_received:1});
};
const metaOptions={env:metaEnv,fetchImpl:captureMeta,now:1764800000000};
assert.deepEqual(await (await send(metaRequest({metaConsent:false}),metaOptions)).json(),{ok:true});
assert.equal(metaCalls.length,0);
const {metaEventId}=await (await send(metaRequest(),metaOptions)).json();
assert.match(metaEventId,/^vz_[a-f0-9]{32}$/);
assert.equal((await (await send(metaRequest(),metaOptions)).json()).metaEventId,metaEventId);
const [metaCall]=metaCalls;
assert.equal(metaCall.url,'https://graph.facebook.com/v25.0/123456789012345/events');
assert.equal(metaCall.authorization,'Bearer offline-meta-key');
assert.deepEqual(metaCall.params,{data:[{
  event_name:'Lead',event_time:1764800000,event_id:metaEventId,event_source_url:'https://vizitor.hu/kapcsolat/',
  action_source:'website',custom_data:{lead_source:'website_inquiry'},user_data:{client_user_agent:'Vizitor test browser',client_ip_address:'192.0.2.1',fbp:'fb.1.1764800000000.123456789',
  em:[createHash('sha256').update(lead.email.trim().toLowerCase()).digest('hex')],
  external_id:[createHash('sha256').update('vizitor:'+lead.email.trim().toLowerCase()).digest('hex')]},
}]});
assert.ok(!JSON.stringify(metaCall.params).includes(lead.email));
assert.ok(!JSON.stringify(metaCall.params).includes(lead.message));
{
  const {handleMetaEvent}=await import('../server/meta-event.js');
  const calls=[];const fetchImpl=async(url,options)=>{calls.push(JSON.parse(options.body).data[0]);return Response.json({events_received:1});};
  const id=prefix=>prefix+'_'+'b'.repeat(32);
  const event=(body,headers={})=>new Request('https://vizitor.hu/api/meta-event/',{method:'POST',body:JSON.stringify(body),headers:{
    origin:'https://vizitor.hu','content-type':'application/json','user-agent':'Vizitor test browser','x-vercel-forwarded-for':'192.0.2.1',
    cookie:'_fbp=fb.1.1764800000000.123456789',...headers}});
  const opts={env:metaEnv,fetchImpl,now:1764800000000,rateLimit:()=>true};
  assert.equal((await handleMetaEvent(event({event_name:'PageView',event_id:id('vzp'),url:'https://vizitor.hu/arak/?email=private@example.com#x'}),opts)).status,204);
  assert.deepEqual(calls.at(-1),{action_source:'website',event_name:'PageView',event_time:1764800000,event_id:id('vzp'),event_source_url:'https://vizitor.hu/arak/',
    user_data:{client_user_agent:'Vizitor test browser',client_ip_address:'192.0.2.1',fbp:'fb.1.1764800000000.123456789'}});
  assert.equal((await handleMetaEvent(event({event_name:'Contact',event_id:id('vzc'),url:'https://vizitor.hu/',method:'phone'}),opts)).status,204);
  assert.deepEqual(calls.at(-1).custom_data,{contact_method:'phone'});
  const before=calls.length;
  for(const body of [
    {event_name:'Lead',event_id:id('vz'),url:'https://vizitor.hu/'},
    {event_name:'PageView',event_id:id('vzc'),url:'https://vizitor.hu/'},
    {event_name:'PageView',event_id:id('vzp'),url:'https://evil.example/'},
    {event_name:'Contact',event_id:id('vzc'),url:'https://vizitor.hu/',method:'private@example.com'},
  ]) assert.equal((await handleMetaEvent(event(body),opts)).status,400);
  assert.equal((await handleMetaEvent(event({event_name:'PageView',event_id:id('vzp'),url:'https://vizitor.hu/'},{origin:'https://evil.example'}),opts)).status,204);
  assert.equal((await handleMetaEvent(event({event_name:'PageView',event_id:id('vzp'),url:'https://vizitor.hu/'}),{...opts,env:{...metaEnv,VERCEL_ENV:'preview'}})).status,204);
  assert.equal((await handleMetaEvent(event({event_name:'PageView',event_id:id('vzp'),url:'https://vizitor.hu/'}),{...opts,rateLimit:()=>false})).status,429);
  assert.equal((await handleMetaEvent(new Request('https://vizitor.hu/api/meta-event/'),opts)).status,405);
  assert.equal(calls.length,before);
}
assert.deepEqual(await (await send(metaRequest({_gotcha:'spam'}),metaOptions)).json(),{ok:true,discarded:true});
assert.deepEqual(await (await send(metaRequest(),{...metaOptions,env:{...metaEnv,VERCEL_ENV:'preview',RESEND_ENABLE_PREVIEW:'true'}})).json(),{ok:true});
assert.equal(metaCalls.length,2);
{
  const {handleCrmEvent}=await import('../server/crm-event.js');
  const calls=[];const fetchImpl=async(url,options)=>{calls.push(JSON.parse(options.body).data[0]);return Response.json({events_received:1});};
  const env={...metaEnv,BLOG_EXPORT_TOKEN:'shared-test-token'};
  const now=Date.UTC(2026,11,18,12);
  const crm=(body,token='shared-test-token')=>new Request('https://vizitor.hu/api/crm-event/',{method:'POST',headers:{authorization:'Bearer '+token,'content-type':'application/json'},body:JSON.stringify(body)});
  const won={id:'12',email:' Client@Example.com ',stage:'won',value:250000,convertedAt:new Date(now-3600e3).toISOString()};
  assert.equal((await handleCrmEvent(crm(won,'wrong'),{env,fetchImpl,now})).status,401);
  assert.equal((await handleCrmEvent(crm(won),{env:{...env,VERCEL_ENV:'preview'},fetchImpl,now})).status,503);
  assert.equal((await handleCrmEvent(crm({...won,convertedAt:new Date(now-8*864e5).toISOString()}),{env,fetchImpl,now})).status,422);
  assert.equal((await handleCrmEvent(crm({...won,stage:'lost'}),{env,fetchImpl,now})).status,400);
  assert.equal(calls.length,0);
  assert.deepEqual(await (await handleCrmEvent(crm(won),{env,fetchImpl,now})).json(),{ok:true});
  const hash=v=>createHash('sha256').update(v).digest('hex');
  assert.deepEqual(calls[0],{action_source:'system_generated',event_name:'Purchase',event_time:Math.floor((now-3600e3)/1000),event_id:'vzcrm_12_won',
    user_data:{em:[hash('client@example.com')],external_id:[hash('vizitor:client@example.com')]},
    custom_data:{event_source:'crm',lead_event_source:'vizitor CMS',value:250000,currency:'HUF'}});
  assert.ok(!JSON.stringify(calls[0]).includes('client@example.com'));
  const consentMail=leadEmail({...lead,consent:{meta:true,googleAds:false}});
  assert.ok(consentMail.text.includes('Meta: igen · Google Ads: nem'));
}
const hostile=leadEmail({...lead,name:'<img src=x onerror=evil()>',message:'<script>evil()</script>\n& "hello"'});
assert.ok(!hostile.html.includes('<script>'));
assert.ok(!hostile.html.includes('<img src=x'));
assert.ok(hostile.html.includes('&lt;script&gt;'));
assert.ok(hostile.text.includes('<script>evil()</script>'));
assert.ok(!receiptEmail().html.includes(lead.message));
assert.ok(validateLead({...lead,service:''}).service);
const contact=await readFile('src/components/ContactSection.tsx','utf8');
assert.ok(contact.includes("CONTACT_ENDPOINT = '/api/contact/'"));
assert.ok(contact.includes("'Content-Type':'application/json'"));
assert.ok(!contact.includes('_subject'));assert.ok(!contact.includes('_replyto'));
console.log('Email checks passed: lead + receipt, server-only credentials, fixed inbox, reply-to, idempotency, validation, body limits, origin checks, spam trap, rate limit, preview safety, provider failure and HTML escaping. No real emails sent.');
