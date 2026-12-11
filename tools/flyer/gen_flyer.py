# -*- coding: utf-8 -*-
"""Omakase Ship の A6 チラシ（片面）を作る。

2026-12-11 カジさんの決定で、両面（表＝文字、裏＝手順・料金表）から、片面の「スーツケースの絵」の版
（Claude Design のキャンバス「Omakase Ship チラシ 表面の案」の案B）に替えた。
寸法は下書き（397×559px）を 1px = 0.75pt で写している。
"""
import os, sys, subprocess, argparse, re, tempfile
from reportlab.pdfgen import canvas
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
import qrcode

# ---------------------------------------------------------------- args
ap = argparse.ArgumentParser(description='Generate the Omakase Ship A6 flyer (one side).')
ap.add_argument('--code', default='',
                help='Partner store code, e.g. CF01. Blank = generic flyer.')
ap.add_argument('--store', default='', help='Store name (not printed; for your own notes).')
ap.add_argument('--base', default='https://gamegamesan-dot.github.io/akiba-ship/')
# 出力先と作業用フォルダ（フォントの切り出し）。既定はリポジトリの assets/print と一時フォルダ。
HERE = os.path.dirname(os.path.abspath(__file__))
ap.add_argument('--outdir', default=os.path.join(HERE, '..', '..', 'assets', 'print'))
ap.add_argument('--work', default='', help='作業用フォルダ（空なら一時フォルダ）')
ap.add_argument('--a4', action='store_true',
                help='A4 に4枚並べた版（切り取り線つき）も作る：flyer-CODE-a4.pdf')
A = ap.parse_args()
WORK = A.work or tempfile.mkdtemp(prefix='flyer_')
os.makedirs(WORK, exist_ok=True)

CODE = A.code.strip().upper()
if CODE and not re.fullmatch(r'[A-Z]{2}\d{2,3}', CODE):
    raise SystemExit('code must look like CF01 / FG02 / HT101')
PRETTY = CODE[:2] + '-' + CODE[2:] if CODE else ''
URL_LP = A.base + (('?s=' + CODE) if CODE else '')

# ---------------------------------------------------------------- strings
S = {
    'hook1':    'SUITCASE',
    'hook2':    'FULL?',
    'sub':      'Ship the rest home.',
    'cap1':     'Won’t fit?',
    'cap2':     'We box it and post it.',
    'incl':     'Included',
    'i1':       'Packing',
    'i2':       'Customs form',
    'i3':       'Tracking',
    'scan':     'Scan: price & booking',
    # 米国あて 500g の合計（手数料 ¥1,950＋小形包装物 ¥2,460。rates.js から計算・2026-12-10）。
    # rates.js を変えたら、ここも合わせて直して PDF を作り直すこと。
    'from':     'From ¥4,410',
    'fromSub':  '500 g to the USA · about $28',
    'brand':    'Omakase Ship',
    'brandSub': 'Akihabara, Tokyo',
    'langs':    'English · 中文 · 한국어 · 日本語',
    'cut':      '切り取り線 · Cut along the dashed lines',
}

# ---------------------------------------------------------------- fonts
CHARS = ''.join(S.values()) + PRETTY + '0123456789 -'
open(os.path.join(WORK, 'flyer_chars.txt'), 'w', encoding='utf-8').write(CHARS)
FD = os.path.join(WORK, 'fonts')
BLACK = os.path.join(FD, 'NotoCJK-black.ttf')
if os.path.exists(BLACK):
    os.remove(BLACK)          # 前の回の残り（文字が足りないことがある）は使わない
subprocess.run([sys.executable, os.path.join(HERE, 'mkfont.py'), WORK], check=True)
pdfmetrics.registerFont(TTFont('N',  os.path.join(FD, 'NotoCJK-reg.ttf')))
pdfmetrics.registerFont(TTFont('NB', os.path.join(FD, 'NotoCJK-bold.ttf')))
# 見出しは極太（Black）。入っていない環境では太字で代わりにする。
pdfmetrics.registerFont(TTFont('NK', BLACK if os.path.exists(BLACK) else os.path.join(FD, 'NotoCJK-bold.ttf')))

