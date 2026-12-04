import { useEffect, useState, type ReactNode } from 'react';

/** Effective date of the current terms. Change it together with the visible text on every substantive edit. */
const effectiveDate = { iso: '2026-12-04', label: '2026. december 4.' };

const chapters = [
 ['hataly', 'Hatály és fogalmak'],
 ['szolgaltato', 'A Szolgáltató'],
 ['szolgaltatasok', 'Szolgáltatások'],
 ['szerzodeskotes', 'Szerződéskötés'],
 ['arak', 'Árak és fizetés'],
 ['egyuttmukodes', 'Együttműködés'],
 ['teljesites', 'Teljesítés és átadás'],
 ['havidijas', 'Havidíjas szolgáltatások'],
 ['szellemi-tulajdon', 'Szellemi tulajdon'],
 ['kulso-szolgaltatasok', 'Külső szolgáltatások'],
 ['szavatossag', 'Szavatosság'],
 ['felelosseg', 'Felelősség'],
 ['elallas', 'Elállás fogyasztóknak'],
 ['megszunes', 'Megszűnés és felmondás'],
 ['adatok-titoktartas', 'Adatok és titoktartás'],
 ['panasz', 'Panasz és jogvita'],
 ['modositas', 'Módosítás'],
 ['zaro', 'Záró rendelkezések'],
] as const;

type ChapterId = typeof chapters[number][0];

function Section({ id, number, title, children }: { id: ChapterId; number: number; title: string; children: ReactNode }) {
 return <section className="privacy-section" id={'aszf-' + id} tabIndex={-1}><h2>{number}. {title}</h2>{children}</section>;
}

function Point({ label, children }: { label: string; children: ReactNode }) {
 return <li><div><strong>{label}</strong><span> {children}</span></div></li>;
}

