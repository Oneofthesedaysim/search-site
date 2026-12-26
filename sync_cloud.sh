#!/bin/bash
# Копирует страницы сайта и скрипты расчёта в клон search-cloud и пушит одним коммитом, только если файлы изменились.
# Сбой не страшен для выкладки Мака: пишем строку в update.log и выходим с 0. Секретов не трогает.
CL="$HOME/Projects/search-cloud"
J="$(cd "$(dirname "$0")/.." && pwd)"
LOGF="$J/site/update.log"
say(){ echo "$(date '+%F %T') sync_cloud: $*" >> "$LOGF"; }
export PATH=/opt/homebrew/bin:/usr/bin:/bin
[ -d "$CL/.git" ] || { say "нет клона $CL"; exit 0; }
GH=(git -C "$CL" -c credential.helper= -c "credential.helper=!/opt/homebrew/bin/gh auth git-credential")
"${GH[@]}" pull -q --rebase origin main >/dev/null 2>&1 || { say "pull не прошёл"; exit 0; }
for f in app.html index.html flow.js reveal.js notionopen.js siteblock.js texts.js thumb.png CNAME build_enc.py check_enc.py; do
  [ -f "$J/site/$f" ] && cp "$J/site/$f" "$CL/site/$f"; done
for f in artifacts_data.py notion_export.py dash_unified.py status_snapshot.py source_of.py; do
  [ -f "$J/сбор/$f" ] && cp "$J/сбор/$f" "$CL/сбор/$f"; done
mkdir -p "$CL/сбор/dashcalc"; for f in live.js run.js; do [ -f "$J/сбор/dashcalc/$f" ] && cp "$J/сбор/dashcalc/$f" "$CL/сбор/dashcalc/$f"; done
[ -f "$J/сбор/сайт/umami_share.mjs" ] && cp "$J/сбор/сайт/umami_share.mjs" "$CL/сбор/сайт/umami_share.mjs"
git -C "$CL" add -A site "сбор" 2>/dev/null
if git -C "$CL" diff --cached --quiet; then exit 0; fi
git -C "$CL" -c user.name=Alex -c user.email=noreply@example.com commit -q -m "Синхронизация с Маком" || { say "commit не прошёл"; exit 0; }
"${GH[@]}" push -q origin main >/dev/null 2>&1 && say "отправлено: $(git -C "$CL" diff --stat HEAD~1 | tail -1)" || say "push не прошёл"
exit 0
