# tools/card — 名刺サイズのチラシ

提携店に置いてもらう名刺サイズ（91×55mm）・両面のチラシを作ります。表＝「SUITCASE FULL?」の絵と QR、裏＝手書きの税関書類が使えなくなったこと・使い方の3つの手順・予約に含まれるもの（3点までの値段調べ・富士山ガイド）。
インク節約版（`--eco`）を使っています。表の右下（QR の枠の下）にお店の番号（例 HT-01）が入り、QR は `?lang=en&s=<番号>` で LP を開きます。

```
# 提携店ページ用（assets/print の card-*）。番号を省くと HT・CF・FG の 01〜10 を全部作る
python tools/card/build_site.py HT11 CF11

# 1つの番号のいろいろな版（A4 に10面・両面用・折り5組など）を作業フォルダに作る
python tools/card/gen_card.py --eco --code HT01 --outdir out
# 連番を1つの PDF に（1ページに同じ番号5組）
python tools/card/gen_card.py --eco --series PR --count 10 --outdir out
```

QR は Python の qrcode 8.2 で作る（版が違うと、同じ URL でも QR の模様が変わる。2026-12-24 に 8.3.1 で違うことを確かめた）。

番号の頭：HT＝ホテル・宿、CF＝カフェ、FG＝お店、PR＝人に配ってもらう分。