INK, GRAY, RULE = HexColor('#0E1626'), HexColor('#5A6779'), HexColor('#C4CEDE')
RED, BLUE, PANEL = HexColor('#C8352C'), HexColor('#1D4E9C'), HexColor('#EDF1F8')
WHITE = HexColor('#FFFFFF')
LOGO_NAVY, LOGO_RED = HexColor('#1B2A4A'), HexColor('#E2493E')   # X のアイコン・固定ポストと同じロゴの色

A6 = (105*mm, 148*mm)
W, H = A6
PX = 0.75                     # 下書きの 1px
STRIPE = 14*PX                # 上下のエアメールの帯
M = 40*PX                     # 左右の余白

os.makedirs(A.outdir, exist_ok=True)
OUT = os.path.join(A.outdir, ('flyer-%s.pdf' % CODE) if CODE else 'flyer-a6.pdf')
OUT4 = os.path.join(A.outdir, ('flyer-%s-a4.pdf' % CODE) if CODE else 'flyer-a6-a4.pdf')
c = None


def bo(size, lh):
    """行の高さ lh（em）の行で、行の上端からベースラインまで（Noto Sans CJK：上 1.16em・下 0.288em）。"""
    return ((lh - 1.448) / 2 + 1.16) * size


def text(x, y, s, font, size, col, cs=0.0, anchor='l'):
    w = pdfmetrics.stringWidth(s, font, size) + cs * len(s)
    if anchor == 'c':
        x -= w / 2
    elif anchor == 'r':
        x -= w
    t = c.beginText()
    t.setTextOrigin(x, y)
    t.setFont(font, size)
    t.setFillColor(col)
    t.setCharSpace(cs)        # 0 のときも入れ直す（字間は PDF の中で次の文字列に引き継がれるため）
    t.textOut(s)
    c.drawText(t)
    return w


def stripe(y0):
    """エアメールの斜めの帯（赤・白・青・白）。"""
    h, r2 = STRIPE, 2 ** 0.5
    per = 42*PX*r2
    c.saveState()
    p = c.beginPath(); p.rect(0, y0, W, h)
    c.clipPath(p, stroke=0, fill=0)
    c.setFillColor(WHITE); c.rect(0, y0, W, h, stroke=0, fill=1)
    base = -2 * per
    while base - h <= W:
        for a, b, col in ((0, 14, RED), (21, 35, BLUE)):
            xa, xb = base + a*PX*r2, base + b*PX*r2
            q = c.beginPath()
            q.moveTo(xa, y0 + h); q.lineTo(xb, y0 + h); q.lineTo(xb - h, y0); q.lineTo(xa - h, y0); q.close()
            c.setFillColor(col); c.drawPath(q, stroke=0, fill=1)
        base += per
    c.restoreState()


def _poly(pts, close=False, fill=False, col=INK, w=2.6):
    c.setStrokeColor(col); c.setLineWidth(w); c.setFillColor(WHITE)
    p = c.beginPath(); p.moveTo(*pts[0])
    for q in pts[1:]:
        p.lineTo(*q)
    if close:
        p.close()
    c.drawPath(p, stroke=1, fill=1 if fill else 0)


def _rot(ang, cx, cy):
    c.translate(cx, cy); c.rotate(ang); c.translate(-cx, -cy)


