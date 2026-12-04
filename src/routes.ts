import { dataPaths } from './content/datasets/slugs';
export const serviceLinks = [
  {
    "path": "/weboldalkeszites/",
    "label": "Weboldalkészítés"
  },
  {
    "path": "/egyedi-webfejlesztes/",
    "label": "Egyedi webfejlesztés"
  },
  {
    "path": "/online-marketing/",
    "label": "Hirdetéskezelés"
  },
  {
    "path": "/keresooptimalizalas/",
    "label": "Keresőoptimalizálás"
  },
  {
    "path": "/weboldal-karbantartas/",
    "label": "Weboldal-karbantartás"
  },
  {
    "path": "/ai-chatbot-keszites/",
    "label": "AI-chatbot készítés"
  },
  {
    "path": "/automatizalas/",
    "label": "Üzleti automatizálás"
  },
  {
    "path": "/email-szerver-uzemeltetes/",
    "label": "E-mail-szerverek"
  },
  {
    "path": "/webanalitika-meres/",
    "label": "Webanalitika és MarTech"
  }
];
export function normalizePath(path:string){return path==='/'?'/':path.replace(/\/+$/,'')+'/';}
export function isServicePath(path:string){return serviceLinks.some(item=>item.path===normalizePath(path));}
export const sectionPages = [
 { path:'/szolgaltatasok/', id:'szolgaltatasok', label:'Szolgáltatások', title:'Szolgáltatások: weboldal, SEO és GEO, hirdetés, mérés | vizitor.hu', description:'Weboldalkészítés 99 990 Ft-tól, SEO és GEO, Google és Meta hirdetéskezelés, GA4-mérés, automatizáció és üzemeltetés. 6 terület, 48 szolgáltatás, modern eszközökkel.' },
 { path:'/igy-dolgozom/', id:'folyamat', label:'Így dolgozom', title:'Így dolgozom | vizitor.hu', description:'A felépítéstől a dizájnon át az élesítésig: így készül a weboldalad a Vizitorral. Közvetlen egyeztetés, előre rögzített díj, határidő és visszajelzési pontok.' },
 { path:'/arak/', id:'csomagok', label:'Csomagok és árak', title:'Csomagok és árak | vizitor.hu', description:'Weboldalkészítés egyszeri díjjal, marketing és karbantartás havidíjjal. Hasonlítsd össze a Vizitor csomagjait és a 20% éves előrefizetési kedvezményt.' },
 { path:'/gyakori-kerdesek/', id:'kerdesek', label:'Gyakori kérdések', title:'Gyakori kérdések | vizitor.hu', description:'Mi kell az induláshoz, hogyan zajlik a közös munka, és mit tartalmaznak a díjak? Válaszok a Vizitor weboldalkészítési, marketing- és karbantartási kérdéseire.' },
 { path:'/kapcsolat/', id:'kapcsolat', label:'Kapcsolat', title:'Kapcsolat és ajánlatkérés | vizitor.hu', description:'Írd meg, milyen weboldalra, fejlesztésre vagy marketinges segítségre van szükséged. Egyszerű kapcsolatfelvétel a Vizitorral: e-mail-cím és néhány mondat elég.' },
];
export const sectionPath = (id:string) => sectionPages.find(page=>page.id===id)?.path || '/';
export const datasetPaths=dataPaths;
export const isDataPath=(path:string)=>dataPaths.includes(normalizePath(path));
export const canonicalRoutes=['/','/munkak/','/adatvedelem/','/aszf/','/impresszum/',...datasetPaths,...sectionPages.map(item=>item.path),...serviceLinks.map(item=>item.path)];
/** Service areas on /szolgaltatasok/, kept here (not in the page chunk) so the header menu stays light. */
export const serviceAreas=[
 {id:'webfejlesztes',number:'01',title:'Webfejlesztés',short:'Weboldal, landing, webshop, webalkalmazás',links:[['/weboldalkeszites/','Weboldalkészítés'],['/egyedi-webfejlesztes/','Egyedi webfejlesztés'],['/weboldal-karbantartas/','Weboldal-karbantartás']]},
 {id:'seo-geo',number:'02',title:'SEO és GEO',short:'Google és AI-keresők, Cégprofil',links:[['/keresooptimalizalas/','Keresőoptimalizálás'],['/szolgaltatasok/#seo-geo','AI-keresőoptimalizálás (GEO)']]},
 {id:'hirdeteskezeles',number:'03',title:'Hirdetéskezelés',short:'Google Ads, Meta Ads, remarketing',links:[['/online-marketing/','Google Ads és Meta Ads'],['/szolgaltatasok/#hirdeteskezeles','Remarketing és leadgenerálás']]},
 {id:'analitika',number:'04',title:'Analitika és mérés',short:'GA4, Tag Manager, Conversions API',links:[['/webanalitika-meres/','GA4 és Tag Manager'],['/szolgaltatasok/#analitika','Server-side mérés, Consent Mode']]},
 {id:'automatizacio',number:'05',title:'Automatizáció',short:'Make.com, CRM, API, AI-folyamatok',links:[['/automatizalas/','Üzleti automatizálás'],['/ai-chatbot-keszites/','AI-chatbot készítés']]},
 {id:'teljesitmeny-infrastruktura',number:'06',title:'Teljesítmény',short:'Sebesség, Cloudflare, DNS, mentés',links:[['/szolgaltatasok/#teljesitmeny-infrastruktura','Core Web Vitals és gyorsítás'],['/email-szerver-uzemeltetes/','E-mail-szerverek és DNS']]},
] as const;
