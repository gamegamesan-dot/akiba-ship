# tools/flyer — チラシ生成スクリプト

Omakase Ship の A6 片面チラシ（PDF・1ページ）を生成します。
2026-12-11 に両面（表＝サービス・裏＝手順と料金表）から、片面の「スーツケースの絵」の版（Claude Design の案B）に替えました。
紹介元コード付きのパートナー配布用チラシを、コードごとに作り分けられます。

## 実行例

```bash
# 汎用チラシ（コードなし＝QRに ?s= は付かない）→ assets/print/flyer-a6.pdf
python gen_flyer.py

# パートナー店舗コード付き（QRに ?s=CF01 が付く）→ assets/print/flyer-CF01.pdf
python gen_flyer.py --code CF01
# A4 に4枚並べた版（切り取り線つき）も作る → assets/print/flyer-CF01-a4.pdf
python gen_flyer.py --code CF01 --a4
```

- `--code` … 紹介元コード。`[A-Z]{2}\d{2,3}`（例 `CF01` `FG02` `HT101`）。空なら汎用チラシ。
- `--store` … 店名（誌面にもファイル名にも出ない。手元の見分け用）。
- `--base` … 公開URL（既定 `https://gamegamesan-dot.github.io/akiba-ship/`）。
- `--a4` … チラシを A4 に4枚並べた版も作る（四隅の余白 6mm・間 8mm・約90%に縮小・点線の切り取り線）。
- `--outdir` … 出力先（既定はリポジトリの `assets/print`）。ファイル名は**コードだけ**（`flyer-<コード>.pdf`・`flyer-<コード>-a4.pdf`）。
- `--work` … 作業用フォルダ（フォントの切り出し・QR の画像。空なら一時フォルダ）。

## 新しい番号のチラシを作ったら

新しい番号のチラシを作ったら、**`--a4` 付きで作り**、**同じ名前の `-preview.png` も作る**こと。
提携店ページ（`partner/?s=<コード>`）は、`flyer-<コード>-a4.pdf` があるとそのお店専用の表示に切り替わり、
見本の画像に `flyer-<コード>-preview.png` を使います（無いと汎用の見本のまま）。

```bash
python gen_flyer.py --code HT02 --a4
# 見本の画像（幅 800px）
cd ../../assets/print
pdftoppm -png -singlefile -scale-to-x 800 -scale-to-y -1 flyer-HT02.pdf flyer-HT02-preview
```

汎用（番号なし）の見本は `flyer-a6.pdf` → `flyer-a6-preview.png`（提携店ページのふつうの表示で使う）。

## コード規則（先頭2文字＝業種）

| 接頭 | 業種 |
|---|---|
| `FG` | 物販店 |
| `CF` | コンカフェ |
| `HT` | ホテル |

数字は各店の連番（2〜3桁）。誌面には `CF-01` の形で表示されます。

## QR コード

チラシの QR（1つ）は LP（`/`）を指します。
`--code` を付けると URL に **`?s=CODE`** が付与され、
[`tracking.js`](../../tracking.js) が来訪者を紹介元コードで記録します。

## 日本語フォント（mkfont.py）

`gen_flyer.py` は実行時に [`mkfont.py`](mkfont.py) を呼び、**Noto Sans CJK**（JP フェイス）を
誌面で使う文字だけに**サブセット化**して埋め込みます（OTF/CFF → glyf TTF に変換）。
これによりPDFが軽量になり、環境非依存で日本語・中文・한국어が表示されます。

- 元フォント: `/usr/share/fonts/opentype/noto/NotoSansCJK-{Regular,Bold}.ttc`
- 見出し（SUITCASE FULL? など）は極太の `NotoSansCJK-Black.ttc`（Ubuntu なら `apt install fonts-noto-cjk-extra`）。
  無い環境では `mkfont.py` が Black を作らずに飛ばし、`gen_flyer.py` は太字（Bold）で代わりにします。
- 中間: `--work` のフォルダ（空なら一時フォルダ。`mkfont.py` には引数で渡す）
- ⚠️ **Windows で動かす場合**は、`mkfont.py` の `/usr/share/fonts` を**自環境に合わせて要修正**。
  Noto Sans CJK 本体（`.ttc`）も別途インストールが必要です（Ubuntu なら `apt install fonts-noto-cjk`）。
- 依存: `reportlab` / `qrcode` / `pillow` / `fonttools`

## 掲載価格は rates.js と手動同期

チラシの価格は **`From ¥4,410`（米国 500g）と `about $28` だけ**で（料金表は無くなった）、
このスクリプト内に**ハードコード**されており、[`rates.js`](../../rates.js) とは**手動同期**です。

> **`rates.js` を変更したら、このスクリプトの価格を合わせて更新し、
> PDF を再生成し直すこと。** 料金の唯一の正は `rates.js`。
