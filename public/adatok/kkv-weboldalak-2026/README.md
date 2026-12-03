# Magyar kkv-weboldalak 2026 – nyílt adatkészlet

**vizitor kkv-weboldal-felmérés 2026** · 986 magyarországi kis- és középvállalkozás főoldalának mérése 10 iparágban · mérés: 2026. december 3. · licenc: ODbL 1.0

> **English summary.** Open dataset of 986 Hungarian SME homepages across 10 industries, measured on 3 December 2026. It covers mobile lab performance from Google PageSpeed Insights v5 (Lighthouse 13.6.0), CrUX field data where available, basic usability (HTTPS, http→https redirect, viewport, tel:/mailto: links, forms, CMS, footer © year) and tracker and cookie behaviour before any consent interaction. All fields come from a no-click visit in a fresh Chromium context. The sample was drawn from OpenStreetMap. Domains, URLs and business names are removed. Column names are in English, descriptions in Hungarian. Licence: ODbL 1.0.

A felmérés eredményeit bemutató cikk: *Magyar kkv-weboldalak 2026: sebesség, használhatóság és sütikezelés – 986 oldal mérése 10 iparágban* (vizitor.hu blog).

## Fájlok

| Fájl | Tartalom |
| --- | --- |
| `kkv-weboldalak-2026.csv` | Oldalanként egy sor (986 sor, 47 oszlop), anonimizálva. |
| `kkv-weboldalak-2026-iparagak.csv` | Iparági és teljes összesítő (11 sor), ugyanazokkal a küszöbökkel, mint a cikk. |
| `adatszotar.csv` | Az oszlopok típusa, mértékegysége és leírása. |
| `datapackage.json` | Gépi leírás (Frictionless Data Package). |
| `README.md` | Ez a leírás: módszertan, felismerési szabályok, korlátok, hivatkozás. |

**Formátum:** UTF-8 (BOM-mal, hogy az Excel helyesen nyissa meg), vesszővel tagolva, tizedespontként ponttal. Logikai értékek: `1` = igen, `0` = nem. **Az üres mező azt jelenti, hogy a mérés nem adott eredményt** (például elérhetetlen oldal vagy hiányzó terepi adat), nem pedig nullát. Ami nem volt mérhető, az üres maradt. Becsült vagy pótolt érték nincs az adatokban.

## Gyors kezdés

Python (pandas):

```python
import pandas as pd
df = pd.read_csv("kkv-weboldalak-2026.csv", encoding="utf-8-sig")
psi = df[df["lcp_ms"].notna()]
print((psi["lcp_ms"] <= 2500).mean())          # 0.176 – „jó” LCP aránya
br = df[df["browser_status"] == "ok"]
print(br["tracker_before_consent"].mean())    # 0.475 – mérőkód a döntés előtt
```

R:

```r
df <- read.csv("kkv-weboldalak-2026.csv", fileEncoding = "UTF-8-BOM")
mean(df$lcp_ms <= 2500, na.rm = TRUE)          # 0.176
```

## Viszonyítási alapok (n)

| Mutatócsoport | Szűrés | n |
| --- | --- | ---: |
| Teljes minta | minden sor | 986 |
| Elérhetőség, HTTPS | `status == "ok"` | 831 |
| Laborsebesség (pontszám, LCP, TBT, méret) | `lcp_ms` nem üres | 818 |
| CLS | `cls` nem üres | 823 |
| PageSpeed-mérés sikeres | `psi_status == "ok"` | 823 |
| Böngészős mutatók (viewport, linkek, mérőkódok, banner) | `browser_status == "ok"` | 828 |
| http → https átirányítás | `http_to_https` nem üres | 825 |
| Terepi (CrUX) adat | `crux_scope` nem üres | 260 |

Küszöbök: LCP ≤ 2 500 / ≤ 4 000 ms; CLS ≤ 0,1 / ≤ 0,25; TBT ≤ 200 / ≤ 600 ms; INP ≤ 200 / ≤ 500 ms; pontszám ≥ 90 / ≥ 50. A „jó” sáv a küszöböt is tartalmazza (≤), a pontszámnál a 90-et is (≥).

## Módszertan

### 1. Mintavétel

- **Forrás:** OpenStreetMap, Overpass API. Adatbázis-állapot: 2026-12-03T09:23:29Z. Magyarország befoglaló téglalapja: 45,73–48,59 É, 16,11–22,90 K.
- **Iparágak és OSM-címkék:**

