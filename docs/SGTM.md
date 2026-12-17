# Szerveroldali GTM (tracking.vizitor.hu)

A Google-mérés (GA4, a belőle importált Google Ads-konverziók) a saját VPS-en futó szerveroldali GTM-en keresztül jut a Google-hoz. A Meta Conversions API ettől független, a Vercelen fut (`/api/meta-event/`, `/api/contact/`), nem megy át az sGTM-en, így nincs duplikáció.

- Szerverkonténer: `GTM-M5WTL232` (vizitor.hu fiók, „tracking.vizitor.hu”).
- Kiszolgálás: `tracking.vizitor.hu` → nginx → `127.0.0.1:3020` (tagging), `tracking-preview.vizitor.hu` → `127.0.0.1:3021` (preview).
- Hivatalos image: `gcr.io/cloud-tagging-10302018/gtm-cloud-image:stable`. Nem tárol adatot, nincs adatbázis.
- Az nginx nem ír access logot (a kérések a látogató IP-címét hordozzák), és csak a látogató IP-jét adja tovább `X-Forwarded-For`-ban (GA4 hozzávetőleges hely).

## Telepítés

1. **DNS (dns24.hu):** két A-rekord a VPS IP-címére: `tracking.vizitor.hu`, `tracking-preview.vizitor.hu`. A Vercelre mutató rekordokhoz ne nyúlj.
2. **Szabad portok:** 3020 és 3021 (`ss -ltn`).
3. A szerveren, a meglévő repóban:

```bash
cd ~/vizitor && git pull --ff-only && cd tracking && cp .env.example .env && nano .env
```

A `CONTAINER_CONFIG` értéke: GTM → tracking.vizitor.hu konténer → Admin → Container Settings → „Set up your tagging server” → Manually → Container Config.

```bash
./deploy/update.sh
```

```bash
sudo cp deploy/nginx-tracking.vizitor.hu.conf /etc/nginx/sites-available/tracking.vizitor.hu && sudo ln -s /etc/nginx/sites-available/tracking.vizitor.hu /etc/nginx/sites-enabled/ && sudo nginx -t && sudo systemctl reload nginx
```

```bash
sudo certbot --nginx -d tracking.vizitor.hu -d tracking-preview.vizitor.hu
```

Ellenőrzés: `curl https://tracking.vizitor.hu/healthz` → `ok`.

4. **GTM szerverkonténer:** Admin → Container Settings → Server container URLs: `https://tracking.vizitor.hu`. A GA4 kliens alapból benne van; GA4-címke (Google Analytics: GA4, trigger: Client Name = GA4), publikálás.
5. **GTM webkonténer:** a „Vizitor – GA4 configuration” Google-címkében `server_container_url` = `https://tracking.vizitor.hu`, publikálás.

Frissítés: `cd ~/vizitor/tracking && ./deploy/update.sh` (új image, újraindítás). Napló: `docker compose logs -f tagging`.