def illustration(x0, ytop, wpt):
    """入りきらないスーツケース → 箱にして送る（下書きの SVG を写したもの。座標は SVG のまま・下向き）。"""
    k = wpt / 317.0
    c.saveState()
    c.translate(x0, ytop); c.scale(k, -k); c.translate(0, -3)
    c.setLineCap(1); c.setLineJoin(1)
    _poly([(52, 62), (43, 18)], w=7)                          # 突き出た筒
    for (x, y, w, h), rot in (((24, 34, 40, 34), (-9, 44, 51)), ((62, 16, 50, 50), (6, 87, 41))):
        c.saveState(); _rot(*rot)
        c.setStrokeColor(INK); c.setLineWidth(2.6); c.setFillColor(WHITE)
        c.roundRect(x, y, w, h, 2, stroke=1, fill=1)
        if rot[0] == 6:
            _poly([(70, 33), (112, 37)])                      # 箱のふたの線
        c.restoreState()
    c.saveState(); _rot(15, 121, 54)
    c.setStrokeColor(INK); c.setLineWidth(2.6); c.setFillColor(WHITE)
    c.roundRect(104, 40, 34, 28, 2, stroke=1, fill=1)
    c.restoreState()
    c.setStrokeColor(INK); c.setLineWidth(2.6); c.setFillColor(WHITE)
    c.roundRect(14, 66, 128, 70, 10, stroke=1, fill=1)        # スーツケース
    _poly([(46, 66), (46, 136)]); _poly([(110, 66), (110, 136)])
    _poly([(68, 80), (88, 80)], w=5)                          # 取っ手
    c.setStrokeColor(INK); c.setLineWidth(2.6); c.setFillColor(WHITE)
    c.circle(40, 142, 5, stroke=1, fill=1); c.circle(116, 142, 5, stroke=1, fill=1)
    c.setStrokeColor(RED); c.setLineWidth(3); c.setDash([2, 8], 0)   # 点線の矢印
    p = c.beginPath(); p.moveTo(156, 58); p.curveTo(178, 28, 204, 26, 228, 48)
    c.drawPath(p, stroke=1, fill=0); c.setDash([], 0)
    _poly([(218, 38), (229, 48), (214, 51)], col=RED, w=3)
    _poly([(214, 82), (228, 66), (304, 66), (290, 82)], close=True, fill=True)    # 箱
    _poly([(290, 82), (304, 66), (304, 120), (290, 136)], close=True, fill=True)
    c.setStrokeColor(INK); c.setLineWidth(2.6); c.setFillColor(WHITE)
    c.rect(214, 82, 76, 54, stroke=1, fill=1)
    _poly([(259, 66), (252, 82), (252, 98)], col=RED, w=4)                        # テープ
    _poly([(224, 112), (254, 112)], col=BLUE); _poly([(224, 122), (244, 122)], col=BLUE)
    _poly([(262, 30), (302, 12), (290, 48), (281, 35)], close=True, fill=True)    # 紙ひこうき
    _poly([(281, 35), (302, 12)])
    c.restoreState()


def check(x, ycenter, size=15*PX):
    k = size / 24.0
    c.saveState()
    c.translate(x, ycenter + size / 2); c.scale(k, -k)
    c.setLineCap(1); c.setLineJoin(1)
    _poly([(4, 13), (9, 18), (20, 6)], col=RED, w=3.6)
    c.restoreState()


def logo(x, ytop, size):
    """ロゴ（紺の角丸・白い箱・赤いチェック）。X のアイコン・固定ポストの画像と同じ形。"""
    s = size / 160.0
    c.saveState()
    c.translate(x, ytop); c.scale(s, -s)
    c.setFillColor(LOGO_NAVY); c.roundRect(0, 0, 160, 160, 30, stroke=0, fill=1)
    c.setLineCap(1); c.setLineJoin(1)
    _poly([(80, 38), (121, 60), (121, 106), (80, 128), (39, 106), (39, 60)], close=True, col=WHITE, w=11)
    _poly([(39, 60), (80, 82), (121, 60)], col=WHITE, w=11)
    _poly([(80, 82), (80, 128)], col=WHITE, w=11)
    _poly([(60, 55), (74, 67), (101, 44)], col=LOGO_RED, w=11)
    c.restoreState()


