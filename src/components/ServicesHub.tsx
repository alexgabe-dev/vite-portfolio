import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { hubAreas, hubFaq, techGroups } from '../content/services-hub';
import { techIcons } from '../content/tech-icons';
import { categories } from '../content/packages';
import { rememberSelection } from '../contact-intent';
import { ServiceGlyph } from './ServiceGlyph';
import { Icon } from './Icon';

const money = (value: number) => new Intl.NumberFormat('hu-HU').format(value);
const countServices = () => hubAreas.reduce((sum, area) => sum + area.items.length, 0);
/** Brands whose own colour is black would vanish on the dark stack panel. */
const onDark = (hex: string) => (parseInt(hex.slice(0, 2), 16) + parseInt(hex.slice(2, 4), 16) + parseInt(hex.slice(4, 6), 16) < 120 ? '#f4f5f1' : '#' + hex);

function remember(event: MouseEvent<HTMLAnchorElement>, service: string, plan?: string) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  rememberSelection(service, plan);
}

function useActiveArea() {
  const [active, setActive] = useState(hubAreas[0].id);
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sections = hubAreas.map(area => document.getElementById(area.id)).filter((item): item is HTMLElement => !!item);
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  // Keep the active chip in view on the horizontally scrolling mobile rail without moving the page.
  useEffect(() => {
    const container = rail.current; const chip = container?.querySelector<HTMLElement>(`[data-area="${active}"]`);
    if (!container || !chip || container.scrollWidth <= container.clientWidth) return;
    container.scrollTo({ left: chip.offsetLeft - (container.clientWidth - chip.offsetWidth) / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }, [active]);
  return { active, rail };
}

function Orbit() {
  return <div className="hub-orbit" aria-hidden="true">
    <div className="hub-orbit-glow" />
    <svg className="hub-orbit-rings" viewBox="0 0 400 400" fill="none"><circle cx="200" cy="200" r="150" stroke="currentColor" strokeDasharray="2 7" /><circle cx="200" cy="200" r="98" stroke="currentColor" opacity=".55" /><circle className="hub-orbit-trace" cx="200" cy="200" r="150" stroke="#ff5c35" strokeWidth="1.5" pathLength="100" strokeDasharray="14 86" /></svg>
    <div className="hub-orbit-core"><span>vizitor</span><small>{countServices()} szolgáltatás</small></div>
    <span className="hub-chip hub-chip-a"><i />SEO + GEO</span><span className="hub-chip hub-chip-b"><i />GA4 · Tag Manager</span><span className="hub-chip hub-chip-c"><i />Core Web Vitals</span>
    <ul className="hub-orbit-track">{hubAreas.map((area, index) => <li key={area.id} style={{ '--i': index } as CSSProperties}><span><ServiceGlyph name={area.icon} size={30} /></span></li>)}</ul>
  </div>;
}

/** Pointer-following light on cards (mouse only); one delegated listener, no re-renders. */
function useSpotlight() {
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const move = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest<HTMLElement>('.hub-item,.hub-bento-card,.hub-package-grid>li');
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - box.left}px`);
      card.style.setProperty('--my', `${event.clientY - box.top}px`);
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => document.removeEventListener('pointermove', move);
  }, []);
}

function PaperArt() {
  return <svg className="hub-paper-art" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g stroke="#ff5c35" strokeWidth="1.3"><path d="M1510 120C1340 90 1250 230 1330 330C1410 430 1300 560 1150 520" opacity=".22"/><path d="M1530 145C1360 115 1270 255 1350 355C1430 455 1320 585 1170 545" opacity=".1"/><path d="M-80 640C60 560 170 650 120 760C70 870 220 950 340 880" opacity=".18"/></g><circle cx="1330" cy="330" r="120" stroke="#ff5c35" opacity=".08"/><rect x="1180" y="80" width="18" height="18" rx="4" transform="rotate(24 1180 80)" fill="#ff5c35" opacity=".16"/><path d="M96 180v14m-7-7h14M1250 720v14m-7-7h14" stroke="#ff5c35" strokeWidth="1.4" opacity=".45"/></svg>;
}

export function ServicesHub() {
  const { active, rail } = useActiveArea();
  useSpotlight();
  const web = categories.find(item => item.id === 'web')!;
  return <main id="main" className="hub-page">
    <section className="hub-hero" id="szolgaltatasok" aria-labelledby="hub-title">
      <div className="wrap">
        <nav className="page-breadcrumb" aria-label="Morzsamenü"><a href="/">Főoldal</a><span aria-hidden="true">/</span><span aria-current="page">Szolgáltatások</span></nav>
        <div className="hub-hero-grid">
          <div className="hub-hero-copy">
            <p className="eyebrow hub-eyebrow"><i aria-hidden="true" />vizitor · Szolgáltatások</p>
            <h1 id="hub-title">Szolgáltatások.<br /><span>Weboldal, SEO, hirdetés és mérés egy kézben.</span></h1>
            <p className="hub-lead">A vizitor Gábor Sándor budapesti webfejlesztő szolgáltatása. Weboldalt, webshopot és webalkalmazást készít, keresőoptimalizálást (SEO és GEO), Google- és Meta-hirdetéskezelést, GA4-mérést, automatizálást és üzemeltetést vállal magyar vállalkozásoknak, országosan.</p>
            <div className="hub-hero-actions"><a className="button orange" href="/kapcsolat/" onClick={event => remember(event, 'Weboldal')}>Ajánlatot kérek<span className="button-spark" aria-hidden="true">✳</span></a><a className="text-link" href="#webfejlesztes">Szolgáltatások áttekintése</a></div>
            <dl className="hub-facts">
              <div><dt>Szakterület</dt><dd>{hubAreas.length}</dd></div>
              <div><dt>Szolgáltatás</dt><dd>{countServices()}</dd></div>
              <div><dt>Weboldal</dt><dd>{money(web.plans[0].price)}<small> Ft-tól</small></dd></div>
              <div><dt>Tapasztalat</dt><dd>4+<small> év</small></dd></div>
            </dl>
          </div>
          <Orbit />
        </div>
      </div>
    </section>

    <div className="hub-paper">
      <section className="wrap hub-overview" aria-labelledby="hub-overview-title"><PaperArt />
        <div className="hub-section-head"><p className="eyebrow">Áttekintés</p><h2 id="hub-overview-title">Hat terület. Egy felelős.</h2><p>Válaszd ki, miben segítsek, vagy kérj egy közös csomagot: a weboldal, a mérés és a hirdetés akkor működik a legjobban, ha összhangban van.</p></div>
        <ul className="hub-bento">{hubAreas.map(area => <li key={area.id} data-reveal><a href={'#' + area.id} className="hub-bento-card"><span className="hub-bento-top"><span className="hub-bento-number">{area.number}</span><Icon name="arrow-down" /></span><ServiceGlyph name={area.icon} size={44} className="hub-bento-icon" /><strong>{area.title}</strong><span className="hub-bento-short">{area.short}</span><span className="hub-bento-meta">{area.items.length} szolgáltatás{area.price ? <> · <b>{money(area.price.value)} {area.price.suffix}</b></> : ' · egyedi ajánlat'}</span></a></li>)}</ul>
      </section>

      <div className="hub-rail-shell"><div className="wrap"><nav className="hub-rail" aria-label="Szolgáltatási területek" ref={rail}>{hubAreas.map(area => <a key={area.id} href={'#' + area.id} data-area={area.id} aria-current={active === area.id ? 'location' : undefined}><span>{area.number}</span>{area.title.replace(' (SEO & GEO)', '')}</a>)}</nav></div></div>

      {hubAreas.map(area => <section key={area.id} id={area.id} className="hub-area wrap" aria-labelledby={area.id + '-title'}>
        <div className="hub-area-head">
          <div className="hub-area-sticky">
            <div className="hub-area-mark"><span className="hub-area-number">{area.number}</span><span className="hub-area-icon"><ServiceGlyph name={area.icon} size={52} /></span></div>
            <h2 id={area.id + '-title'}>{area.title}</h2>
            <p className="hub-area-tagline">{area.tagline}</p>
            <p className="hub-area-summary">{area.summary}</p>
            <p className="hub-area-outcome"><ServiceGlyph name="check" size={18} />{area.outcome}</p>
            <div className="hub-area-footer">
              {area.price ? <a className="hub-price" href={area.price.href}><small>Induló ár</small><strong>{money(area.price.value)}</strong> {area.price.suffix}</a> : <span className="hub-price is-custom"><small>Ár</small><strong>Egyedi ajánlat</strong> felmérés után</span>}
              <a className="hub-area-cta" href="/kapcsolat/" onClick={event => remember(event, area.inquiry, area.title)}>Erről kérek ajánlatot<ServiceGlyph name="arrow" size={18} /></a>
            </div>
            <p className="hub-area-links"><span>Részletesen:</span>{area.links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</p>
          </div>
        </div>
        <ul className="hub-items">{area.items.map((item, index) => <li key={item.name} className="hub-item" data-reveal style={{ '--d': index % 2 } as CSSProperties}>
          <span className="hub-item-icon"><ServiceGlyph name={item.icon} size={22} /></span>
          <div><h3>{item.name}</h3><p>{item.text}</p></div>
        </li>)}</ul>
      </section>)}

      <section className="wrap hub-packages" aria-labelledby="hub-packages-title">
        <div className="hub-section-head"><p className="eyebrow">Weboldalcsomagok</p><h2 id="hub-packages-title">Átlátható induló árak.</h2><p>Egyszeri tervezési és fejlesztési díj, havi részletekben is fizethető. A pontos összeget írásos ajánlat rögzíti.</p></div>
        <ul className="hub-package-grid">{web.plans.map((plan, index) => <li key={plan.name} className={index === 1 ? 'is-featured' : undefined} data-reveal>
          {index === 1 && <span className="hub-package-badge">Legnépszerűbb</span>}
          <p className="eyebrow">{plan.scope}</p><h3>{plan.name}</h3>
          <p className="hub-package-price"><strong>{money(plan.price)}</strong> Ft-tól</p>
          <p className="hub-package-text">{plan.description}</p>
          <ul>{plan.features.slice(0, 4).map(feature => <li key={feature}><ServiceGlyph name="check" size={16} />{feature}</li>)}</ul>
          <a href="/kapcsolat/" onClick={event => remember(event, web.service, 'Weboldal / ' + plan.name + ' · ' + money(plan.price) + ' Ft-tól')}>Ezt választom<ServiceGlyph name="arrow" size={16} /></a>
        </li>)}</ul>
        <a className="hub-all-prices" href="/arak/">Marketing- és karbantartási csomagok<Icon name="arrow-up-right" /></a>
      </section>
    </div>

    <section className="hub-stack" aria-labelledby="hub-stack-title">
      <div className="wrap">
        <div className="hub-section-head is-dark"><p className="eyebrow">Tech stack</p><h2 id="hub-stack-title">Bevált eszközök, a feladathoz választva.</h2><p>Nem a divatos technológiából indulok, hanem abból, hogy mit kell tudnia az oldalnak, és ki fogja szerkeszteni.</p></div>
        <div className="hub-stack-groups">{techGroups.map(group => <div key={group.title} className="hub-stack-group" data-reveal><h3>{group.title}</h3><ul>{group.items.map(item => { const icon = techIcons[item.key]; return <li key={item.key} style={{ '--brand': onDark(icon.hex) } as CSSProperties}><svg viewBox="0 0 24 24" role="img" aria-label={item.label} focusable="false"><path d={icon.path} fill="currentColor" /></svg><span>{item.label}</span></li>; })}</ul></div>)}</div>
      </div>
    </section>

    <div className="hub-paper">
      <section className="wrap service-page-faq hub-faq" aria-labelledby="hub-faq-title"><div><p className="eyebrow">Kérdések</p><h2 id="hub-faq-title">Gyakori kérdések a szolgáltatásokról</h2></div><div>{hubFaq.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true"><Icon name="plus" /></span></summary><p>{answer}</p></details>)}</div></section>
    </div>

    <section className="wrap service-next"><div><p className="eyebrow">Beszéljük meg</p><h2>Melyikkel kezdjük?</h2><p>Írd meg röviden, hol tart most a vállalkozásod online. Konkrét javaslattal válaszolok, nem sablonajánlattal.</p></div><a className="button orange" href="/kapcsolat/" onClick={event => remember(event, 'Weboldal')}>Kapcsolatfelvétel</a></section>
  </main>;
}