| Iparág | OSM-címkék |
| --- | --- |
| fogászat | `amenity=dentist` |
| fodrászat és szépségszalon | `shop=hairdresser`, `shop=beauty` |
| autószerviz | `shop=car_repair`, `shop=tyres` |
| étterem | `amenity=restaurant` |
| szálláshely | `tourism=guest_house`, `tourism=apartment`, `tourism=chalet` |
| állatorvos | `amenity=veterinary` |
| ügyvéd és könyvelő | `office=lawyer`, `office=accountant`, `office=tax_advisor`, `office=notary` |
| szakiparos és építőipar | `craft=electrician`, `plumber`, `carpenter`, `hvac`, `roofer`, `painter`, `tiler`, `builder`, `window_construction`, `office=construction_company` |
| virágbolt és ajándék | `shop=florist`, `shop=gift` |
| optika | `shop=optician`, `shop=hearing_aids` |

- **Weboldal-címke:** `website`, `contact:website` vagy `url`. Ez 15 234 OSM-objektumot adott.
- **Kizárások** (zárójelben a kizárt objektumok száma):
  - márkacímke: `brand`, `brand:wikidata` vagy `operator:wikidata` (457);
  - nem `.hu` domain (8 369);
  - nem saját oldal: közösségi média, katalógus, foglalóoldal vagy ingyenes platform-aloldal (195);
  - közintézmény vagy nonprofit név, illetve domain alapján (40);
  - többszintű intézményi aldomain (138);
  - érvénytelen URL (1);
  - legalább 3 OSM-helyen szereplő domain, vagyis lánc (1 538).

  Ez 4 303 egyedi jelölt domaint hagyott.
- **Kiválasztás:** iparáganként legfeljebb 100 domain, determinisztikus véletlen keveréssel (mulberry32, mag: `vizitor-2026`). Az „ügyvéd és könyvelő” iparágban csak 86 jelölt volt. Összesen 986 oldal.

### 2. Elérhetőség és HTTPS (sima HTTP-kérések)

- Mindkét címre egy-egy GET-kérés ment: `https://<host>/` és `http://<host>/`. A kérések követték az átirányítást, 20 s időkorláttal, legfeljebb 3 próbálkozással (DNS- és TLS-hibánál nincs újrapróbálás). User-Agent: `vizitor-kkv-mero/1.0 (+https://vizitor.hu/)`.
- Ha a host DNS-szinten nem létezett, a `www.` előtagú változatot is kipróbáltuk.
- `https_ok`: a https-kérés választ adott, és a végső URL https.
- `http_to_https`: a http-kérés végső URL-je https.
- **Botvédelem kezelése:** ha a sima kérés 4xx-es vagy 5xx-es kódot kapott, a böngészős betöltés döntött. Az oldal csak akkor kapott `http_4xx`/`http_5xx` státuszt, ha a böngésző is hibakódot kapott.

### 3. Laborsebesség és terepi adat (PageSpeed Insights API v5)

- Végpont: `runPagespeed`, `strategy=mobile`, `category=performance`, `locale=hu`. 429-es vagy 5xx-es válasznál exponenciális visszalépéssel legfeljebb 3 próbálkozás.
- A PSI a mérés idején Lighthouse 13.6.0-t futtatott, *moto g power (2022)* emulációval és a mobil alapértelmezett szimulált lassítással: 150 ms körbefordulási idő, 1 638,4 kbit/s, négyszeres CPU-lassítás.
- Átvett auditok:
  - `performance` kategóriapontszám × 100;
  - `largest-contentful-paint`, `cumulative-layout-shift`, `total-blocking-time`, `first-contentful-paint`, `speed-index`, `total-byte-weight` (numericValue);
  - `network-requests`: az elemek száma.
- **Terepi adat:**
  - elsődlegesen a `loadingExperience` (az URL-re vonatkozik; ha a PSI originre esett vissza, `crux_scope = origin`);
  - ennek hiányában az `originLoadingExperience`;
  - a CLS p75 értékét a PSI százszorosan adja vissza, ezt visszaosztottuk.

### 4. Böngészős mérés (Playwright + Chromium)

- Minden oldal **friss, üres böngészőkontextusban** nyílt meg. Beállítások:
  - eszközprofil: Pixel 7 (Playwright);
  - `locale=hu-HU`, időzóna: Europe/Budapest, `Accept-Language: hu-HU`;
  - service workerek tiltva;
  - felugró ablakok azonnal bezárva.
