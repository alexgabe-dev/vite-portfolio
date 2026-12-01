import { organizationProfiles } from './content/organization-profiles';
import { categories } from './content/packages';
import { services } from './content/services';
import { projects } from './content/projects';
import { hubAreas, hubFaq } from './content/services-hub';
import { canonicalRoutes, normalizePath, sectionPages } from './routes';
export { canonicalRoutes } from './routes';
export const siteOrigin='https://vizitor.hu';
const organizationId=siteOrigin+'/#vizitor';
const founderId=siteOrigin+'/#gabor-sandor';
function offerCatalog(categoryId:string,planNames:string[]=[]){
 const category=categories.find(item=>item.id===categoryId)!;
 return {'@type':'OfferCatalog',name:category.label+' csomagok',itemListElement:category.plans.filter(plan=>!planNames.length||planNames.includes(plan.name)).map(plan=>({
  '@type':'Offer',name:plan.name,url:siteOrigin+(categoryId==='web'?'/weboldalkeszites/':categoryId==='care'?'/weboldal-karbantartas/':plan.name==='Keresőoptimalizálás'?'/keresooptimalizalas/':'/online-marketing/'),
  seller:{'@id':organizationId},description:[plan.description,...plan.features].join('. ')+(categoryId==='web'?'. Induló ár; a pontos díj egyedi ajánlat szerint.':'. Éves fizetéssel 20% kedvezmény, 12 hónap díja előre fizetendő.'),
  priceSpecification:categoryId==='web'?{'@type':'PriceSpecification',minPrice:plan.price,priceCurrency:'HUF'}:{'@type':'UnitPriceSpecification',price:plan.price,priceCurrency:'HUF',unitText:'hónap',billingDuration:'P1M'},
 }))};
}
export function pageMetadata(input:string,socialOrigin=siteOrigin){
 const image=new URL('/og/vizitor-share-2026.png',socialOrigin).href;
 const route=normalizePath(input);
 const archive=route==='/munkak/',legal=route==='/adatvedelem/',imprint=route==='/impresszum/';
 const service=services.find(item=>item.path===route);
 const sectionPage=sectionPages.find(item=>item.path===route);
 const notFound=!canonicalRoutes.includes(route);
 const title=notFound?'Az oldal nem található | vizitor.hu':service?.title||sectionPage?.title||(imprint?'Impresszum | vizitor.hu':legal?'Adatkezelési tájékoztató | vizitor.hu':archive?'Referenciák: weboldalak és webalkalmazások | vizitor.hu':'Weboldal készítés és online marketing | vizitor.hu');
 const description=notFound?'A keresett oldal nem található. A Vizitor főoldalán eléred a szolgáltatásokat, árakat és elérhetőségeket.':service?.description||sectionPage?.description||(imprint?'A Vizitor impresszuma: Gábor Sándor egyéni vállalkozó adatai, elérhetőségek, a tárhelyszolgáltató (Vercel) és a domainregisztrátor (Rackhost) adatai.':legal?'A Vizitor adatkezelési tájékoztatója: kezelt adatok, megőrzési idők, sütik, érintetti jogok és az adatkezelő elérhetőségei.':archive?'Nézd meg a Vizitor referenciáit: Palackverseny, Budafoki Zarándokház, Recruit Planner, KÉRA és Kiwi Reels. Weboldalak és egyedi webalkalmazások, rövid projektleírásokkal.':'Weboldal készítés Budapesten és országosan 99 990 Ft-tól, Google Ads, SEO és karbantartás. Közvetlenül a fejlesztővel, több mint 4 év tapasztalattal.');
 const url=siteOrigin+(notFound?'/404.html':route);
 const breadcrumbLabel=service?.label||sectionPage?.label||(archive?'Projektek':imprint?'Impresszum':'Adatvédelem');
 const serviceNodes=services.filter(item=>route==='/'||route==='/szolgaltatasok/'||item.path===route).map(item=>({'@type':'Service','@id':siteOrigin+item.path+'#service',name:item.label,serviceType:item.label,url:siteOrigin+item.path,description:item.lead,provider:{'@id':organizationId},areaServed:{'@type':'Country',name:'Magyarország'},...(item.category?{hasOfferCatalog:offerCatalog(item.category,item.planNames)}:{})}));
 const hub=route==='/szolgaltatasok/';
 const hubNodes=hub?[
  {'@type':'OfferCatalog','@id':url+'#catalog',name:'A vizitor szolgáltatásai',url,itemListElement:hubAreas.map(area=>({'@type':'OfferCatalog','@id':url+'#'+area.id,name:area.title,description:area.summary,itemListElement:area.items.map(item=>({'@type':'Offer',itemOffered:{'@type':'Service',name:item.name,serviceType:area.title},...(area.price?{priceSpecification:{'@type':'PriceSpecification',minPrice:area.price.value,priceCurrency:'HUF'}}:{})}))}))},
  {'@type':'FAQPage','@id':url+'#faq',inLanguage:'hu-HU',mainEntity:hubFaq.map(([question,answer])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))},
 ]:[];
 return {title,description,url,canonical:notFound?null:url,image,imageAlt:'Vizitor — Weboldal. Rád tervezve. Weboldal, marketing és karbantartás.',notFound,breadcrumbLabel,schema:{
  '@context':'https://schema.org','@graph':[
   {'@type':'Organization','@id':organizationId,name:'vizitor',alternateName:'vizitor.hu',legalName:'Gábor Sándor egyéni vállalkozó',taxID:'90834965-1-41',address:{'@type':'PostalAddress',streetAddress:'Pannónia utca 14. 4. em. 4.',postalCode:'1136',addressLocality:'Budapest',addressCountry:'HU'},url:siteOrigin+'/',logo:{'@type':'ImageObject',url:siteOrigin+'/vizitor-logo-orange.svg',width:328,height:103},email:'info@vizitor.hu',telephone:'+36205180921',description:'Weboldalkészítés, egyedi fejlesztések, AI-chatbotok, automatizálás, webanalitika, hirdetéskezelés, webkarbantartás és e-mail-rendszerek.',founder:{'@id':founderId},knowsAbout:['Weboldalkészítés','Webshopfejlesztés','WordPress','Next.js','Keresőoptimalizálás (SEO)','Generatív keresőoptimalizálás (GEO)','Google Ads','Meta Ads','Google Analytics 4','Google Tag Manager','Konverziómérés','Üzleti automatizáció','Core Web Vitals'],areaServed:{'@type':'Country',name:'Magyarország'},...(hub?{hasOfferCatalog:{'@id':siteOrigin+'/szolgaltatasok/#catalog'}}:{}),sameAs:organizationProfiles,contactPoint:{'@type':'ContactPoint',contactType:'ügyfélkapcsolat',email:'info@vizitor.hu',telephone:'+36205180921',availableLanguage:'hu'}},
   {'@type':'Person','@id':founderId,name:'Gábor Sándor',jobTitle:'Webfejlesztő',knowsAbout:['Webfejlesztés','React','Next.js','WordPress','SEO','Webanalitika'],worksFor:{'@id':organizationId},url:siteOrigin+'/',sameAs:['https://www.linkedin.com/in/sandor-gabor/','https://github.com/alexgabe-dev']},
   {'@type':'WebSite','@id':siteOrigin+'/#website',name:'vizitor.hu',alternateName:'vizitor',url:siteOrigin+'/',inLanguage:'hu-HU',publisher:{'@id':organizationId}},
   {'@type':'ImageObject','@id':siteOrigin+'/#social-image',url:image,contentUrl:image,width:1200,height:630,caption:'Vizitor — Weboldal. Marketing. Karbantartás.'},
   {'@type':sectionPage?.id==='kapcsolat'?'ContactPage':archive?'CollectionPage':'WebPage','@id':url+'#webpage',url,name:title,description,inLanguage:'hu-HU',isPartOf:{'@id':siteOrigin+'/#website'},about:{'@id':organizationId},primaryImageOfPage:{'@id':siteOrigin+'/#social-image'},...(!notFound&&route!=='/'?{breadcrumb:{'@id':url+'#breadcrumb'}}:{}),...(service?{mainEntity:{'@id':url+'#service'}}:hub?{mainEntity:{'@id':url+'#catalog'},hasPart:{'@id':url+'#faq'}}:imprint?{mainEntity:{'@id':organizationId}}:archive?{mainEntity:{'@id':url+'#projects'}}:{})},
   ...(!notFound&&route!=='/'?[{'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:[{'@type':'ListItem',position:1,name:'Főoldal',item:siteOrigin+'/'},...(service?[{'@type':'ListItem',position:2,name:'Szolgáltatások',item:siteOrigin+'/szolgaltatasok/'}]:[]),{'@type':'ListItem',position:service?3:2,name:breadcrumbLabel,item:url}]}]:[]),
   ...serviceNodes,
   ...hubNodes,
   ...(archive?[{'@type':'ItemList','@id':url+'#projects',name:'A Vizitor válogatott munkái',numberOfItems:projects.length,itemListElement:projects.map((project,index)=>({'@type':'ListItem',position:index+1,item:{'@type':'CreativeWork',name:project.name,url:project.href,description:project.description,...(project.image?{image:siteOrigin+project.image}:{})}}))}]:[]),
  ]
 }};
}
