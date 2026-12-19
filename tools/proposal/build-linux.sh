#!/bin/bash
# ============================================================
# tools/proposal/build-linux.sh
# Linux で hotel/retail/cafe の HTML を A4 の PDF にして assets/print/ に出す（Windows は build.ps1）。
# Google Fonts を読めない場所でも同じ見た目になるよう、字は npm の @fontsource から読む。
#   準備： mkdir -p ~/proposal-fonts && cd ~/proposal-fonts && npm init -y \
#          && npm install @fontsource/archivo @fontsource/space-mono @fontsource/biz-udgothic
#   使い方： FONTS=~/proposal-fonts bash tools/proposal/build-linux.sh
# 元の HTML は変えない（Google Fonts の行だけを差し替えた写しを作って印刷する）。
# 作ったあと、ページ数（宿 2・お店 1・カフェ 1）が変わっていないことを確かめる。
# ============================================================
set -e
SRC="$(cd "$(dirname "$0")" && pwd)"
OUT="$SRC/../../assets/print"
FONTS="${FONTS:?FONTS に @fontsource を入れたフォルダを指定してください}"
WORK="$(mktemp -d)"
CHROME="$(command -v google-chrome || command -v chromium || command -v chromium-browser)"
cp "$SRC/common.css" "$WORK/common.css"
{
  for f in biz-udgothic/400 biz-udgothic/700 archivo/400 archivo/700 archivo/800 archivo/900 space-mono/400 space-mono/700; do
    echo "@import url(\"file://$FONTS/node_modules/@fontsource/$f.css\");"
  done
} > "$WORK/local-fonts.css"
for pair in hotel:proposal-hotel-a4:2 retail:proposal-retail-a4:1 cafe:proposal-cafe-a4:1; do
  IFS=: read -r h p pages <<< "$pair"
  python3 - "$SRC/$h.html" "$WORK/$h.html" <<'PY'
import sys, re, io
s = io.open(sys.argv[1], encoding="utf-8").read()
s = re.sub(r'<link rel="preconnect"[^>]*>\n', '', s)
s, n = re.subn(r'<link href="https://fonts\.googleapis\.com/[^"]*" rel="stylesheet">', '<link rel="stylesheet" href="local-fonts.css">', s)
assert n == 1, "Google Fonts の行が見つからない"
io.open(sys.argv[2], "w", encoding="utf-8").write(s)
PY
  "$CHROME" --headless=new --no-sandbox --disable-gpu --no-pdf-header-footer --no-margins --allow-file-access-from-files \
    --virtual-time-budget=8000 "--print-to-pdf=$OUT/$p.pdf" "file://$WORK/$h.html" >/dev/null 2>&1
  got="$(pdfinfo "$OUT/$p.pdf" | awk '/^Pages/{print $2}')"
  echo "  $h.html -> $p.pdf（$got ページ）"
  [ "$got" = "$pages" ] || { echo "ページ数が変わりました（$pages のはず）：文を短くしてください"; exit 1; }
done
