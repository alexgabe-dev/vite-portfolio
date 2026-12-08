import { organizationId, organizationNode } from './content/organization';
import { categories } from './content/packages';
import { services } from './content/services';
import { projects } from './content/projects';
import { hubAreas, hubFaq } from './content/services-hub';
import { datasets, dataIndex, datasetByPath, datasetPath, fileUrl, formatBytes, doiUrl, type Dataset, type DatasetFile } from './content/datasets';
import { canonicalRoutes, normalizePath, sectionPages } from './routes';
export { canonicalRoutes } from './routes';
export const siteOrigin='https://vizitor.hu';
function offerCatalog(categoryId:string,planNames:string[]=[]){
 const category=categories.find(item=>item.id===categoryId)!;
 return {'@type':'OfferCatalog',name:category.label+' csomagok',itemListElement:category.plans.filter(plan=>!planNames.length||planNames.includes(plan.name)).map(plan=>({
  '@type':'Offer',name:plan.name,url:siteOrigin+(categoryId==='web'?'/weboldalkeszites/':categoryId==='care'?'/weboldal-karbantartas/':plan.name==='Keresőoptimalizálás'?'/keresooptimalizalas/':'/online-marketing/'),
  seller:{'@id':organizationId},description:[plan.description,...plan.features].join('. ')+(categoryId==='web'?'. Induló ár; a pontos díj egyedi ajánlat szerint.':'. Éves fizetéssel 20% kedvezmény, 12 hónap díja előre fizetendő.'),
  priceSpecification:categoryId==='web'?{'@type':'PriceSpecification',minPrice:plan.price,priceCurrency:'HUF'}:{'@type':'UnitPriceSpecification',price:plan.price,priceCurrency:'HUF',unitText:'hónap',billingDuration:'P1M'},
 }))};
}
/** Egy adatkészlet schema.org Dataset csomópontja: teljes az adatkészlet oldalán, rövid az /adatok/ katalógusban. */
function datasetNode(d:Dataset,full:boolean){
 const url=siteOrigin+datasetPath(d.slug);
 const base={'@type':'Dataset','@id':url+'#dataset',name:d.name,description:d.summary.join(' '),url,license:d.license.url,
  creator:{'@type':'Organization','@id':organizationId,name:'vizitor',url:siteOrigin+'/'},temporalCoverage:d.temporalCoverage,spatialCoverage:d.spatialCoverage,version:d.version,dateModified:d.dateModified,
  ...(d.doi?{identifier:doiUrl(d.doi.concept),sameAs:doiUrl(d.doi.concept)}:{})};
 if(!full)return base;
 const download=(file:DatasetFile)=>({'@type':'DataDownload',name:file.file,encodingFormat:file.format,contentUrl:siteOrigin+fileUrl(d,file.file),contentSize:formatBytes(file.bytes)});
 // Letöltésként a táblázatok és a teljes csomag szerepel; a leíró fájlok (README, JSON) nem adatterjesztések.
 const distribution=[...d.files.filter(file=>['csv','xlsx'].includes(file.kind)),...(d.bundle?[d.bundle]:[])].map(download);
 return {...base,
  ...(d.alternateName?{alternateName:d.alternateName}:{}),
  ...(d.isBasedOn?{isBasedOn:d.isBasedOn}:{}),
  inLanguage:'hu',isAccessibleForFree:true,datePublished:d.datePublished,
  publisher:{'@id':organizationId},copyrightHolder:{'@id':organizationId},
  keywords:d.keywords,
  ...(d.measurementTechnique?{measurementTechnique:d.measurementTechnique}:{}),
  ...(d.variables?{variableMeasured:d.variables.map(item=>({'@type':'PropertyValue',name:item.name,description:item.description,...(item.unit?{unitText:item.unit}:{})}))}:{}),
  includedInDataCatalog:{'@type':'DataCatalog','@id':siteOrigin+dataIndex.path+'#catalog',name:dataIndex.catalogName,url:siteOrigin+dataIndex.path},
  ...(d.article?{subjectOf:{'@type':'BlogPosting',headline:d.article.title,url:d.article.url}}:{}),
  distribution,
 };
}
export function pageMetadata(input:string,socialOrigin=siteOrigin){
 const image=new URL('/og/vizitor-share-2026.png',socialOrigin).href;
 const route=normalizePath(input);
 const archive=route==='/munkak/',legal=route==='/adatvedelem/',terms=route==='/aszf/',imprint=route==='/impresszum/',dataItem=datasetByPath(route),dataset=!!dataItem,dataHome=route===dataIndex.path;
 const service=services.find(item=>item.path===route);
 const sectionPage=sectionPages.find(item=>item.path===route);
 const notFound=!canonicalRoutes.includes(route);
 const title=notFound?'Az oldal nem található | vizitor.hu':service?.title||sectionPage?.title||(dataItem?dataItem.title:dataHome?dataIndex.title:imprint?'Impresszum | vizitor.hu':terms?'Általános szerződési feltételek (ÁSZF) | vizitor.hu':legal?'Adatkezelési tájékoztató | vizitor.hu':archive?'Referenciák: weboldalak és webalkalmazások | vizitor.hu':'Weboldal készítés és online marketing | vizitor.hu');
 const description=notFound?'Ez az oldal nem található a vizitor.hu-n. Lehet, hogy elírták a címet, vagy az oldal már nem létezik.':service?.description||sectionPage?.description||(dataItem?dataItem.description:dataHome?dataIndex.description:imprint?'A Vizitor impresszuma: Gábor Sándor egyéni vállalkozó adatai, elérhetőségek, a tárhelyszolgáltató (Vercel) és a domainregisztrátor (Rackhost) adatai.':terms?'A vizitor általános szerződési feltételei: szerződéskötés, fizetés, átadás, felhasználási jog, felmondás, elállás és panaszkezelés.':legal?'A Vizitor adatkezelési tájékoztatója: kezelt adatok, megőrzési idők, sütik, érintetti jogok és az adatkezelő elérhetőségei.':archive?'Nézd meg a Vizitor referenciáit: Palackverseny, Budafoki Zarándokház, Recruit Planner, vizitor tárhely, KÉRA és Kiwi Reels. Weboldalak és egyedi webalkalmazások, rövid projektleírásokkal.':'Weboldal készítés Budapesten és országosan 99 990 Ft-tól, Google Ads, SEO és karbantartás. Közvetlenül a fejlesztővel, több mint 4 év tapasztalattal.');
 const url=siteOrigin+(notFound?'/404.html':route);
 const breadcrumbLabel=service?.label||sectionPage?.label||(archive?'Projektek':imprint?'Impresszum':terms?'ÁSZF':dataItem?dataItem.label:dataHome?dataIndex.label:'Adatvédelem');
 const serviceNodes=services.filter(item=>route==='/'||route==='/szolgaltatasok/'||item.path===route).map(item=>({'@type':'Service','@id':siteOrigin+item.path+'#service',name:item.label,serviceType:item.label,url:siteOrigin+item.path,description:item.lead,provider:{'@id':organizationId},areaServed:{'@type':'Country',name:'Magyarország'},...(item.category?{hasOfferCatalog:offerCatalog(item.category,item.planNames)}:{})}));
 const hub=route==='/szolgaltatasok/';
 const hubNodes=hub?[
  {'@type':'OfferCatalog','@id':url+'#catalog',name:'A vizitor szolgáltatásai',url,itemListElement:hubAreas.map(area=>({'@type':'OfferCatalog','@id':url+'#'+area.id,name:area.title,description:area.summary,itemListElement:area.items.map(item=>({'@type':'Offer',itemOffered:{'@type':'Service',name:item.name,serviceType:area.title},...(area.price?{priceSpecification:{'@type':'PriceSpecification',minPrice:area.price.value,priceCurrency:'HUF'}}:{})}))}))},
  {'@type':'FAQPage','@id':url+'#faq',inLanguage:'hu-HU',mainEntity:hubFaq.map(([question,answer])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))},
 ]:[];
 return {title,description,url,canonical:notFound?null:url,image,imageAlt:'Vizitor — Weboldal. Rád tervezve. Weboldal, marketing és karbantartás.',notFound,breadcrumbLabel,schema:{
  '@context':'https://schema.org','@graph':[
   {...organizationNode,...(hub?{hasOfferCatalog:{'@id':siteOrigin+'/szolgaltatasok/#catalog'}}:{})},
   {'@type':'WebSite','@id':siteOrigin+'/#website',name:'vizitor.hu',alternateName:'vizitor',url:siteOrigin+'/',inLanguage:'hu-HU',publisher:{'@id':organizationId}},
   {'@type':'ImageObject','@id':siteOrigin+'/#social-image',url:image,contentUrl:image,width:1200,height:630,caption:'Vizitor — Weboldal. Marketing. Karbantartás.'},
   {'@type':sectionPage?.id==='kapcsolat'?'ContactPage':archive||dataHome?'CollectionPage':'WebPage','@id':url+'#webpage',url,name:title,description,inLanguage:'hu-HU',isPartOf:{'@id':siteOrigin+'/#website'},about:{'@id':organizationId},primaryImageOfPage:{'@id':siteOrigin+'/#social-image'},...(!notFound&&route!=='/'?{breadcrumb:{'@id':url+'#breadcrumb'}}:{}),...(service?{mainEntity:{'@id':url+'#service'}}:hub?{mainEntity:{'@id':url+'#catalog'},hasPart:{'@id':url+'#faq'}}:imprint?{mainEntity:{'@id':organizationId}}:dataItem?{mainEntity:{'@id':url+'#dataset'},...(dataItem.faq?.length?{hasPart:{'@id':url+'#faq'}}:{})}:dataHome?{mainEntity:{'@id':url+'#catalog'}}:archive?{mainEntity:{'@id':url+'#projects'}}:{})},
   ...(!notFound&&route!=='/'?[{'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:[{'@type':'ListItem',position:1,name:'Főoldal',item:siteOrigin+'/'},...(service?[{'@type':'ListItem',position:2,name:'Szolgáltatások',item:siteOrigin+'/szolgaltatasok/'}]:dataset?[{'@type':'ListItem',position:2,name:dataIndex.label,item:siteOrigin+dataIndex.path}]:[]),{'@type':'ListItem',position:service||dataset?3:2,name:breadcrumbLabel,item:url}]}]:[]),
   ...serviceNodes,
   ...hubNodes,
   ...(dataItem?[datasetNode(dataItem,true)]:[]),
   ...(dataHome?[...datasets.map(item=>datasetNode(item,false)),{'@type':'DataCatalog','@id':url+'#catalog',name:dataIndex.catalogName,description:dataIndex.description,url,inLanguage:'hu',publisher:{'@id':organizationId},dataset:datasets.map(item=>({'@id':siteOrigin+datasetPath(item.slug)+'#dataset'}))}]:[]),
   ...(dataItem?.faq?.length?[{'@type':'FAQPage','@id':url+'#faq',inLanguage:'hu-HU',mainEntity:dataItem.faq.map(([question,answer])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))}]:[]),
   ...(archive?[{'@type':'ItemList','@id':url+'#projects',name:'A Vizitor válogatott munkái',numberOfItems:projects.length,itemListElement:projects.map((project,index)=>({'@type':'ListItem',position:index+1,item:{'@type':'CreativeWork',name:project.name,url:project.href,description:project.description,...(project.image?{image:siteOrigin+project.image}:{})}}))}]:[]),
  ]
 }};
}
