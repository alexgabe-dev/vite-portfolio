import { kkvDataset as d, dataIndex, datasetFileUrl, formatBytes, citationText } from '../content/datasets';
import { kkvVariables } from '../content/dataset-variables';
import { FileExplorer, type ExplorerRow } from './FileExplorer';

const typeName = { csv: 'CSV-táblázat', json: 'JSON-leírás', md: 'Markdown-leírás', zip: 'ZIP-csomag', folder: 'Mappa' } as const;
const variable = (name: string) => kkvVariables.find(item => item.name === name);

export function DatasetPage() {
 const rows: ExplorerRow[] = [d.zip, ...d.files].map(item => ({
  name: item.file, href: datasetFileUrl(item.file), kind: item.kind, type: typeName[item.kind], size: formatBytes(item.bytes),
  modified: '2026. 12. 03.', note: item.content, download: true,
 }));
 return <main id="main" className="imprint-page dataset-page">
  <div className="wrap imprint-wrap">
   <nav className="page-breadcrumb" aria-label="Morzsamenü"><a href="/">Főoldal</a><span aria-hidden="true">/</span><a href={dataIndex.path}>{dataIndex.label}</a><span aria-hidden="true">/</span><span aria-current="page">{d.label}</span></nav>
   <header className="imprint-head dataset-head">
    <div>
     <p className="eyebrow"><span className="copper-rule"/>vizitor · Nyílt adatok</p>
     <h1>{d.name}<span>.</span></h1>
     <div className="dataset-summary">{d.summary.map(text => <p key={text}>{text}</p>)}</div>
     <p className="dataset-actions">
      <a className="button orange" href={datasetFileUrl(d.zip.file)} download>Teljes adatcsomag letöltése (ZIP, {formatBytes(d.zip.bytes)})</a>
      <a className="dataset-article" href={d.article}>A felmérés eredményei a blogon</a>
     </p>
    </div>
    <p>Verzió: {d.version}<br/><time dateTime={d.temporalCoverage}>Mérés: 2026. december 3.</time><br/>Licenc: ODbL 1.0</p>
   </header>
   <dl className="dataset-facts">{d.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
   <div className="imprint-sheet">
    <section className="imprint-row" aria-labelledby="dataset-files">
     <h2 id="dataset-files"><span aria-hidden="true">01</span>Fájlok</h2>
     <div className="imprint-body">
      <FileExplorer label="Az adatkészlet fájljai" crumbs={[{ label: 'vizitor.hu', href: '/' }, { label: 'adatok', href: dataIndex.path }, { label: d.slug }]} rows={rows} status={`${rows.length} fájl · UTF-8 · ODbL 1.0 · kattintásra letöltődik`}/>
      <p className="imprint-note">Formátum: UTF-8 (BOM-mal), vesszővel tagolt CSV, logikai értékek 1/0. Az üres mező azt jelenti, hogy a mérés nem adott eredményt; becsült vagy pótolt érték nincs az adatokban. A módszertan és a felismerési szabályok teljes leírása a README.md-ben van.</p>
     </div>
    </section>
    <section className="imprint-row" aria-labelledby="dataset-columns">
     <h2 id="dataset-columns"><span aria-hidden="true">02</span>Mit tartalmaz?</h2>
     <div className="imprint-body">
      <p className="dataset-text">A fő fájl oldalanként egy sort tartalmaz, 47 oszloppal. Az oszlopok csoportjai, az adatszótár leírásaival:</p>
      <div className="dataset-groups">{d.groups.map(group => <section key={group.title} className="dataset-group"><h3>{group.title}</h3><dl>{group.columns.map(name => { const item = variable(name); return <div key={name}><dt><code>{name}</code>{item && 'unit' in item && <small>{item.unit}</small>}</dt><dd>{item?.description}</dd></div>; })}</dl></section>)}</div>
     </div>
    </section>
    <section className="imprint-row" aria-labelledby="dataset-bases">
     <h2 id="dataset-bases"><span aria-hidden="true">03</span>Viszonyítási alapok</h2>
     <div className="imprint-body">
      <div className="dataset-table-wrap"><table className="dataset-table dataset-bases"><thead><tr><th scope="col">Mutatócsoport</th><th scope="col">n (oldal)</th></tr></thead><tbody>{d.bases.map(([name, n]) => <tr key={name}><td>{name}</td><td>{n}</td></tr>)}</tbody></table></div>
      <p className="imprint-note">Küszöbök: LCP ≤ 2 500 / ≤ 4 000 ms; CLS ≤ 0,1 / ≤ 0,25; TBT ≤ 200 / ≤ 600 ms; INP ≤ 200 / ≤ 500 ms; pontszám ≥ 90 / ≥ 50. A „jó” sáv a küszöböt is tartalmazza.</p>
     </div>
    </section>
    <section className="imprint-row" aria-labelledby="dataset-license">
     <h2 id="dataset-license"><span aria-hidden="true">04</span>Licenc</h2>
     <div className="imprint-body">
      <p className="dataset-text">Az adatkészlet licence: <a href={d.license}>Open Database License (ODbL) 1.0</a>. Szabadon felhasználható, módosítható és továbbadható, ha feltünteted a forrást, és a származtatott adatbázist ugyanezzel a licenccel osztod meg.</p>
      <p className="imprint-note">A minta az OpenStreetMap adataiból készült: <a href={d.osmCopyright}>© az OpenStreetMap közreműködői</a>, ODbL.</p>
     </div>
    </section>
    <section className="imprint-row" aria-labelledby="dataset-citation">
     <h2 id="dataset-citation"><span aria-hidden="true">05</span>Javasolt hivatkozás</h2>
     <div className="imprint-body">
      <blockquote className="dataset-citation">{citationText}</blockquote>
     </div>
    </section>
    <section className="imprint-row" aria-labelledby="dataset-faq">
     <h2 id="dataset-faq"><span aria-hidden="true">06</span>Gyakori kérdések</h2>
     <div className="imprint-body dataset-faq">{d.faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </section>
    <section className="imprint-row" aria-labelledby="dataset-article">
     <h2 id="dataset-article"><span aria-hidden="true">07</span>A felmérés</h2>
     <div className="imprint-body">
      <p className="dataset-text">Az eredmények értelmezése, a módszertan és a korlátok: <a href={d.article}>{d.articleTitle}</a>.</p>
     </div>
    </section>
   </div>
  </div>
 </main>;
}
