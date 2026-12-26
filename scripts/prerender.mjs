import { mkdir, readFile, writeFile, rm, stat } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { build } from 'esbuild';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
const temporary=path.resolve('.cache/prerender.mjs');
await mkdir(path.dirname(temporary),{recursive:true});
const indexable=process.env.VIZITOR_INDEXABLE==='true';
// Social crawlers need the image on the same published origin as the shared preview.
const socialOrigin=indexable?'https://vizitor.hu':(process.env.VIZITOR_PREVIEW_ORIGIN||'https://vizitor-portfolio-nov26.delego-munka-1424.chatgpt.site');
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
try{
 await build({entryPoints:['src/App.tsx'],outfile:temporary,bundle:true,platform:'node',format:'esm',packages:'external',loader:{'.svg':'text'},jsx:'automatic',logLevel:'silent',define:{__VIZITOR_META_PIXEL__:JSON.stringify(process.env.META_PIXEL_ID || ''),__VIZITOR_BLOG__:JSON.stringify(process.env.VIZITOR_BLOG==='true'),__VIZITOR_SERVICE_ARTICLES__:process.env.VIZITOR_SERVICE_ARTICLES || '{}'}});
 const {default:App,pageMetadata,Privacy,Terms,ServicePage,ServicesHub,DataPage}=await import(pathToFileURL(temporary).href);
 // Read the same route registry used in the client, without a separate URL list.
 const routeBundle=path.resolve('.cache/routes.mjs');
 await build({entryPoints:['src/routes.ts'],outfile:routeBundle,bundle:true,platform:'node',format:'esm',logLevel:'silent'});
 const {canonicalRoutes,isServicePath,isDataPath}=await import(pathToFileURL(routeBundle).href);
 const template=await readFile('dist/index.html','utf8');
 if(!template.includes('<div id="root"></div>'))throw Error('Missing prerender target');
 for(const route of [...canonicalRoutes,'/404/']){
  const metadata=pageMetadata(route,socialOrigin);
  const markup=renderToString(createElement(App,{page:route,privacyContent:route==='/adatvedelem/'?createElement(Privacy):route==='/aszf/'?createElement(Terms):undefined,serviceContent:isServicePath(route)?createElement(ServicePage,{path:route}):undefined,hubContent:route==='/szolgaltatasok/'?createElement(ServicesHub):undefined,dataContent:isDataPath(route)?createElement(DataPage,{path:route}):undefined}));
  const target=route==='/404/'?'dist/404.html':route==='/'?'dist/index.html':`dist${route}index.html`;
  const indexing=indexable&&!metadata.notFound?'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1':'noindex, follow';
  const extra=`
${metadata.canonical?`<link rel="canonical" href="${escape(metadata.canonical)}" />`:''}
<meta property="og:url" content="${escape(metadata.url)}" />
<meta property="og:site_name" content="vizitor.hu" />
<meta property="og:locale" content="hu_HU" />
<meta property="og:image" content="${metadata.image}" />
<meta property="og:image:secure_url" content="${metadata.image}" />
<meta property="og:image:type" content="image/png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="${escape(metadata.imageAlt)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${escape(metadata.title)}" />
<meta name="twitter:description" content="${escape(metadata.description)}" />
<meta name="twitter:image" content="${metadata.image}" />
<meta name="twitter:image:alt" content="${escape(metadata.imageAlt)}" />
<script type="application/ld+json">${JSON.stringify(metadata.schema).replaceAll('<','\\u003c')}</script>
`;
  let html=template.replace('<div id="root"></div>',`<div id="root">${markup}</div>`)
   .replace(/<title>.*?<\/title>/,`<title>${escape(metadata.title)}</title>`)
   .replace(/(<meta name="description" content=")[^"]*/,'$1'+escape(metadata.description))
   .replace(/(<meta property="og:title" content=")[^"]*/,'$1'+escape(metadata.title))
   .replace(/(<meta property="og:description" content=")[^"]*/,'$1'+escape(metadata.description))
   .replace(/(<meta name="robots" content=")[^"]*/,'$1'+indexing)
   .replace('</head>',extra+'</head>')
   .replace('<script type="module" crossorigin','<script type="module" fetchpriority="low" crossorigin');
  if(route!=='/')html=html.replace(/<link rel="preload" href="\/graphics\/signature-clean.webp"[^>]*>/,'').replace(/<link rel="preload" href="\/graphics\/signature-mark.webp"[^>]*>/,'');
  await mkdir(path.dirname(target),{recursive:true});await writeFile(target,html);
  console.log(`Prerendered ${route}: ${markup.length} characters.`);
 }
 const origin='https://vizitor.hu';
 const sitemap=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${canonicalRoutes.map(route=>`<url><loc>${origin}${route}</loc></url>`).join('')}</urlset>\n`;
 await writeFile('dist/sitemap.xml',sitemap);
 await writeFile('dist/robots.txt',indexable?`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`:'User-agent: *\nDisallow: /\n');
 const headers=`/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n/fonts/*\n  Cache-Control: public, max-age=2592000\n/og/*\n  Cache-Control: public, max-age=86400\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n${indexable?'':'  X-Robots-Tag: noindex, follow\n'}`;
 await writeFile('dist/_headers',headers);
 await rm(routeBundle,{force:true});
 // Nyílt adatok: minden fájl létezzen és a megadott méretű legyen; az llms.txt adatszakasza a nyilvántartásból készül.
 const dataBundle=path.resolve('.cache/datasets.mjs');
 await build({entryPoints:['src/content/datasets/index.ts'],outfile:dataBundle,bundle:true,platform:'node',format:'esm',logLevel:'silent'});
 const {datasets,datasetPath,allFiles,dataIndex}=await import(pathToFileURL(dataBundle).href);
 for(const dataset of datasets){
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(dataset.slug))throw Error(`Érvénytelen adatkészlet-slug: ${dataset.slug}`);
  for(const file of allFiles(dataset)){
   const target=path.join('dist',datasetPath(dataset.slug),file.file);
   const info=await stat(target).catch(()=>null);
   if(!info)throw Error(`Hiányzó adatfájl: public${datasetPath(dataset.slug)}${file.file}`);
   if(info.size!==file.bytes)throw Error(`Eltérő méret: ${target} (${info.size} bájt, a nyilvántartásban ${file.bytes})`);
  }
  // Ha van SHA256SUMS.txt, minden más fájl szerepeljen benne, és az összeg egyezzen.
  if(allFiles(dataset).some(file=>file.file==='SHA256SUMS.txt')){
   const dir=path.join('dist',datasetPath(dataset.slug));
   const sums=new Map((await readFile(path.join(dir,'SHA256SUMS.txt'),'utf8')).trim().split('\n').map(line=>{const m=line.match(/^([a-f0-9]{64}) {2}(.+)$/);if(!m)throw Error(`Hibás sor: ${dir}/SHA256SUMS.txt: ${line}`);return [m[2],m[1]];}));
   for(const file of allFiles(dataset)){
    if(file.file==='SHA256SUMS.txt')continue;
    const hash=createHash('sha256').update(await readFile(path.join(dir,file.file))).digest('hex');
    if(sums.get(file.file)!==hash)throw Error(`Az SHA-256 nem egyezik vagy hiányzik: ${dir}/${file.file} (futtasd: node scripts/dataset-checksums.mjs ${dataset.slug})`);
   }
  }
 }
 const llmsFile='dist/llms.txt';
 const llms=await readFile(llmsFile,'utf8').catch(()=>null);
 if(llms!==null){
  const lines=[`## Nyílt adatok`,'',`- [Nyílt adatok](${origin}${dataIndex.path}): ${dataIndex.description}`];
  for(const dataset of datasets){
   const base=origin+datasetPath(dataset.slug);
   lines.push(`- [${dataset.name}](${base}): ${dataset.summary.join(' ')}${dataset.attribution?` Forrás: ${dataset.attribution.linkText}.`:''} Licenc: ${dataset.license.short}.`);
   for(const file of allFiles(dataset))lines.push(`  - [${file.file}](${base}${file.file}): ${file.content}`);
   if(dataset.article)lines.push(`  - [A kutatás cikke](${dataset.article.url}): ${dataset.article.title}`);
  }
  const section=lines.join('\n')+'\n\n';
  const start=llms.indexOf('## Nyílt adatok\n');
  const updated=start>=0?llms.slice(0,start)+section+llms.slice(llms.indexOf('\n## ',start+1)+1):llms.replace('## Optional\n',section+'## Optional\n');
  await writeFile(llmsFile,updated);
 }
 await rm(dataBundle,{force:true});
}finally{await rm(temporary,{force:true});}
