import { datasets, dataIndex, datasetByPath, datasetPath, fileUrl, allFiles, totalBytes, citationFor, doiUrl, latestModified, formatBytes, formatDateLong, formatDateShort, type Dataset, type DataFileKind } from '../content/datasets';
import { FileExplorer, type ExplorerRow } from './FileExplorer';

const typeName: Record<DataFileKind, string> = { csv: 'CSV-táblázat', json: 'JSON-leírás', md: 'Markdown-leírás', zip: 'ZIP-csomag', xlsx: 'Excel-táblázat', pdf: 'PDF-dokumentum', txt: 'Szövegfájl', folder: 'Mappa' };
const pad = (n: number) => String(n).padStart(2, '0');

/** Az /adatok/ alatti oldalak belépési pontja: a katalógus vagy egy adatkészlet. */
export function DataPage({ path }: { path: string }) {
 const item = datasetByPath(path);
 return item ? <DatasetPage dataset={item}/> : <DataIndexPage/>;
}

function Breadcrumb({ current, parent }: { current: string; parent?: boolean }) {
 return <nav className="page-breadcrumb" aria-label="Morzsamenü"><a href="/">Főoldal</a><span aria-hidden="true">/</span>{parent && <><a href={dataIndex.path}>{dataIndex.label}</a><span aria-hidden="true">/</span></>}<span aria-current="page">{current}</span></nav>;
}

/** /adatok/: az összes adatkészlet fájlkezelő stílusú listája. Menüben nem szerepel, linkről és a sitemapből érhető el. */
export function DataIndexPage() {
 const updated = latestModified();
 const rows: ExplorerRow[] = datasets.map(item => ({
  name: item.slug, href: datasetPath(item.slug), kind: 'folder', type: `Mappa · ${allFiles(item).length} fájl`,
  size: formatBytes(totalBytes(item)), modified: formatDateShort(item.dateModified), modifiedIso: item.dateModified,
  note: `${item.name}: ${item.teaser}`,
 }));
 return <main id="main" className="imprint-page dataset-page">
  <div className="wrap imprint-wrap">
   <Breadcrumb current={dataIndex.label}/>
   <header className="imprint-head dataset-head">
    <div>
     <p className="eyebrow"><span className="copper-rule"/>vizitor · Nyílt adatok</p>
     <h1>Nyílt adatok<span>.</span></h1>
     <div className="dataset-summary">
      <p>A vizitor saját méréseinek adatai, letölthető és géppel olvasható formában. Az adatkészletekhez adatszótár és módszertani leírás tartozik.</p>
      <p>Az adatok anonimizáltak, és szabad licenccel, a forrás megjelölésével használhatók fel. A pontos feltételeket minden adatkészlet saját oldala tartalmazza.</p>
     </div>
    </div>
    <p>{datasets.length} adatkészlet<br/>{updated && <time dateTime={updated}>Frissítve: {formatDateLong(updated)}</time>}</p>
   </header>
   <FileExplorer label="Nyílt adatkészletek" crumbs={[{ label: 'vizitor.hu', href: '/' }, { label: 'adatok' }]} status={`${datasets.length} mappa · kattints a megnyitáshoz`} rows={rows}/>
   <section className="dataset-howto" aria-labelledby="data-howto">
    <h2 id="data-howto">Így használd az adatokat</h2>
    <ul>
     <li><strong>Formátum:</strong> a táblázatok UTF-8 kódolású, vesszővel tagolt CSV-fájlok. Excelben, Google Táblázatokban, Pythonban és R-ben is közvetlenül megnyithatók.</li>
     <li><strong>Értelmezés:</strong> az oszlopok jelentését és mértékegységét az adatszótár, a mérés módszertanát a README írja le, mindkettő az adatkészlet mappájában.</li>
     <li><strong>Hiányzó érték:</strong> az üres mező azt jelenti, hogy a mérés nem adott eredményt. Becsült vagy pótolt érték nincs az adatokban.</li>
     <li><strong>Hivatkozás és licenc:</strong> minden adatkészlet oldalán van javasolt hivatkozás és licencleírás.</li>
    </ul>
   </section>
  </div>
 </main>;
}

