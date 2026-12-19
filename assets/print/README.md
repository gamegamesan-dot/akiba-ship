# assets/print — 印刷用PDF

配布・提案用の印刷物（確定版PDF）。

ファイル名は公開URLで直接リンクできるよう英数字（ASCII）に統一しています。

| ファイル名 | 用途（日本語） | 判型 |
|---|---|---|
| `proposal-hotel-a4.pdf` | ホテル・ホステル向け 導入提案書（日英2ページ） | A4 |
| `proposal-retail-a4.pdf` | 物販店（フィギュア・ホビー店等）向け 導入提案書 | A4 |
| `proposal-cafe-a4.pdf` | コンカフェ向け 導入提案書 | A4 |
| `card-<コード>-a4.pdf`（例 `card-HT01-a4.pdf`） | **いま使っている**提携店用の名刺サイズのチラシ（両面）。A4 の左に表・右に裏を5組並べた版（真ん中で山折り・点線で切る） | A4 |
| `card-<コード>.pdf` | 上の1枚分（1ページ目＝表・2ページ目＝裏） | 91×55mm・2ページ |
| `card-preview.png`・`card-<コード>-preview.png` | 提携店ページに載せる見本（上が表・下が裏、幅 800px） | PNG |
| `flyer-a6.pdf` | 店頭配布用チラシ（片面：スーツケースの絵・含まれるもの・From ¥4,410・QR） | A6 片面（1ページ） |
| `flyer-<コード>.pdf`（例 `flyer-HT01.pdf`） | 提携店ごとの紹介コード入りチラシ（QR に `?s=<コード>`・右下にコード） | A6 片面（1ページ） |
| `flyer-<コード>-a4.pdf`（例 `flyer-HT01-a4.pdf`） | 上のチラシを A4 に4枚並べた版（切り取り線つき・お店のプリンター用） | A4 |
| `flyer-a6-preview.png`・`flyer-<コード>-preview.png` | 提携店ページに載せるチラシの見本（幅 800px の PNG。番号付きで開いたときはそのお店の分） | PNG |

提携店ごとのファイル名は**コードだけ**にしています（店名は入れない）。名刺チラシ（`card-*`）は HT・CF・FG の 01〜10 があります（`tools/card/build_site.py` で作る）。A6 のチラシ（`flyer-*`）は 2026-12-20 から使っていません（`HT01`・`CF01`・`FG01` だけ残っています）。

これらは提携店募集ページ [`/partner/`](../../partner/index.html) からもリンクされています。

### 旧ファイル名との対応（2026-08-07 リネーム）

| 旧ファイル名（日本語） | 新ファイル名（ASCII） |
|---|---|
| `店舗様ご提案_OmakaseShip_A4.pdf` | `proposal-retail-a4.pdf` |
| `コンカフェ様ご提案_OmakaseShip_A4.pdf` | `proposal-cafe-a4.pdf` |
| `チラシA6_両面_OmakaseShip.pdf` | `flyer-a6-2side.pdf`（→ いまは `flyer-a6.pdf`） |
| `ホテル・ホステル様ご提案_OmakaseShip_A4.pdf` | `proposal-hotel-a4.pdf`（2026-08-08 新規） |
| `flyer-a6-2side.pdf` | `flyer-a6.pdf`（2026-12-11 片面に変更） |

## 印刷メモ

- **A6チラシは A4 に 4面付けで印刷**してください（A4 1枚から A6 が4枚取れます）。
  提携店ごとのチラシは `flyer-<コード>-a4.pdf` をそのまま A4 で印刷すれば4枚取れます（余白を残してあるので、ふちなし印刷でなくても切れません）。
  白黒（グレー）で印刷しても QR は読めます（100dpi・150dpi のグレーの画像で読み取りを確かめた）。
- 掲載価格は「From ¥4,410（米国 500g）」と「about $28」だけで、[`rates.js`](../../rates.js) の値と一致しています（料金の唯一の正）。
- 2026-12-11 に、両面（表＝サービス・裏＝手順と料金表）から片面の「スーツケースの絵」の版に替えました（Claude Design の案B）。
- チラシPDFは [`tools/flyer/gen_flyer.py`](../../tools/flyer/gen_flyer.py) で生成しています。
  `rates.js` を変更した場合は、生成スクリプト側の価格を合わせて更新し、
  チラシPDFを再作成してください（詳細は `tools/flyer/README.md`）。