export function Terms() {
 const [active, setActive] = useState<string>('hataly');
 useEffect(() => {
  const visible = new Set<Element>();
  const observer = new IntersectionObserver(entries => {
   entries.forEach(entry => { if (entry.isIntersecting) visible.add(entry.target); else visible.delete(entry.target); });
   const current = Array.from(visible).sort((a, b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top)[0];
   if (current) setActive(current.id.replace('aszf-', ''));
  }, { rootMargin: '-100px 0px -55% 0px', threshold: 0 });
  document.querySelectorAll('.privacy-section').forEach(section => observer.observe(section));
  return () => observer.disconnect();
 }, []);
 function selectChapter(id: string) {
  const target = document.getElementById('aszf-' + id); if (!target) return;
  target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  target.focus({ preventScroll: true });
 }
 return <main id="main" className="privacy-page terms-page">
  <section className="privacy-hero wrap" aria-labelledby="terms-title">
   <nav className="page-breadcrumb" aria-label="Morzsamenü"><a href="/">Főoldal</a><span aria-hidden="true">/</span><span aria-current="page">ÁSZF</span></nav>
   <div className="privacy-hero-grid"><div><p className="eyebrow"><span className="copper-rule"/>vizitor · Szerződési feltételek</p><h1 id="terms-title">Általános szerződési<br/><span>feltételek.</span></h1><p className="privacy-lead">Hogyan jön létre a megbízás, mikor és mit kell fizetni,<br className="privacy-desktop-break"/> kié lesz az elkészült munka, és hogyan lehet kilépni belőle?</p></div>
   <div className="privacy-emblem" aria-hidden="true"><svg viewBox="0 0 280 280" fill="none"><circle cx="140" cy="140" r="113" stroke="currentColor" opacity=".12"/><circle cx="140" cy="140" r="86" stroke="currentColor" opacity=".12" strokeDasharray="2 8"/><path d="M92 52h74l30 30v146H92Z" fill="#ff5c35" fillOpacity=".06" stroke="#ff5c35" strokeWidth="1.2" strokeLinejoin="round"/><path d="M166 52v30h30" stroke="#ff5c35" strokeWidth="1.2" strokeLinejoin="round"/><path d="M110 98h40m-40 20h68m-68 20h68m-68 20h50" stroke="currentColor" opacity=".35" strokeWidth="1.4" strokeLinecap="round"/><path d="M110 198c8-12 14-12 16-4s8 8 14-2 10-6 12 2" stroke="#ff5c35" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M106 210h72" stroke="#ff5c35" strokeOpacity=".45"/><path d="M33 60v14m-7-7h14m194 140v14m-7-7h14" stroke="currentColor" opacity=".35"/></svg></div></div>
   <div className="privacy-meta"><span>Hatályba lépés <time dateTime={effectiveDate.iso}>{effectiveDate.label}</time></span><a href="mailto:info@vizitor.hu">Kérdésed van a feltételekről?</a></div>
  </section>
  <div className="privacy-paper"><div className="wrap privacy-layout">
   <aside className="privacy-sidebar" aria-label="Az ÁSZF fejezetei"><nav className="privacy-toc" aria-label="Tartalomjegyzék"><p className="eyebrow">Az ÁSZF-ben</p>{chapters.map(([id, label]) => <a key={id} href={'#aszf-' + id} aria-current={active === id ? 'location' : undefined}>{label}<span aria-hidden="true">·</span></a>)}<a className="privacy-toc-top" href="#top">Az oldal tetejére</a></nav>
    <div className="privacy-mobile-jump"><label htmlFor="terms-chapter">Ugrás a témához</label><select id="terms-chapter" value={active} onChange={event => selectChapter(event.target.value)}>{chapters.map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></div>
   </aside>
   <article className="privacy-document" aria-label="Általános szerződési feltételek">
    <p className="privacy-document-intro">Ez az általános szerződési feltételek (a továbbiakban: ÁSZF) rögzíti azokat a szabályokat, amelyek szerint <span>Gábor Sándor egyéni vállalkozó</span> a <span>vizitor</span> márkanév alatt weboldal-, fejlesztési, marketing- és karbantartási szolgáltatást nyújt. Az ÁSZF minden olyan szerződés része, amely a Szolgáltató egyedi ajánlatának elfogadásával jön létre, kivéve, ha a felek egy kérdésben írásban kifejezetten eltérően állapodnak meg.</p>

    <Section id="hataly" number={1} title="Az ÁSZF hatálya és a fogalmak">
     <p>Az ÁSZF a Szolgáltató és a Megrendelő között létrejövő valamennyi szolgáltatási szerződésre kiterjed, függetlenül attól, hogy a szerződés egyszeri projektre (például weboldal elkészítésére) vagy folyamatos, havidíjas szolgáltatásra (például hirdetéskezelésre vagy karbantartásra) vonatkozik.</p>
     <ul>
      <Point label="Szolgáltató:">Gábor Sándor egyéni vállalkozó, a vizitor márkanév használója (adatai a 2. pontban).</Point>
      <Point label="Megrendelő:">az a természetes személy, jogi személy vagy egyéb szervezet, amely a Szolgáltató ajánlatát elfogadja.</Point>
      <Point label="Fogyasztó:">az a Megrendelő, aki természetes személyként szakmája, önálló foglalkozása vagy üzleti tevékenysége körén kívül jár el. A kifejezetten a fogyasztókat megillető jogokat az ÁSZF külön jelöli.</Point>
      <Point label="Ajánlat:">a Szolgáltató által a Megrendelő igényei alapján, írásban (jellemzően e-mailben) küldött egyedi árajánlat, amely tartalmazza a szolgáltatás tárgyát, terjedelmét, díját, fizetési ütemezését és – ahol releváns – a tervezett határidőt.</Point>
      <Point label="Projekt:">egyszeri díjas munka, például landing oldal, céges weboldal, webshop, egyedi webalkalmazás, automatizálás vagy AI-chatbot elkészítése.</Point>
      <Point label="Havidíjas szolgáltatás:">rendszeresen nyújtott szolgáltatás, így különösen a hirdetéskezelés, a keresőoptimalizálás, a weboldal-karbantartás és az e-mail-szerver üzemeltetése.</Point>
      <Point label="Munkatermék:">a Szolgáltató által a szerződés teljesítése során a Megrendelő részére egyedileg létrehozott dizájn, forráskód, szöveg, beállítás, dokumentáció és egyéb eredmény.</Point>
      <Point label="Írásban:">ide tartozik az e-mail is, ha abból a nyilatkozó személye és a nyilatkozat tartalma egyértelműen megállapítható.</Point>
     </ul>
     <p>Ha az Ajánlat és az ÁSZF eltér egymástól, az Ajánlatban kifejezetten rögzített egyedi feltétel az irányadó. Minden kérdésben, amelyet sem az Ajánlat, sem az ÁSZF nem szabályoz, a magyar jog, különösen a Polgári Törvénykönyv rendelkezései az irányadók.</p>
    </Section>

    <Section id="szolgaltato" number={2} title="A Szolgáltató adatai">
     <ul>
      <Point label="Név:">Gábor Sándor egyéni vállalkozó</Point>
      <Point label="Márkanév:">vizitor</Point>
      <Point label="Székhely:">1136 Budapest, Pannónia utca 14. 4. em. 4.</Point>
      <Point label="Nyilvántartási szám:">60178884 (egyéni vállalkozók nyilvántartása)</Point>
      <Point label="Adószám:">90834965-1-41</Point>
      <Point label="E-mail:">info@vizitor.hu</Point>
      <Point label="Telefon:">+36 20 518 0921</Point>
      <Point label="Weboldal:">vizitor.hu</Point>
     </ul>
     <p>A szerződéssel kapcsolatos hivatalos kommunikáció csatornája az info@vizitor.hu e-mail-cím. A Szolgáltató munkanapokon, munkaidőben válaszol; a havidíjas csomagokban vállalt reakcióidők munkanapokban értendők. A tárhelyszolgáltató és a domainregisztrátor adatai az <a href="/impresszum/">impresszumban</a> találhatók.</p>
    </Section>

    <Section id="szolgaltatasok" number={3} title="A szolgáltatások köre">
     <p>A Szolgáltató a weboldalán bemutatott szolgáltatásokat nyújtja, így különösen:</p>
     <ul>
      <Point label="Weboldalkészítés:">landing oldal, céges weboldal és WooCommerce-alapú webshop tervezése és fejlesztése.</Point>
      <Point label="Egyedi webfejlesztés:">webalkalmazások, belső rendszerek és API-integrációk.</Point>
      <Point label="Online marketing:">Google Ads- és Meta-hirdetések kezelése, keresőoptimalizálás (SEO) és generatív keresőoptimalizálás (GEO).</Point>
      <Point label="Mérés és automatizálás:">webanalitika, konverziómérés, üzleti folyamatok automatizálása és AI-chatbot készítése.</Point>
      <Point label="Üzemeltetés:">weboldal-karbantartás, biztonsági mentés és e-mail-szerverek üzemeltetése.</Point>
     </ul>
     <p>Az egyes szolgáltatások pontos tartalmát, terjedelmét és korlátait (például az aloldalak vagy feltöltött termékek számát, a kezelt kampányok számát, a havi módosítási keretet) mindig az elfogadott Ajánlat, illetve az abban hivatkozott csomagleírás határozza meg. Ami az Ajánlatban nem szerepel, az nem része a szolgáltatásnak.</p>
     <p>Ha az Ajánlat másként nem rendelkezik, a díj nem tartalmazza a domainnév, a tárhely, a fizetős licencek, bővítmények és sablonok, a stock fotók, a fotózás, a videógyártás, a szövegírás és a fordítás költségét, valamint a hirdetési költést.</p>
    </Section>

    <Section id="szerzodeskotes" number={4} title="A szerződés létrejötte">
     <p>A weboldalon szereplő csomagok, árak és leírások tájékoztató jellegűek, nem minősülnek ajánlattételnek. A kapcsolatfelvételi űrlap kitöltése vagy egy e-mail elküldése ajánlatkérésnek minősül, amely egyik felet sem kötelezi szerződéskötésre. Az első egyeztetés ingyenes.</p>
     <ul>
      <Point label="Igényfelmérés:">a Szolgáltató a Megrendelővel egyeztet a céljairól, a szükséges funkciókról és a rendelkezésre álló tartalmakról.</Point>
      <Point label="Ajánlat:">a Szolgáltató írásban egyedi Ajánlatot küld. Az Ajánlat – ha más határidőt nem jelöl – a kiküldéstől számított 30 napig érvényes.</Point>
      <Point label="Elfogadás:">a szerződés azzal jön létre, hogy a Megrendelő az Ajánlatot írásban, fenntartás nélkül elfogadja (például e-mailben visszaigazolja), vagy a felek külön szerződést írnak alá. Az elfogadással a Megrendelő az ÁSZF-et is elfogadja.</Point>
      <Point label="Visszaigazolás:">a Szolgáltató az elfogadást írásban visszaigazolja, és ebben megjelöli a munka megkezdésének várható időpontját.</Point>
     </ul>
     <p>Az elfogadás elküldése előtt a Megrendelő bármikor kérheti az Ajánlat módosítását; az adatbeviteli vagy egyéb hibák így a szerződés létrejötte előtt javíthatók. A szerződés nyelve magyar. Az elektronikus úton megkötött szerződés írásbeli szerződésnek minősül; a Szolgáltató az Ajánlatot és az elfogadást a szerződés megszűnésétől számított, a számviteli és polgári jogi elévülési szabályok szerinti ideig megőrzi, és kérésre a Megrendelő rendelkezésére bocsátja. A Szolgáltató magatartási kódexnek nem vetette alá magát.</p>
     <p>A Szolgáltató jogosult az Ajánlat kiadását vagy a megbízás elvállalását indoklás nélkül megtagadni, különösen jogszabályba vagy a jó erkölcsbe ütköző tartalom, illetve kapacitáshiány esetén.</p>
    </Section>

    <Section id="arak" number={5} title="Árak, számlázás és fizetés">
     <p>A díjak forintban értendők. Az árak adótartalmát (illetve adómentesség esetén ennek tényét) az Ajánlat és a kiállított számla tartalmazza. A Szolgáltató elektronikus számlát állít ki, amelyet e-mailben küld meg.</p>
     <ul>
      <Point label="Egyszeri projektek:">ha az Ajánlat másként nem rendelkezik, a projektdíj 50%-a előlegként a szerződés létrejöttekor, fennmaradó 50%-a az átadáskor esedékes. A munka az előleg beérkezése után kezdődik.</Point>
      <Point label="Havi részletfizetés:">a Megrendelő kérésére a projektdíj havi részletekben is megfizethető, akár a karbantartási díjjal egy összegben. A futamidőt és a havi összeget az Ajánlat rögzíti. Ilyenkor a még meg nem fizetett részletek a szerződés idő előtti megszűnésekor egy összegben esedékessé válnak.</Point>
      <Point label="Havidíjas szolgáltatások:">a havidíjat havonta, előre, a tárgyhónapra vonatkozó számla alapján kell megfizetni.</Point>
      <Point label="Éves előfizetés:">éves előfizetésnél a Megrendelő 12 hónap szolgáltatási díját előre, egy összegben fizeti meg, és ezért a mindenkor meghirdetett kedvezményre (jelenleg 20%) jogosult. A kedvezmény a hirdetési költésre nem vonatkozik.</Point>
      <Point label="Fizetési határidő:">ha a számla más határidőt nem jelöl, a kiállítástól számított 8 nap. A fizetés banki átutalással történik.</Point>
      <Point label="Pluszmunka:">az Ajánlat terjedelmén túli feladatokat a Szolgáltató csak a Megrendelő előzetes, írásbeli jóváhagyása után végzi el, az Ajánlatban rögzített óradíjon vagy külön Ajánlat alapján.</Point>
     </ul>
     <p>Fizetési késedelem esetén a Szolgáltató a Polgári Törvénykönyv szerinti késedelmi kamatot számíthat fel. Vállalkozások közötti szerződésnél a Szolgáltatót ezen felül a jogszabály szerinti behajtási költségátalány (40 eurónak megfelelő forintösszeg) is megilleti. Ha a Megrendelő 15 napot meghaladó késedelembe esik, a Szolgáltató írásbeli értesítés után a teljesítést – a havidíjas szolgáltatást is – a tartozás rendezéséig szüneteltetheti; az ebből eredő határidő-csúszásért nem felel.</p>
     <p>A hirdetési platformok (Google, Meta) felé fizetendő hirdetési költést a Megrendelő közvetlenül, a saját fizetési módjával fizeti. A Szolgáltató kezelési díja és a hirdetési költés két külön összeg.</p>
    </Section>

    <Section id="egyuttmukodes" number={6} title="Együttműködés és a Megrendelő feladatai">
     <p>A szolgáltatás minősége és határideje nagyban függ a Megrendelő közreműködésétől. A Megrendelő vállalja, hogy:</p>
     <ul>
      <Point label="Tartalmak:">a munkához szükséges szövegeket, képeket, logót, termékadatokat és egyéb anyagokat az egyeztetett időben, felhasználható formában átadja.</Point>
      <Point label="Hozzáférések:">megadja a szükséges hozzáféréseket (például tárhely, domain, hirdetési fiók, Google Analytics, közösségimédia-oldal), lehetőség szerint saját felhasználói jogosultság kiosztásával, nem a saját jelszavának átadásával.</Point>
      <Point label="Visszajelzés:">a Szolgáltató kérdéseire és a jóváhagyásra küldött anyagokra – ha az Ajánlat másként nem rendelkezik – 5 munkanapon belül érdemben válaszol.</Point>
      <Point label="Jogtisztaság:">csak olyan anyagot ad át, amelynek felhasználására jogosult, és amely nem sért harmadik személyt megillető jogot (például szerzői jogot, védjegyet, személyiségi jogot).</Point>
      <Point label="Jogszerű működés:">felel a saját üzleti tevékenysége, termékei, hirdetései és weboldala tartalmának jogszerűségéért, így különösen a fogyasztóvédelmi tájékoztatásért, a saját ÁSZF-éért, adatkezelési tájékoztatójáért és a szükséges hozzájárulások beszerzéséért.</Point>
     </ul>
     <p>Ha a Megrendelő a közreműködési kötelezettségét nem teljesíti, a teljesítési határidő a késedelem idejével – és a munka újraütemezéséhez szükséges idővel – meghosszabbodik. Ha a Megrendelő 30 napon át nem ad érdemi visszajelzést, a Szolgáltató a projektet szüneteltetheti; 90 nap elteltével pedig írásbeli értesítés után lezárhatja, és az addig elvégzett munka arányos díját kiszámlázhatja. A projekt később, a Szolgáltató szabad kapacitásától függően, egyeztetett új ütemezéssel folytatható.</p>
    </Section>

    <Section id="teljesites" number={7} title="Teljesítés, módosítások és átadás">
     <p>A Szolgáltató a munkát a szakmában elvárható gondossággal, a szerződés létrejöttekor ismert technológiai és jogszabályi követelményeknek megfelelően végzi. A Szolgáltató jogosult a feladat egyes részeihez közreműködőt igénybe venni; a közreműködő munkájáért úgy felel, mintha maga járt volna el.</p>
     <ul>
      <Point label="Határidő:">a teljesítési határidőt az Ajánlat rögzíti. A határidő a munka megkezdésének feltételei (előleg, tartalmak, hozzáférések) teljesülésétől számít.</Point>
      <Point label="Módosítási körök:">a jóváhagyási pontokat és a módosítási körök számát az Ajánlat rögzíti; ennek hiányában a tervekre és az elkészült oldalra két módosítási kör jár. Az ezen felüli vagy a már jóváhagyott elemeket érintő módosítás pluszmunkának minősül.</Point>
      <Point label="Terjedelem változása:">ha a Megrendelő a munka közben új funkciót, aloldalt vagy egyéb, az Ajánlatban nem szereplő elemet kér, a Szolgáltató erre kiegészítő ajánlatot ad, és a határidő ennek megfelelően változhat.</Point>
      <Point label="Átadás:">a Szolgáltató az elkészült munkát tesztkörnyezetben vagy élesítésre készen átadja, és erről írásban értesíti a Megrendelőt.</Point>
      <Point label="Átvétel:">a Megrendelő az átadástól számított 8 napon belül ellenőrzi a munkát, és az esetleges eltéréseket írásban, tételesen jelzi. Ha ezen belül nem jelez hibát, vagy a munkát élesíti, illetve üzletszerűen használni kezdi, a munka átvettnek minősül. A működést nem akadályozó, kisebb hibák az átvételt nem akadályozzák; ezeket a Szolgáltató a szavatossági szabályok szerint javítja.</Point>
      <Point label="Betanítás és átadott anyagok:">az átadáskor a Megrendelő megkapja az éles oldalt, a megállapodás szerinti hozzáféréseket és a használathoz szükséges útmutatást.</Point>
     </ul>
     <p>A Szolgáltató nem garantálja, hogy a weboldal a jövőben megjelenő böngészőkkel, bővítményekkel, rendszerfrissítésekkel vagy jogszabály-változásokkal változtatás nélkül is kompatibilis marad; ennek biztosítása a karbantartási szolgáltatás tárgya.</p>
    </Section>

    <Section id="havidijas" number={8} title="Havidíjas szolgáltatások">
     <p>A havidíjas szolgáltatások havi fizetés esetén határozatlan időre, éves előfizetés esetén 12 hónapos határozott időre jönnek létre. Havi fizetésnél nincs éves elköteleződés. Ha az éves előfizetést a lejárat előtt egyik fél sem mondja fel, az a lejáratot követően havi fizetésű, határozatlan idejű szolgáltatásként folytatódik, kivéve, ha a felek új éves előfizetésben állapodnak meg.</p>
     <ul>
      <Point label="Hirdetéskezelés:">a havidíj a hirdetési fiókok és kampányok kezelésének díja, a csomagban megjelölt kampányszámig és havi hirdetési költésig. Ha a hirdetési költés tartósan meghaladja a csomag keretét, a felek magasabb csomagban vagy egyedi díjban állapodnak meg. A hirdetési fiók a Megrendelő tulajdonában marad, és a hirdetési platform felé a Megrendelő a szerződő fél.</Point>
      <Point label="Keresőoptimalizálás:">a Szolgáltató havi feladattervet készít és hajt végre, és a Search Console adatai alapján beszámol. A keresőmotorok működését harmadik fél határozza meg, ezért konkrét helyezést, forgalmat vagy határidőt a Szolgáltató nem garantál.</Point>
      <Point label="Karbantartás:">a Szolgáltató a csomagban rögzített gyakorisággal frissít, biztonsági mentést készít és ellenőriz. A vállalt válaszidő reakcióidő: azt jelenti, hogy a Szolgáltató ennyi időn belül érdemben reagál a bejelentésre, nem azt, hogy a hibát ennyi idő alatt elhárítja. A havi módosítási keret a tárgyhónapban használható fel; a fel nem használt keret nem vihető át, és nem téríthető vissza.</Point>
      <Point label="Nem része a karbantartásnak:">ha az Ajánlat másként nem rendelkezik, a Megrendelő vagy harmadik fél által okozott hibák elhárítása, a Szolgáltató által nem ismert vagy nem általa telepített kód javítása, új funkciók fejlesztése, valamint a tárhelyszolgáltató hibájából eredő kiesés megszüntetése. Ezeket a Szolgáltató pluszmunkaként, előzetes egyeztetés után végzi.</Point>
      <Point label="Beszámolás:">a Szolgáltató a csomagban rögzített gyakorisággal (jellemzően havonta) összefoglalót küld az elvégzett munkáról.</Point>
     </ul>
     <p>A hirdetési, keresési, analitikai és egyéb platformok (például Google, Meta) szabályait és működését a platformok üzemeltetői egyoldalúan határozzák meg és változtathatják. A Szolgáltató nem felel a platformok döntéseiért, így különösen hirdetések elutasításáért, fiókok korlátozásáért vagy felfüggesztéséért, ha az nem az ő szerződésszegő magatartására vezethető vissza.</p>
    </Section>

    <Section id="szellemi-tulajdon" number={9} title="Szellemi tulajdon és felhasználási jog">
     <p>A Munkatermék a szerzői jogról szóló törvény szerinti szerzői műnek minősülhet. A felhasználási jogokra a következők irányadók:</p>
     <ul>
      <Point label="A jog átszállása:">a díj teljes megfizetésével a Megrendelő az egyedileg számára készült Munkatermékre (például a weboldal dizájnjára és egyedi forráskódjára) területi és időbeli korlátozás nélküli, kizárólagos felhasználási jogot szerez, amely kiterjed a mű átdolgozására és harmadik személynek történő átengedésére is. A felhasználási jog ellenértékét a szerződés szerinti díj tartalmazza.</Point>
      <Point label="A teljes kifizetésig:">a Munkatermék felhasználására a Megrendelő a díj teljes megfizetéséig nem jogosult. A Szolgáltató a teljes kifizetésig a tesztkörnyezethez, a forráskódhoz és a nála lévő hozzáférésekhez való hozzáférést visszatarthatja.</Point>
      <Point label="Általános eszközök:">a Szolgáltató által korábban kifejlesztett vagy több projektben használt általános elemek, kódrészletek, sablonok, eszközök és módszerek a Szolgáltatónál maradnak. Ezekre a Megrendelő a Munkatermékkel együtt, annak használatához szükséges mértékben, időben korlátlan, nem kizárólagos felhasználási jogot kap.</Point>
      <Point label="Harmadik fél anyagai:">a nyílt forráskódú szoftverekre, fizetős bővítményekre, betűkészletekre, sablonokra és képekre a saját licencfeltételeik vonatkoznak. A fizetős licencek – ha a felek másként nem állapodnak meg – a Megrendelő nevére szólnak.</Point>
      <Point label="Megrendelő anyagai:">a Megrendelő által átadott anyagok a Megrendelő (vagy jogosultja) tulajdonában maradnak; a Szolgáltató ezeket kizárólag a szerződés teljesítéséhez használja.</Point>
      <Point label="Referencia:">a Szolgáltató az elkészült munkát – a Megrendelő nevével és a munka rövid leírásával – referenciaként bemutathatja a weboldalán és a közösségimédia-felületein. A Megrendelő ezt írásban bármikor megtilthatja; ilyenkor a Szolgáltató a bemutatást ésszerű időn belül megszünteti. Bizalmas adat referenciaként nem tehető közzé.</Point>
     </ul>
    </Section>

    <Section id="kulso-szolgaltatasok" number={10} title="Domain, tárhely és külső szolgáltatások">
     <p>A weboldalak és rendszerek működéséhez harmadik felek szolgáltatásai is szükségesek lehetnek (domainregisztrátor, tárhelyszolgáltató, fizetési és számlázó rendszer, e-mail-szolgáltató, hirdetési és analitikai platform, AI-szolgáltató). Ezekre a szolgáltatásokra az adott szolgáltató saját feltételei vonatkoznak.</p>
     <ul>
      <Point label="Tulajdonosi háttér:">a domain, a tárhely és a kapcsolódó fiókok tulajdonosi hátterét a munka indulásakor egyeztetjük. A Szolgáltató javasolja, hogy ezek a Megrendelő nevére szóljanak, és a Szolgáltató felhasználói jogosultságot kapjon hozzájuk.</Point>
      <Point label="Továbbszámlázás:">ha a Szolgáltató a Megrendelő kérésére saját nevén rendel meg külső szolgáltatást, annak díját az Ajánlatban rögzített módon a Megrendelőre továbbszámlázza. A szerződés megszűnésekor a Szolgáltató – a tartozások rendezése után – közreműködik a szolgáltatás Megrendelő nevére történő átadásában.</Point>
      <Point label="Külső hibák:">a Szolgáltató nem felel a külső szolgáltatások kieséséért, árváltozásáért, feltételeinek módosításáért vagy megszűnéséért, de ilyen esetben – a karbantartási szolgáltatás keretében vagy külön díjazás mellett – segít a megoldásban.</Point>
     </ul>
    </Section>

    <Section id="szavatossag" number={11} title="Hibás teljesítés és szavatosság">
     <p>A Szolgáltató hibásan teljesít, ha a Munkatermék az átadáskor nem felel meg az Ajánlatban és az ÁSZF-ben rögzített követelményeknek. Hibás teljesítés esetén a Megrendelő elsősorban a hiba ingyenes kijavítását kérheti; ha a kijavítás nem lehetséges vagy aránytalan, a Polgári Törvénykönyv szerinti egyéb szavatossági jogait gyakorolhatja.</p>
     <ul>
      <Point label="Hibabejelentés:">a hibát a felfedezése után haladéktalanul, írásban, a hiba leírásával és – ha lehetséges – képernyőképpel vagy a hiba előidézésének lépéseivel kell bejelenteni.</Point>
      <Point label="Javítási határidő:">a Szolgáltató a bejelentett hibát a hiba súlyától függően, ésszerű határidőn belül javítja; a működést akadályozó hibák javítását elsőbbséggel kezeli.</Point>
      <Point label="Nem minősül hibának:">a Megrendelő vagy harmadik fél által a Munkatermékben végzett módosításból, a nem a Szolgáltató által telepített bővítményből, a külső szolgáltatás változásából, a nem megfelelő tárhelyből vagy a rendeltetésellenes használatból eredő működési zavar.</Point>
      <Point label="Fogyasztók:">a fogyasztónak minősülő Megrendelőt a Polgári Törvénykönyv és a digitális tartalom szolgáltatására vonatkozó jogszabályok szerinti szavatossági jogok illetik meg; az ÁSZF ezeket nem korlátozza.</Point>
     </ul>
    </Section>

    <Section id="felelosseg" number={12} title="Felelősség és annak korlátozása">
     <p>A Szolgáltató a szerződésszegéssel okozott kárért a Polgári Törvénykönyv szabályai szerint felel. A felek a felelősséget – a jogszabály által megengedett mértékben – a következők szerint korlátozzák:</p>
     <ul>
      <Point label="Eredménygarancia:">a Szolgáltató a gondos munkavégzésért felel, nem egy meghatározott üzleti eredményért. Nem vállal garanciát konkrét keresési helyezésre, látogatottságra, konverzióra, árbevételre vagy hirdetési megtérülésre.</Point>
      <Point label="Összegszerű korlát:">vállalkozások közötti szerződésnél a Szolgáltató kártérítési felelőssége az adott szerződés alapján a káresemény előtti 12 hónapban ténylegesen megfizetett díj összegére korlátozódik; egyszeri projekt esetén a projekt díjára.</Point>
      <Point label="Közvetett károk:">vállalkozások közötti szerződésnél a Szolgáltató nem felel az elmaradt haszonért, az adatvesztésből eredő közvetett kárért és a Megrendelő üzleti tevékenységének kieséséből eredő kárért, kivéve, ha azt szándékosan okozta.</Point>
      <Point label="Adatok mentése:">karbantartási szolgáltatás hiányában a weboldal és az adatok rendszeres mentése a Megrendelő feladata. Karbantartási szolgáltatás esetén a Szolgáltató a csomagban vállalt gyakorisággal mentést készít, és adatvesztés esetén az utolsó sikeres mentés visszaállítására vállal kötelezettséget.</Point>
      <Point label="Megrendelő által okozott kár:">a Szolgáltató nem felel azért a kárért, amely a Megrendelő által adott hibás utasításból, átadott jogsértő tartalomból, a hozzáférések nem megfelelő kezeléséből vagy a közreműködés elmaradásából ered. Ha harmadik személy a Megrendelő által átadott anyag miatt igényt érvényesít a Szolgáltatóval szemben, a Megrendelő köteles a Szolgáltatót ennek következményei alól mentesíteni.</Point>
     </ul>
     <p>A felelősség korlátozása nem vonatkozik a szándékosan vagy súlyos gondatlansággal okozott, továbbá az emberi életet, testi épséget vagy egészséget megsértő szerződésszegésért való felelősségre, és nem korlátozza a fogyasztónak minősülő Megrendelőt jogszabály alapján megillető jogokat.</p>
     <p><strong>Vis maior:</strong><span> egyik fél sem felel a teljesítés elmaradásáért vagy késedelméért, ha azt ellenőrzési körén kívül eső, előre nem látható körülmény (például természeti katasztrófa, országos áramszünet, a külső szolgáltatók általános kiesése, hatósági intézkedés) okozta. Az érintett fél köteles a másikat erről haladéktalanul értesíteni.</span></p>
    </Section>

    <Section id="elallas" number={13} title="Elállási és felmondási jog fogyasztóknak">
     <p>A fogyasztónak minősülő Megrendelőt a fogyasztó és a vállalkozás közötti szerződések részletes szabályairól szóló 45/2014. (II. 26.) Korm. rendelet alapján a szerződés megkötésétől számított 14 napon belül indoklás nélküli elállási, illetve felmondási jog illeti meg. Ez a jog vállalkozásokat nem illet meg.</p>
     <ul>
      <Point label="Teljesítés megkezdése:">ha a fogyasztó kifejezetten kéri, hogy a Szolgáltató a 14 napos határidő lejárta előtt kezdje meg a teljesítést, és ezt követően felmond, köteles megfizetni a felmondás közléséig teljesített szolgáltatás arányos díját.</Point>
      <Point label="A jog elvesztése:">a fogyasztó a szolgáltatás egészének teljesítése után nem gyakorolhatja a felmondási jogát, ha a teljesítés a kifejezett, előzetes beleegyezésével kezdődött meg, és tudomásul vette, hogy a teljes teljesítés után felmondási jogát elveszíti.</Point>
      <Point label="A jog gyakorlása:">a fogyasztó a nyilatkozatát az info@vizitor.hu címre küldött e-mailben vagy postán, a Szolgáltató székhelyére küldött levélben teheti meg. A határidő betartottnak minősül, ha a fogyasztó a nyilatkozatát a határidő lejárta előtt elküldi. Az alábbi minta használata nem kötelező.</Point>
      <Point label="Visszatérítés:">a Szolgáltató a fogyasztó által megfizetett összeget – az arányos díj levonásával – a nyilatkozat kézhezvételétől számított 14 napon belül, a fogyasztó által használt fizetési móddal megegyező módon visszatéríti.</Point>
     </ul>
     <div className="terms-form">
      <p><strong>Elállási/felmondási nyilatkozatminta</strong></p>
      <p>Címzett: Gábor Sándor egyéni vállalkozó, 1136 Budapest, Pannónia utca 14. 4. em. 4., info@vizitor.hu</p>
      <p>Alulírott kijelentem, hogy gyakorlom elállási/felmondási jogomat az alábbi szolgáltatás nyújtására irányuló szerződés tekintetében: …</p>
      <p>Szerződéskötés időpontja: …<br/>A fogyasztó neve: …<br/>A fogyasztó címe: …<br/>A fogyasztó aláírása (kizárólag papíron tett nyilatkozat esetén): …<br/>Kelt: …</p>
     </div>
    </Section>

    <Section id="megszunes" number={14} title="A szerződés megszűnése és felmondása">
     <ul>
      <Point label="Teljesítés:">az egyszeri projektre vonatkozó szerződés a munka átvételével és a díj teljes megfizetésével megszűnik; a szavatossági és felhasználási jogokra vonatkozó rendelkezések ezt követően is hatályosak.</Point>
      <Point label="Havidíjas szolgáltatás havi fizetéssel:">bármelyik fél indoklás nélkül, írásban felmondhatja 30 napos felmondási idővel. A felmondási idő alatt a szolgáltatás és a havidíj fizetési kötelezettsége változatlan.</Point>
      <Point label="Éves előfizetés:">a 12 hónapos határozott idő alatt rendes felmondással nem szüntethető meg. Ha a Megrendelő a határozott idő lejárta előtt mégis megszünteti, az előre megfizetett díj nem jár vissza. Ha a szerződés a Szolgáltató súlyos szerződésszegése miatt szűnik meg, a Szolgáltató a hátralévő teljes hónapokra eső díjat időarányosan visszatéríti.</Point>
      <Point label="Projekt megszakítása:">ha a Megrendelő az egyszeri projektet annak befejezése előtt megszünteti, köteles megfizetni az addig elvégzett munka arányos díját és a Szolgáltató által már kifizetett, a projekthez kapcsolódó költségeket. Ha ez az összeg kisebb, mint a megfizetett előleg, a Szolgáltató a különbözetet visszatéríti.</Point>
      <Point label="Azonnali hatályú felmondás:">bármelyik fél azonnali hatállyal felmondhatja a szerződést, ha a másik fél súlyosan megszegi azt, és a szerződésszegést írásbeli felszólítás ellenére 15 napon belül sem orvosolja. Súlyos szerződésszegésnek minősül különösen a 30 napot meghaladó fizetési késedelem, valamint jogsértő tartalom közzétételének vagy jogsértő tevékenység támogatásának követelése.</Point>
     </ul>
     <p>A szerződés megszűnésekor a felek elszámolnak egymással. A Szolgáltató – a tartozások rendezése után – átadja a Megrendelőnek a Munkatermékhez tartozó, nála lévő hozzáféréseket és fájlokat, és a saját hozzáféréseit a Megrendelő rendszereiből megszünteti, illetve a Megrendelő ezeket visszavonhatja. A karbantartási szolgáltatás megszűnésével a Szolgáltató által készített mentések a megszűnéstől számított 30 nap után törlődnek, ha a Megrendelő addig nem kéri azok átadását.</p>
    </Section>

    <Section id="adatok-titoktartas" number={15} title="Személyes adatok és titoktartás">
     <p>A Szolgáltató a Megrendelő és kapcsolattartói személyes adatait az <a href="/adatvedelem/">adatkezelési tájékoztatóban</a> leírtak szerint kezeli.</p>
     <ul>
      <Point label="Adatfeldolgozás:">ha a Szolgáltató a szolgáltatás során a Megrendelő ügyfeleinek vagy munkatársainak személyes adataihoz is hozzáfér (például webshop-rendelések, e-mail-fiókok, CRM- vagy űrlapadatok), e tekintetben a Megrendelő megbízásából eljáró adatfeldolgozónak minősül. A felek ilyenkor az általános adatvédelmi rendelet (GDPR) 28. cikke szerinti adatfeldolgozói megállapodást kötnek, amelyben rögzítik az adatkezelés részleteit.</Point>
      <Point label="Titoktartás:">a felek a szerződés teljesítése során tudomásukra jutott üzleti titkot, hozzáférési adatot és egyéb bizalmas információt határidő nélkül megőrzik, azt harmadik személynek nem adják át, és kizárólag a szerződés teljesítéséhez használják. Nem minősül titoksértésnek a jogszabályon vagy hatósági határozaton alapuló adatközlés, illetve a 9. pont szerinti referencia.</Point>
      <Point label="Hozzáférési adatok:">jelszót és más hozzáférési adatot a felek nem küldenek nyílt e-mailben; ehhez felhasználói jogosultságot vagy biztonságos jelszómegosztó megoldást használnak. A Szolgáltató a kapott hozzáféréseket biztonságosan tárolja, és csak a feladat ellátásához használja.</Point>
     </ul>
    </Section>

    <Section id="panasz" number={16} title="Panaszkezelés és jogvita">
     <p>A Megrendelő a szolgáltatással kapcsolatos panaszát az info@vizitor.hu e-mail-címre vagy a Szolgáltató székhelyére küldött levélben teheti meg. A Szolgáltató a panaszt kivizsgálja, és arra legkésőbb a beérkezéstől számított 30 napon belül írásban, indokolt választ ad. A panaszt és a választ a Szolgáltató 3 évig megőrzi.</p>
     <p>A felek a vitás kérdéseket elsősorban egyeztetéssel rendezik. Ha a fogyasztónak minősülő Megrendelő panaszát a Szolgáltató elutasítja, vagy a vita nem rendeződik, a fogyasztó a lakóhelye szerint illetékes békéltető testülethez fordulhat. A Szolgáltató székhelye szerint illetékes testület:</p>
     <ul>
      <Point label="Név:">Budapesti Békéltető Testület</Point>
      <Point label="Cím:">1016 Budapest, Krisztina krt. 99. I. em. 111.</Point>
      <Point label="E-mail:">bekelteto.testulet@bkik.hu</Point>
      <Point label="Telefon:">+36 1 488 2131</Point>
     </ul>
     <p>A fogyasztó panaszával a lakóhelye szerinti fogyasztóvédelmi hatósághoz is fordulhat, illetve igényét bíróság előtt is érvényesítheti. Vállalkozások közötti jogvitában – ha a jogszabály kizárólagos illetékességet nem ír elő – a Szolgáltató székhelye szerint illetékes bíróság jár el.</p>
    </Section>

    <Section id="modositas" number={17} title="Az ÁSZF módosítása">
     <p>A Szolgáltató jogosult az ÁSZF-et egyoldalúan módosítani. A módosított ÁSZF a weboldalon való közzététele napjától az ezt követően létrejövő szerződésekre vonatkozik. A már megkötött egyszeri projektekre a szerződéskötéskor hatályos ÁSZF irányadó.</p>
     <p>Folyamatban lévő havidíjas szolgáltatásnál a Szolgáltató a módosításról a hatálybalépés előtt legalább 15 nappal e-mailben értesíti a Megrendelőt. Ha a Megrendelő a módosítást nem fogadja el, a hatálybalépés napjáig a szerződést – éves előfizetés esetén is – díjmentesen, azonnali hatállyal felmondhatja; éves előfizetésnél a hátralévő teljes hónapokra eső díj időarányosan visszajár. A díj módosítása az éves előfizetés futamideje alatt a Megrendelőt nem érinti.</p>
    </Section>

    <Section id="zaro" number={18} title="Záró rendelkezések">
     <p>Ha az ÁSZF valamely rendelkezése érvénytelennek bizonyul, az nem érinti a többi rendelkezés érvényességét; az érvénytelen rendelkezés helyett a jogszabály, illetve a felek eredeti szándékához legközelebb álló érvényes szabály alkalmazandó. Ha valamelyik fél egy jogát nem gyakorolja, az nem jelenti az arról való lemondást.</p>
     <p>Az ÁSZF-re és a szerződésekre a magyar jog az irányadó. Az ÁSZF-ben nem szabályozott kérdésekben különösen a következő jogszabályok alkalmazandók:</p>
     <ul>
      <Point label="Ptk.:">a Polgári Törvénykönyvről szóló 2013. évi V. törvény;</Point>
      <Point label="Ekertv.:">az elektronikus kereskedelmi szolgáltatások, valamint az információs társadalommal összefüggő szolgáltatások egyes kérdéseiről szóló 2001. évi CVIII. törvény;</Point>
      <Point label="Fogyasztói szerződések:">a fogyasztó és a vállalkozás közötti szerződések részletes szabályairól szóló 45/2014. (II. 26.) Korm. rendelet;</Point>
      <Point label="Digitális tartalom:">a digitális tartalom szolgáltatására és digitális szolgáltatások nyújtására irányuló szerződések részletes szabályairól szóló 373/2021. (VI. 30.) Korm. rendelet;</Point>
      <Point label="Fgytv.:">a fogyasztóvédelemről szóló 1997. évi CLV. törvény;</Point>
      <Point label="Szjt.:">a szerzői jogról szóló 1999. évi LXXVI. törvény;</Point>
      <Point label="Behajtási költségátalány:">a behajtási költségátalányról szóló 2016. évi IX. törvény;</Point>
      <Point label="GDPR:">az Európai Parlament és a Tanács (EU) 2016/679 rendelete.</Point>
     </ul>
    </Section>

    <p className="privacy-original-date">Ez az ÁSZF {effectiveDate.label} napjától hatályos, és mindaddig hatályban marad, amíg újabb változat nem lép a helyébe. A korábbi változatokat a Szolgáltató kérésre megküldi.</p>
    <div className="privacy-document-end"><span>Kérdések a szerződési feltételekről</span><a href="mailto:info@vizitor.hu">info@vizitor.hu</a><a className="privacy-end-top" href="#top">Vissza az elejére</a></div>
   </article>
  </div></div>
 </main>;
}