def qr(x, y, size, url):
    """QR を線のない四角で描く（印刷でにじまない）。まわりに白い余白 2 マス。"""
    q = qrcode.QRCode(border=0, error_correction=qrcode.constants.ERROR_CORRECT_M)
    q.add_data(url); q.make(fit=True)
    mods = q.get_matrix()
    n, quiet = len(mods), 2
    cell = size / (n + 2 * quiet)
    c.setFillColor(WHITE); c.rect(x, y, size, size, stroke=0, fill=1)
    p = c.beginPath()
    for r, row in enumerate(mods):
        j = 0
        while j < n:
            if row[j]:
                s0 = j
                while j < n and row[j]:
                    j += 1
                p.rect(x + (quiet + s0) * cell, y + size - (quiet + r + 1) * cell, (j - s0) * cell, cell)
            else:
                j += 1
    c.setFillColor(INK); c.drawPath(p, stroke=0, fill=1)


# ================================================== 表（片面）
def front():
    c.setFillColor(WHITE); c.rect(0, 0, W, H, stroke=0, fill=1)
    stripe(H - STRIPE); stripe(0)
    top, bottom = H - STRIPE - 20*PX, STRIPE + 14*PX
    b1 = 2 * 0.98 * 36 + 6*PX + 1.2 * 15.75         # 見出し
    b2 = 134*PX + 5*PX + 1.448 * 9                   # 絵と、その下のひとこと
    b3 = 0.75 + 7*PX + 1.448 * 9 + 7*PX + 0.75       # Included の行
    b4 = 108*PX                                      # QR の枠
    b5 = 1.25 * 11.25 + 1.3 * 9                      # 名前と言語
    gap = (top - bottom - (b1 + b2 + b3 + b4 + b5)) / 4

    # 1. 見出し
    y = top
    text(M, y - bo(36, 0.98), S['hook1'], 'NK', 36, INK, cs=-1.5*PX)
    text(M, y - 0.98 * 36 - bo(36, 0.98), S['hook2'], 'NK', 36, INK, cs=-1.5*PX)
    text(M, y - 2 * 0.98 * 36 - 6*PX - bo(15.75, 1.2), S['sub'], 'NK', 15.75, RED)
    y -= b1 + gap

    # 2. 絵（幅 295px を真ん中に）と、その下のひとこと
    iw = 295*PX
    ix = (W - iw) / 2
    illustration(ix, y, iw)
    yb = y - 134*PX - 5*PX - bo(9, 1.448)
    text(ix + 72.5*PX, yb, S['cap1'], 'NB', 9, INK, anchor='c')
    text(ix + iw - 70*PX, yb, S['cap2'], 'NB', 9, INK, anchor='c')
    y -= b2 + gap

    # 3. Included ✓Packing ✓Customs form ✓Tracking（両端そろえ）
    c.setStrokeColor(RULE); c.setLineWidth(0.75)
    c.line(M, y - 0.375, W - M, y - 0.375)
    c.line(M, y - b3 + 0.375, W - M, y - b3 + 0.375)
    yb = y - 0.75 - 7*PX - bo(9, 1.448)
    ym = y - 0.75 - 7*PX - 1.448 * 9 / 2
    items = [S['i1'], S['i2'], S['i3']]
    w0 = pdfmetrics.stringWidth(S['incl'], 'N', 9)
    ws = [15*PX + 4*PX + pdfmetrics.stringWidth(t, 'NB', 9) for t in items]
    g = (W - 2 * M - w0 - sum(ws)) / 3
    x = M
    text(x, yb, S['incl'], 'N', 9, GRAY)
    x += w0 + g
    for t, w in zip(items, ws):
        check(x, ym)
        text(x + 15*PX + 4*PX, yb, t, 'NB', 9, INK)
        x += w + g
    y -= b3 + gap

    # 4. 値段と QR
    c.setFillColor(PANEL)
    c.roundRect(M, y - b4, W - 2 * M, b4, 10*PX, stroke=0, fill=1)
    qs = 84*PX
    qr(W - M - 14*PX - qs, y - 12*PX - qs, qs, URL_LP)
    col_h = 1.448 * 9 + 2*PX + 1.15 * 21.75 + 2*PX + 1.3 * 9
    yt = y - 12*PX - (qs - col_h) / 2
    tx = M + 14*PX
    text(tx, yt - bo(9, 1.448), S['scan'], 'NB', 9, BLUE)
    yt -= 1.448 * 9 + 2*PX
    text(tx, yt - bo(21.75, 1.15), S['from'], 'NK', 21.75, INK, cs=-0.5*PX)
    yt -= 1.15 * 21.75 + 2*PX
    text(tx, yt - bo(9, 1.3), S['fromSub'], 'N', 9, GRAY)
    y -= b4 + gap

    # 5. ロゴ・名前・場所・言語（右下にお店の番号）
    ls = 30*PX
    ym = y - b5 / 2
    logo(M, ym + ls / 2, ls)
    tx = M + ls + 9*PX
    nw = text(tx, y - bo(11.25, 1.25), S['brand'], 'NB', 11.25, INK)
    text(tx + nw + 7*PX, y - bo(11.25, 1.25), S['brandSub'], 'N', 9, GRAY)
    text(tx, y - 1.25 * 11.25 - bo(9, 1.3), S['langs'], 'N', 9, GRAY)
    if PRETTY:
        fs = 8
        tw = pdfmetrics.stringWidth(PRETTY, 'NB', fs)
        bw, bh = tw + 8, 13
        bx = W - M - bw
        c.setStrokeColor(GRAY); c.setLineWidth(0.6)
        c.roundRect(bx, ym - bh / 2, bw, bh, 3, stroke=1, fill=0)
        text(bx + bw / 2, ym - fs * 0.36, PRETTY, 'NB', fs, GRAY, anchor='c')


