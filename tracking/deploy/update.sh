#!/usr/bin/env bash
# Install or update server-side GTM on the VPS. Safe to re-run; it keeps no data.
# Usage (on the server, inside <repo>/tracking):  ./deploy/update.sh
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f .env ] || { echo "Missing .env — copy .env.example to .env and fill in CONTAINER_CONFIG (chmod 600 .env)."; exit 1; }
chmod 600 .env
if [ -d ../.git ]; then git -C .. pull --ff-only; fi
docker compose pull
docker compose up -d
port=$(grep -E '^TAGGING_PORT=' .env | cut -d= -f2 | cut -d' ' -f1); port=${port:-3020}
for i in $(seq 1 30); do
  if curl -fsS "http://127.0.0.1:${port}/healthz" >/dev/null 2>&1; then echo "sGTM healthy on 127.0.0.1:${port}"; exit 0; fi
  sleep 2
done
echo "sGTM did not become healthy. Logs:"; docker compose logs --tail=80; exit 1
