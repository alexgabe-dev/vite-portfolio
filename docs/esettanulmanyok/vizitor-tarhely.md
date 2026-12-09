# vizitor tárhely: saját felhőtárhely, amit az MI is kezelni tud

> Esettanulmány a vizitor.hu blogra / referenciaoldalra. A képek kitalált bemutató adatokkal készültek
> (demó szerver, „Szerződések” és „Családi album” védett mappa, „ACME” ügyfél). Valódi fájl, ügyfélnév
> vagy a tárhely élő címe nem szerepel benne.
>
> Képek: `vizitor-tarhely/` mappa ugyanitt. Javasolt SEO-cím: „Saját felhőtárhely MI-csatlakozóval – esettanulmány”.
> Meta leírás (155 karakter alatt): „Saját szerveren futó fájltárhely szerződésekhez és ügyfélanyagokhoz, amit Claude, ChatGPT és Gemini is biztonságosan kezel.”

---

## Röviden

| | |
| --- | --- |
| **Típus** | Belső webalkalmazás, saját fejlesztés |
| **Feladat** | Szerződések archiválása, projektfájlok rendszerezése, anyagok bekérése partnerektől – és mindez MI-asszisztensből is |
| **Technológia** | Next.js 16, React 19, Tailwind CSS 4 · Fastify 5, SQLite · saját VPS (Ubuntu, nginx, systemd) · MCP + OAuth 2.1 |
| **Forráskód** | [github.com/alexgabe-dev/file-sharer](https://github.com/alexgabe-dev/file-sharer) |

## A kiinduló helyzet

Egy webfejlesztő napja tele van fájlokkal: aláírt szerződések, árajánlatok, ügyfelektől érkező logók és
arculati kézikönyvek, projektarchívumok. Ezek eddig szét voltak szórva e-mail-mellékletek, felhős
mappák és a saját gép között. Három gond volt ezzel:

1. **A szerződések nem voltak egy helyen**, és nem volt külön védve, ami bizalmas.
2. **Az anyagok bekérése** e-mail-oda-vissza volt: „küldd el a logót”, „nem fér bele”, „melyik a végleges?”.
3. **Egy nagy felhőszolgáltató** havidíjat kér, és az adatok idegen szerveren vannak.

A cél egy saját szerveren futó, gyors és egyszerű tárhely volt, amely ezt a hármat megoldja – és amit
később egy MI-asszisztens is tud kezelni.

## A megoldás

![A vizitor tárhely felülete bemutató adatokkal: mappák, dokumentumok és folyamatban lévő feltöltések](vizitor-tarhely/01-meghajto.webp)

### Ismerős fájlkezelő, gyors felület

Mappák, keresés, csillagozás, kuka, áthelyezés húzással, billentyűparancsok és mobilon is kényelmes
érintéses kezelés. A nagy fájlok feltöltése szünetel­tethető, és az oldal újratöltése után is ott folytatódik,
ahol abbamaradt. PDF-, Word-, kép-, videó- és hangfájlok a böngészőben, letöltés nélkül megnézhetők.

### Jelszóval védett mappák a bizalmas anyagoknak

A szerződések külön, saját jelszóval védett térbe kerülnek. Ha valaki be is jutna a fő tárhelyre, ezeket
akkor sem látja: minden védett mappát külön kell feloldani. Ha egy fájl védett mappába kerül, a rá
mutató nyilvános linkek automatikusan megszűnnek.

### Fájlbekérő link a partnereknek

A partner kap egy linket (opcionálisan jelszóval és lejárattal), azon keresztül feltölti az anyagokat
egyenesen a megfelelő ügyfélmappába – a tárhely többi részét nem látja. A feltöltésekről összesítő
e-mail érkezik, így nem kell figyelni, mikor jött meg a logó.

### Megosztás, napló, mentés

Megosztó linkek jelszóval, lejárattal vagy csak megtekintésre. Napló arról, ki mikor mit csinált, és a
bejelentkezett eszközök listája, ahol bármelyik egy kattintással kiléptethető. A szerver minden éjjel
automatikus mentést készít, hét napra visszamenőleg.

## Az MI-csatlakozó

A projekt legérdekesebb része: a tárhely egy **MCP-szervert** (Model Context Protocol) is kínál, így
Claude-hoz, ChatGPT-hez és a Gemini CLI-hez csatlakoztatható. Ezután természetes nyelven lehet kérni:

> „Hozz létre egy mappát az ACME ügyfélnek `01 Bekért anyagok` almappával, és küldj nekik fájlbekérő
> linket a logókért, 14 napig érvényeset.”

> „Keresd meg az ACME megbízási szerződést, és foglald össze a fizetési feltételeket.”

> „Készíts megosztó linket a végleges árajánlatra, jelszóval, 15 napra.”

Az asszisztens 20 eszközt használhat: böngészés, keresés, fájlok (PDF és Word is) elolvasása,
letöltési link, mappák létrehozása, átnevezés, áthelyezés, kukába helyezés és visszaállítás, feltöltés,
megosztó és fájlbekérő linkek kezelése.

![Az MI-csatlakozás engedélyező oldala: jogosultság kiválasztása, védett mappák feloldása, tulajdonosi jelszó](vizitor-tarhely/02-engedelyezes.webp)

### Biztonság: mit tud tönkretenni az MI?

Ez az első kérdés, amit minden ügyfél feltesz. A válasz: semmit, ami nem visszafordítható.

- **Végleges törlés nincs.** Az MI legfeljebb kukába tehet, onnan minden visszaállítható.
- **Csak olvasás vagy olvasás és módosítás** – a csatlakozáskor kell eldönteni, és a csak olvasó
  kapcsolat a módosító eszközöket nem is látja.
- **A védett mappák alapból zárva vannak.** Csak azt látja az MI, amit a csatlakozáskor jelszóval
  kifejezetten megnyitottunk neki.
- **Minden csatlakozás visszavonható.** Külön eszközként jelenik meg a naplóban („Claude ·
  MI-csatlakozó”), és egy kattintással megszüntethető.
- **Szabványos, jelszó nélküli bekötés.** OAuth 2.1 PKCE-vel: a tárhely jelszava sosem kerül az
  MI-szolgáltatóhoz, csak egy rövid életű, forgó hozzáférési token. Ha egy régi tokent valaki
  újra megpróbál felhasználni, a rendszer az egész kapcsolatot azonnal visszavonja.

![A Napló oldal bejelentkezett eszközei között az MI-csatlakozások is látszanak, egy kattintással kiléptethetők](vizitor-tarhely/03-naplo.webp)

## Amit élesben tanultunk

Az első éles napon az MI egy szerződést nem tudott megnyitni. Kiderült, hogy a fájlnévben lévő „ő” betű
miatt a szerver hibás letöltési fejlécet állított elő – és ez nemcsak az MI-t, hanem a böngészős
letöltést is érintette minden „ő” vagy „ű” betűs fájlnévnél. A javítás szabványos megoldással (RFC 6266),
automatikus teszttel együtt egy órán belül élesbe került.

A tanulság: egy MI-csatlakozó jó tesztelő is. Olyan fájlokat nyit meg sorban, amelyekre kézzel ritkán
kattintanánk rá.

## Eredmény

- A szerződések, ügyfélanyagok és projektfájlok **egy helyen**, saját szerveren vannak.
- Az anyagbekérés **egy link**, nem e-mail-lánc.
- A tárhely napi kezelésének egy része **egy mondatból** elintézhető az MI-asszisztensben.
- Havidíjas felhőszolgáltatás helyett egy már meglévő VPS-en fut, bőven van benne tartalék.
- 76 automatikus backendteszt védi a jogosultságokat, a megosztást és az MI-csatlakozót.

## Neked is kell ilyen?

Saját belső eszköz, ügyfélportál vagy MI-integráció egy meglévő rendszerhez – a vizitor ezt is vállalja.
[Írj nekem](https://vizitor.hu/#kapcsolat), és megnézzük, mi lenne a legegyszerűbb megoldás a te esetedben.