- Betöltés: `domcontentloaded` (30 s időkorlát), majd várakozás a hálózat elcsendesedésére (`networkidle`) legfeljebb 15 s-ig.
- **Semmire nem kattintottunk**, és űrlapot sem töltöttünk ki. Minden adat ebből az állapotból származik.
- **DOM-mutatók:**
  - `meta[name=viewport]`, `a[href^="tel:"]`, `a[href^="mailto:"]`, `document.forms`;
  - lábléc-évszám: a `footer`, `[role=contentinfo]`, illetve `id`/`class`-ban „footer” szót tartalmazó elemek szövegéből, a `©`, `(c)` vagy `copyright` utáni 1995 és 2027 közötti évszámok közül a legnagyobb. Ha itt nincs ilyen, a body utolsó 4 000 karakteréből.

#### Mérőkódok felismerése (kérés-URL minták)

| Eszköz | Minta |
| --- | --- |
| Google Analytics / gtag | `*.google-analytics.com/*`, `googletagmanager.com/gtag/js`, `*.googletagmanager.com/collect` és `/<betű>/collect` |
| Meta (Facebook) Pixel | `connect.facebook.net/*`, `facebook.com/tr` |
| Microsoft Clarity | `*.clarity.ms/*` |
| DoubleClick | `*.doubleclick.net/*` |
| TikTok Pixel | `analytics.tiktok.com/*`, `*.tiktok.com/i18n/pixel`, `*.tiktok.com/api/v<n>/pixel` |
| Hotjar | `*.hotjar.com/*`, `*.hotjar.io/*` |

#### Követősütik (a böngészőkontextus sütijei a mérés végén)

| Süti | Eszköz |
| --- | --- |
| `_ga`, `_ga_<id>`, `_gid`, `_gcl_*` | Google Analytics / Google Ads |
| `_fbp` | Meta Pixel |
| `_clck` | Microsoft Clarity |

Egy eszköz akkor számít „betöltöttnek” (`tracker_*` = 1), ha a kérésmintája megjelent, vagy a hozzá tartozó süti létrejött. A `_ga_<id>` sütik nevéből az adatkészletben eltávolítottuk a mérési azonosítót.

- **Google Tag Manager:** a `googletagmanager.com/gtm.js` betöltését külön jelöltük, és önmagában nem számítottuk mérőkódnak, mert a tároló hozzájárulás-kezelőt is betölthet.
- **Consent Mode:** az első olyan `google-analytics.com/(g/)collect` kérés `gcs` paramétere, amelyben van ilyen paraméter. Formátum: `G1` + hirdetési tárolás + analitikai tárolás (`1` = megadva, `0` = megtagadva, `-` = nincs beállítva). Például `G100` = mindkettő megtagadva.

#### Sütibanner felismerése

1. **Ismert szolgáltatók:** az adott szolgáltató elemei közül legalább egy látható. Látható az az elem, amelynek nem `display:none`, nem `visibility:hidden`, nem 0 az átlátszatlansága, és a mérete nagyobb nullánál. Shadow DOM esetén a belső elemeket vizsgáltuk.

   A felismert szolgáltatók: Cookiebot, CookieYes (beleértve a Cookie Law Info-t), Complianz, OneTrust, Usercentrics, Google CMP, Borlabs Cookie, CookieHub, iubenda, Termly, Klaro, Real Cookie Banner, Moove GDPR, Cookie Notice, CookieFirst, Didomi.
2. **Általános felismerés,** ha az 1. lépés nem talált semmit. Kell hozzá egy látható elem, amelyre mindhárom feltétel teljesül:
   - az `id`, a `class` vagy az `aria-label` attribútuma a cookie, consent, gdpr, süti, adatkezel vagy privacy szót tartalmazza, vagy az elem párbeszédablak (`role=dialog`, `aria-modal`);
   - a szövegében szerepel a cookie vagy a süti szó;
   - van benne gomb vagy link például ilyen felirattal: elfogad, accept, engedélyez, beleegyez, rendben, értem, elutasít, beállítás, allow, agree, ok.

   Ilyenkor `banner_provider = általános`.
- `cmp_scripts`: a hozzájárulás-kezelők szkriptjei a kérések és a HTML alapján (például `consent.cookiebot.com`, `cdn-cookieyes.com`, `cdn.cookielaw.org`, `usercentrics.eu`). Ez a mező akkor is kitöltődik, ha banner nem látszott.

#### CMS-felismerés

Az alábbi jelek közül bármelyik elég, az első egyező szabály dönt:
- generator meta;
- jellemző erőforrás-útvonal a nyers HTML-ben, a renderelt HTML-ben vagy a kérésekben;
- jellemző HTTP-fejléc.

