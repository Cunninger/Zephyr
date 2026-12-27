# Zephyr Official Website (`site/`)

Standalone static promotional website for **Zephyr** (`https://zep.codeme.asia`), completely isolated from the desktop app's `pnpm` workspace.

## Local Preview

```bash
python3 -m http.server 8088 --directory site --bind 127.0.0.1
```

## Docker Preview

```bash
cd site
docker compose up --build -d
```

## 1Panel OpenResty Deployment (`zep.codeme.asia`)

- Static root: `/opt/1panel/apps/openresty/openresty/www/sites/zep.codeme.asia/public/`
- ACME webroot: `/opt/1panel/apps/openresty/openresty/www/sites/zep.codeme.asia/.well-known/acme-challenge/`
- OpenResty conf: `/opt/1panel/apps/openresty/openresty/conf/conf.d/zep.codeme.asia.conf`
- Reload:

```bash
sudo docker exec 1Panel-openresty-Gz8g openresty -t && sudo docker exec 1Panel-openresty-Gz8g openresty -s reload
```

## Issue HTTPS Certificate (after DNS A record points to `124.222.127.95`)

```bash
sudo /root/.acme.sh/acme.sh --issue -d zep.codeme.asia \
  -w /opt/1panel/apps/openresty/openresty/www/sites/zep.codeme.asia \
  --keylength ec-256 --server letsencrypt
```
