import type { ContactIntent } from './components/ContactSection';
import inquiryServices from './content/inquiry-services.json';
const storageKey='vizitor.inquiry-selection';
export type InquiryService = keyof typeof inquiryServices;
const legacy: Record<string, InquiryService> = {
 'Weboldal':'website','Egyedi fejlesztés':'automation','AI és automatizálás':'automation',
 'Marketing és mérés':'marketing','Karbantartás':'website','E-mail-rendszer':'other','Más':'other',
};
const paths: Record<string, InquiryService> = {
 '/weboldalkeszites/':'website','/egyedi-webfejlesztes/':'automation',
 '/online-marketing/':'marketing','/keresooptimalizalas/':'seo','/webanalitika-meres/':'analytics',
 '/weboldal-karbantartas/':'website','/ai-chatbot-keszites/':'automation',
 '/automatizalas/':'automation','/email-szerver-uzemeltetes/':'other',
};
export function inquiryCategory(service: string): InquiryService | undefined {
 if(Object.hasOwn(inquiryServices,service)) return service as InquiryService;
 return Object.hasOwn(legacy,service)?legacy[service]:undefined;
}
export function rememberSelection(service:string,plan?:string){
 try{sessionStorage.setItem(storageKey,JSON.stringify({service,plan,savedAt:Date.now()}));}catch{/* The contact page remains available without storage. */}
}
export function rememberPackageCategory(category:'web'|'marketing'|'care'){
 try{sessionStorage.setItem('vizitor.package-category',category);}catch{/* Keep navigation usable. */}
}
export function takePackageCategory(){
 try{const value=sessionStorage.getItem('vizitor.package-category');sessionStorage.removeItem('vizitor.package-category');return value==='web'||value==='marketing'||value==='care'?value:undefined;}catch{return;}
}
export function rememberInquiry(path:string,plan?:string){
 try{sessionStorage.setItem(storageKey,JSON.stringify({service:paths[path],plan,savedAt:Date.now()}));}catch{/* The link still works if browser storage is unavailable. */}
}
export function takeInquiry():ContactIntent|undefined{
 try{
  const raw=sessionStorage.getItem(storageKey);sessionStorage.removeItem(storageKey);if(!raw)return;
  const value=JSON.parse(raw);const age=Date.now()-value.savedAt;
  if(typeof value.service!=='string'||!inquiryCategory(value.service)||!Number.isFinite(age)||age<0||age>900000)return;
  return {service:value.service,plan:typeof value.plan==='string'?value.plan.slice(0,200):undefined,key:Date.now()};
 }catch{return;}
}