# ================================================== A6（1ページ）
c = canvas.Canvas(OUT, pagesize=A6)
c.setTitle('Omakase Ship — Akihabara shipping flyer')
c.setAuthor('Omakase Ship')
front()
c.save()
print('saved', OUT, '->', URL_LP)

# ================================================== A4 に4枚（切り取り線つき）
# お店のプリンターで印刷しやすいように。A4（210×297mm）の四隅に余白 6mm・間 8mm をとり、
# A6 を少し縮めて（約90%）2×2 に並べる（ふちなし印刷ができなくても切れない）。
if A.a4:
    from reportlab.lib.pagesizes import A4
    PW, PH = A4
    MG, GT = 6*mm, 8*mm
    k = min((PW - 2*MG - GT) / 2 / W, (PH - 2*MG - GT) / 2 / H)
    cw, ch = W*k, H*k
    x0 = (PW - 2*cw - GT) / 2
    y0 = (PH - 2*ch - GT) / 2
    c = canvas.Canvas(OUT4, pagesize=A4)
    c.setTitle('Omakase Ship — flyer (A4, 4 per page)')
    c.setAuthor('Omakase Ship')
    for ix in range(2):
        for iy in range(2):
            c.saveState()
            c.translate(x0 + ix*(cw + GT), y0 + iy*(ch + GT))
            c.scale(k, k)
            front()
            c.restoreState()
    # 切り取り線（間の真ん中・点線）
    c.setStrokeColor(HexColor('#8A94A6')); c.setLineWidth(0.5); c.setDash(3, 3)
    cx = x0 + cw + GT/2; cy = y0 + ch + GT/2
    c.line(cx, 3*mm, cx, PH - 3*mm)
    c.line(3*mm, cy, PW - 3*mm, cy)
    # 外側の切り取り線（カードの縁の外 GT/2）
    c.rect(x0 - GT/2, y0 - GT/2, 2*cw + 2*GT/2 + GT, 2*ch + 2*GT/2 + GT, stroke=1, fill=0)
    c.setDash()
    c.setFont('N', 6); c.setFillColor(HexColor('#8A94A6'))
    c.drawCentredString(PW/2, 1.8*mm, S['cut'])
    c.save()
    print('saved', OUT4)
