#!/bin/sh
set -eu
cd /app
for key in MYSQLHOST MYSQLPORT MYSQLDATABASE MYSQLUSER MYSQLPASSWORD APP_KEYS ADMIN_JWT_SECRET API_TOKEN_SALT TRANSFER_TOKEN_SALT ENCRYPTION_KEY; do
  if [ -z "$(printenv "$key" || true)" ]; then echo "Missing $key" >&2; exit 1; fi
done
mkdir -p public/uploads
if [ "$(id -u)" = 0 ]; then
  chown node:node public/uploads
  exec setpriv --reuid=node --regid=node --init-groups node node_modules/@strapi/strapi/bin/strapi.js start
fi
test -w public/uploads || { echo "Volume /app/public/uploads must be writable" >&2; exit 1; }
exec node node_modules/@strapi/strapi/bin/strapi.js start