| Platform | Jelek (példák) |
| --- | --- |
| WordPress | `/wp-content/`, `/wp-includes/`, `api.w.org`, `x-pingback` fejléc; WooCommerce: `/wp-content/plugins/woocommerce/` |
| Wix | `static.wixstatic.com`, `static.parastorage.com`, `x-wix-request-id` |
| Shopify | `cdn.shopify.com`, `x-shopid`, `_shopify_` süti |
| Squarespace | `static1.squarespace.com`, `server: squarespace` |
| Webflow | `data-wf-page`, `website-files.com` |
| Joomla | `/media/jui/`, `/media/system/js/`, `/components/com_*` |
| UNAS | unas(cdn).hu/eu/com erőforrás, `shop_ordered` |
| Shoprenter | `cdn.shoprenter.hu`, `ShopRenter.customer` |
| egyéb (részletezve) | Drupal, PrestaShop, Webnode, Weebly, GoDaddy, Jimdo, Magento, OpenCart, TYPO3, Next.js, Gatsby |

A szöveges tartalomban előforduló szavak (például egy blogcikkben említett „WooCommerce”) nem számítanak jelnek, csak az erőforrás-hivatkozások.

### 5. Anonimizálás

- **Elhagyott mezők:** domain, URL, cégnév, település, végső URL, részletes hibaüzenetek, a viewport meta pontos tartalma, a CMS-jelek listája, a mérés pontos időpontja. A mérés teljes időtartama: 2026. december 3., 10:25–12:11 CET.
- A település helyett csak a régió szerepel (`budapest` / `videk` / `ismeretlen`).
- A letöltött adatmennyiség 10 kB-ra kerekítve szerepel (`total_kb`).
- A sorok kriptográfiai véletlennel összekeverve, sorszám-azonosítóval szerepelnek.

Az anonimizálás célja, hogy az adatkészlet ne nevezzen meg és ne rangsoroljon vállalkozásokat. Kérjük, ne próbáld az egyes sorokat konkrét oldalakhoz kötni.

## Korlátok

- **A minta nem reprezentatív a teljes magyar kkv-szektorra.** Csak az OSM-ben weboldallal szereplő, `.hu` domaint használó, láncnak nem minősülő vállalkozások kerülhettek bele.
- **Egyetlen időpont és egyetlen mérés oldalanként.** A laborértékek ismételt futtatáskor eltérhetnek.
- **Csak a főoldal.** Aloldalak, webshopok és foglalási folyamatok nincsenek benne.
- **A CrUX-adat csak megfelelően látogatott oldalakra érhető el** (a PageSpeed-mért oldalak 31,6%-a), így ez a részminta nem véletlenszerű.
- **A felismerés ismert mintákon alapul.** Egyedi bannerek és CMS-ek felismeretlenek maradhatnak, ezért a látható banner aránya valószínűleg alulbecsült.
- **Botvédelem:** egyes oldalak blokkolhatták a mérőgépet vagy a Google mérőszerverét.
- **Szinte üres oldalak:** 10 oldal (`kozel_ures_oldal = 1`) 50 kB alatti és legfeljebb 2 kérésből áll. Valószínűleg parkoló vagy üres oldalak, és mindegyiken jó az LCP. Nélkülük a jó LCP aránya 17,6% helyett 16,6% (n = 808).
- **Tények, nem minősítés.** Az adatok egy kattintás nélküli látogatás megfigyelései. Jogi megfelelőségről nem mondanak semmit.

## A mérőprogram

A mérést a vizitor saját fejlesztésű, nyílt forrású komponensekre épülő mérőprogramja végezte: Node.js 22, Playwright/Chromium és a Google PageSpeed Insights API v5. A program forráskódja jelenleg nem nyilvános. A fenti leírás a program által ténylegesen alkalmazott összes felismerési szabályt és küszöböt tartalmazza, így a mérés más eszközzel is megismételhető. A nyilvános adatkészletet a program `export-dataset` lépése állította elő a nyers eredményekből.

## Licenc és hivatkozás

Az adatkészlet licence: **Open Database License (ODbL) 1.0** – https://opendatacommons.org/licenses/odbl/1-0/. Szabadon felhasználható, módosítható és továbbadható, beleértve a kereskedelmi célt is, ha:
- feltünteted a forrást;
- a belőle származtatott adatbázist ugyanezzel a licenccel osztod meg.

A minta az OpenStreetMap adataiból készült: **© az OpenStreetMap közreműködői**, ODbL – https://www.openstreetmap.org/copyright.

**Javasolt hivatkozás:**

> vizitor (2026). *Magyar kkv-weboldalak 2026 – nyílt adatkészlet* [adatkészlet]. Mérés: 2026. december 3. Mintaforrás: © az OpenStreetMap közreműködői, ODbL. https://vizitor.hu/

Kérdés vagy hibajelzés: vizitor.hu.
