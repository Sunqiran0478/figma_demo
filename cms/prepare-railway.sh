#!/bin/sh
set -eu
umask 077
cd "$(dirname "$0")"
out=.env.railway
if [ -e "$out" ]; then echo "已存在 $out。请复用，避免覆盖原密钥。" >&2; exit 1; fi
command -v openssl >/dev/null
printf '首位管理员邮箱（由你控制）: '
IFS= read -r email
printf '%s\n' "$email" | LC_ALL=C grep -Eq '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$' || { echo '请检查邮箱格式'; exit 1; }
key(){ openssl rand -hex 32; }
tmp=$(mktemp .env.tmp.XXXXXX)
trap 'rm -f "$tmp"' EXIT
cat >"$tmp" <<'VARS'
MYSQLHOST=${{MySQL.MYSQLHOST}}
MYSQLPORT=${{MySQL.MYSQLPORT}}
MYSQLDATABASE=${{MySQL.MYSQLDATABASE}}
MYSQLUSER=${{MySQL.MYSQLUSER}}
MYSQLPASSWORD=${{MySQL.MYSQLPASSWORD}}
TRUST_PROXY=true
VARS
printf 'FIRST_ADMIN_EMAIL=%s\n' "$email" >>"$tmp"
printf 'FIRST_ADMIN_PASSWORD=Aa7%s\n' "$(openssl rand -hex 20)" >>"$tmp"
printf 'APP_KEYS=%s,%s,%s,%s\n' "$(key)" "$(key)" "$(key)" "$(key)" >>"$tmp"
for name in ADMIN_JWT_SECRET API_TOKEN_SALT TRANSFER_TOKEN_SALT ENCRYPTION_KEY; do
 printf '%s=%s\n' "$name" "$(key)" >>"$tmp"
done
test "$(wc -l <"$tmp" | tr -d ' ')" = 13
mv "$tmp" "$out"
echo "已写入 $(pwd)/$out。只在本机保管。请勿上传、截图或发给他人。"