export function DatasetPage({ dataset: d }: { dataset: Dataset }) {
 const rows: ExplorerRow[] = allFiles(d).map(file => ({
  name: file.file, href: fileUrl(d, file.file), kind: file.kind, type: typeName[file.kind], size: formatBytes(file.bytes),
  modified: formatDateShort(d.dateModified), modifiedIso: d.dateModified, note: file.content, download: true,
 }));
 const variable = (name: string) => d.variables?.find(item => item.name === name);
 const sections: { id: string; title: string; body: JSX.Element }[] = [
  { id: 'fajlok', title: 'Fájlok', body: <>
   <FileExplorer label={`${d.label}: fájlok`} crumbs={[{ label: 'vizitor.hu', href: '/' }, { label: 'adatok', href: dataIndex.path }, { label: d.slug }]} rows={rows} status={`${rows.length} fájl · ${formatBytes(totalBytes(d))} · ${d.license.short} · kattintásra letöltődik`}/>
   {d.formatNote && <p className="imprint-note">{d.formatNote}</p>}
  </> },
 ];
 if (d.groups?.length) sections.push({ id: 'tartalom', title: 'Mit tartalmaz?', body: <>
  <p className="dataset-text">A fő fájl oszlopai csoportosítva, az adatszótár leírásaival:</p>
  <div className="dataset-groups">{d.groups.map(group => <section key={group.title} className="dataset-group"><h3>{group.title}</h3><dl>{group.columns.map(name => { const item = variable(name); return <div key={name}><dt><code>{name}</code>{item?.unit && <small>{item.unit}</small>}</dt><dd>{item?.description}</dd></div>; })}</dl></section>)}</div>
 </> });
 if (d.bases) sections.push({ id: 'alapok', title: 'Viszonyítási alapok', body: <>
  <div className="dataset-table-wrap"><table className="dataset-table dataset-bases"><thead><tr><th scope="col">Mutatócsoport</th><th scope="col">n</th></tr></thead><tbody>{d.bases.rows.map(([name, n]) => <tr key={name}><td>{name}</td><td>{n}</td></tr>)}</tbody></table></div>
  {d.bases.note && <p className="imprint-note">{d.bases.note}</p>}
 </> });
 sections.push({ id: 'licenc', title: 'Licenc', body: <>
  <p className="dataset-text">Az adatkészlet licence: <a href={d.license.url}>{d.license.name}</a>. {d.license.summary}</p>
  {d.attribution && <p className="imprint-note">{d.attribution.text} <a href={d.attribution.url}>{d.attribution.linkText}</a>.</p>}
 </> });
 sections.push({ id: 'hivatkozas', title: 'Javasolt hivatkozás', body: <blockquote className="dataset-citation">{citationFor(d)}</blockquote> });
 if (d.faq?.length) sections.push({ id: 'gyik', title: 'Gyakori kérdések', body: <div className="dataset-faq">{d.faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div> });
 if (d.article) sections.push({ id: 'cikk', title: 'A kutatás', body: <p className="dataset-text">Az eredmények értelmezése, a módszertan és a korlátok: <a href={d.article.url}>{d.article.title}</a>.</p> });

 return <main id="main" className="imprint-page dataset-page">
  <div className="wrap imprint-wrap">
   <Breadcrumb current={d.label} parent/>
   <header className="imprint-head dataset-head">
    <div>
     <p className="eyebrow"><span className="copper-rule"/>vizitor · Nyílt adatok</p>
     <h1>{d.name}<span>.</span></h1>
     <div className="dataset-summary">{d.summary.map(text => <p key={text}>{text}</p>)}</div>
     <p className="dataset-actions">
      {d.bundle
       ? <a className="button orange" href={fileUrl(d, d.bundle.file)} download>Teljes adatcsomag letöltése ({d.bundle.kind.toUpperCase()}, {formatBytes(d.bundle.bytes)})</a>
       : <a className="button orange" href={fileUrl(d, d.files[0].file)} download>Adatok letöltése ({formatBytes(d.files[0].bytes)})</a>}
      {d.article && <a className="dataset-article" href={d.article.url}>A kutatás eredményei a blogon</a>}
     </p>
    </div>
    <p>Verzió: {d.version}<br/><time dateTime={d.temporalCoverage}>Mérés: {d.temporalLabel}</time><br/>Licenc: {d.license.short}{d.doi && <><br/>DOI: <a href={doiUrl(d.doi.concept)}>{d.doi.concept}</a></>}</p>
   </header>
   {!!d.facts?.length && <dl className="dataset-facts">{d.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>}
   <div className="imprint-sheet">
    {sections.map((section, index) => <section key={section.id} className="imprint-row" aria-labelledby={'dataset-' + section.id}>
     <h2 id={'dataset-' + section.id}><span aria-hidden="true">{pad(index + 1)}</span>{section.title}</h2>
     <div className="imprint-body">{section.body}</div>
    </section>)}
   </div>
  </div>
 </main>;
}
