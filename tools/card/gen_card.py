# -*- coding: utf-8 -*-
"""Omakase Ship 名刺サイズのチラシ（91×55mm・片面）と、A4 に10枚並べた印刷用を作る。
A6 片面チラシ（akiba-ship/tools/flyer/gen_flyer.py・案B）と同じ絵・色・ロゴ。"""
import os, sys, subprocess, argparse, re
from reportlab.pdfgen import canvas
from reportlab.lib.units import mm
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
import qrcode

ap = argparse.ArgumentParser()
ap.add_argument('--code', default='')
ap.add_argument('--base', default='https://gamegamesan-dot.github.io/akiba-ship/')
ap.add_argument('--outdir', default='out')
ap.add_argument('--blank', default='', help='番号を手書きにする頭文字（例 PR）。QR は番号なし、カードに「PR-＿＿」')
ap.add_argument('--series', default='', help='連番の頭文字（例 PR）')
ap.add_argument('--count', type=int, default=10)
ap.add_argument('--eco', action='store_true', help='インク節約：帯・塗りを消して線だけに')
ap.add_argument('--marks', action='store_true', help='A4 の余白にトンボ（切る位置の線）を入れる')
A = ap.parse_args()
CODE = A.code.strip().upper()
if CODE and not re.fullmatch(r'[A-Z]{2}\d{2,3}', CODE):
    raise SystemExit('code must look like CF01')
PRETTY = CODE[:2] + '-' + CODE[2:] if CODE else ''
BLANK = A.blank.strip().upper()
URL = A.base + '?lang=en' + (('&s=' + CODE) if CODE else '')   # 端末が日本語でも英語で開く

S = {'hook': 'SUITCASE FULL?', 'sub': 'Ship the rest home.',
     'scan': 'Scan: price & booking', 'from': 'From ¥4,410', 'fromSub': '500 g to the USA · about $28',
     'incl': 'Packing · Customs form · Tracking',
     'brand': 'Omakase Ship', 'brandSub': 'Akihabara, Tokyo',
     'backA1': 'How it works', 'backA2': 'Shop, drop it off, travel light.',
     'a1t': 'Book online', 'a1s': 'Scan the QR on the front', 'a1s2': 'and pick a time',
     'a2t': 'Drop it off', 'a2s': 'Near Akihabara Station', 'a2s2': 'by appointment',
     'a3t': 'We ship it home', 'a3s': 'Packed, customs form done,', 'a3s2': 'tracking number for you',
     'i_pin': 'Suehirocho Sta. 4 min walk', 'i_clock': '9:00–12:00 · 13:00–21:00', 'i_fee': '¥1,950 + postage',
     'b1': 'Japan Post no longer takes', 'b2': 'handwritten customs forms.',
     'bx1': 'The online form is in Japanese only.', 'bx2': 'To the US: import duty must be prepaid.',
     'bok': 'We do it for you, in your name.', 'bbook': 'Book: scan the QR on the other side',
     'c_h1': 'Japan Post no longer takes', 'c_h2': 'handwritten customs forms.', 'c_red': 'We do it for you, in your name.',
     'c1s': 'Scan the QR · pick a time', 'c2s': 'Near Akihabara · by appt.', 'c3s': 'Packed · customs · tracking',
     'c3t': 'We ship it', 'free': '', 'perk': 'Every booking includes: price check for 3 items + Mt. Fuji guide',   # 2026-12-24 値段調べ（3点まで）。FREE・無料・特典は使わない（「含まれる」で統一）。タグの箱は無し
     'addtag': '+¥500', 'addtxt': 'Bought more? Add it to the same box before you fly',   # 追加の持ち込み（rates.js の addOn と同じ額）
     'i_pin2': 'Suehirocho Sta. 4 min', 'i_clock2': '9–12 · 13–21',
     'fnote': '点線＝切り取り線　／　中央の線＝山折り（印刷面が外側）　／　拡大縮小なし（100%）で印刷', 'fold': '山折り · Fold',
     'note': '点線で切り取り · Cut along the dashed lines　／　名刺サイズ 91×55mm × 10面・拡大縮小なし（100%）で印刷'}
WORK = os.path.abspath('work'); os.makedirs(WORK, exist_ok=True)
open(os.path.join(WORK, 'flyer_chars.txt'), 'w', encoding='utf-8').write(''.join(S.values()) + PRETTY + '0123456789 -✓→:–·' + A.blank.upper() + A.series.upper())
FD = os.path.join(WORK, 'fonts')
MK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'flyer', 'mkfont.py')
subprocess.run([sys.executable, MK, WORK], check=True, stdout=subprocess.DEVNULL)
pdfmetrics.registerFont(TTFont('N', os.path.join(FD, 'NotoCJK-reg.ttf')))
pdfmetrics.registerFont(TTFont('NB', os.path.join(FD, 'NotoCJK-bold.ttf')))
pdfmetrics.registerFont(TTFont('NK', os.path.join(FD, 'NotoCJK-black.ttf')))

INK, GRAY, RULE = HexColor('#0E1626'), HexColor('#5A6779'), HexColor('#C4CEDE')
RED, BLUE, PANEL = HexColor('#C8352C'), HexColor('#1D4E9C'), HexColor('#EDF1F8')
WHITE = HexColor('#FFFFFF')
LOGO_NAVY, LOGO_RED = HexColor('#1B2A4A'), HexColor('#E2493E')
W, H = 91*mm, 55*mm
STRIPE = 2.4*mm
c = None


def text(x, y, s, font, size, col, cs=0.0, anchor='l'):
    w = pdfmetrics.stringWidth(s, font, size) + cs * len(s)
    if anchor == 'c': x -= w / 2
    elif anchor == 'r': x -= w
    t = c.beginText(); t.setTextOrigin(x, y); t.setFont(font, size); t.setFillColor(col); t.setCharSpace(cs)
    t.textOut(s); c.drawText(t)
    return w


def stripe(y0):
    if A.eco: return
    h, r2 = STRIPE, 2 ** 0.5
    u = h / 14.0 * 0.75 / 0.75 * (14*0.75) / (14*0.75)   # 帯の高さに合わせて模様を縮める
    PX = h / 14.0
    per = 42*PX*r2
    c.saveState()
    p = c.beginPath(); p.rect(0, y0, W, h); c.clipPath(p, stroke=0, fill=0)
    c.setFillColor(WHITE); c.rect(0, y0, W, h, stroke=0, fill=1)
    base = -2 * per
    while base - h <= W:
        for a, b, col in ((0, 14, RED), (21, 35, BLUE)):
            xa, xb = base + a*PX*r2, base + b*PX*r2
            q = c.beginPath(); q.moveTo(xa, y0 + h); q.lineTo(xb, y0 + h); q.lineTo(xb - h, y0); q.lineTo(xa - h, y0); q.close()
            c.setFillColor(col); c.drawPath(q, stroke=0, fill=1)
        base += per
    c.restoreState()


def _poly(pts, close=False, fill=False, col=INK, w=2.6):
    c.setStrokeColor(col); c.setLineWidth(w); c.setFillColor(WHITE)
    p = c.beginPath(); p.moveTo(*pts[0])
    for q in pts[1:]: p.lineTo(*q)
    if close: p.close()
    c.drawPath(p, stroke=1, fill=1 if fill else 0)


def _rot(ang, cx, cy):
    c.translate(cx, cy); c.rotate(ang); c.translate(-cx, -cy)


def illustration(x0, ytop, wpt, lw=3.4):
    """A6 チラシと同じ絵（線は小さく刷ってもつぶれないよう少し太く）。"""
    k = wpt / 317.0
    c.saveState(); c.translate(x0, ytop); c.scale(k, -k); c.translate(0, -3)
    c.setLineCap(1); c.setLineJoin(1)
    _poly([(52, 62), (43, 18)], w=8)
    for (x, y, w, h), rot in (((24, 34, 40, 34), (-9, 44, 51)), ((62, 16, 50, 50), (6, 87, 41))):
        c.saveState(); _rot(*rot)
        c.setStrokeColor(INK); c.setLineWidth(lw); c.setFillColor(WHITE)
        c.roundRect(x, y, w, h, 2, stroke=1, fill=1)
        if rot[0] == 6: _poly([(70, 33), (112, 37)], w=lw)
        c.restoreState()
    c.saveState(); _rot(15, 121, 54)
    c.setStrokeColor(INK); c.setLineWidth(lw); c.setFillColor(WHITE); c.roundRect(104, 40, 34, 28, 2, stroke=1, fill=1)
    c.restoreState()
    c.setStrokeColor(INK); c.setLineWidth(lw); c.setFillColor(WHITE); c.roundRect(14, 66, 128, 70, 10, stroke=1, fill=1)
    _poly([(46, 66), (46, 136)], w=lw); _poly([(110, 66), (110, 136)], w=lw)
    _poly([(68, 80), (88, 80)], w=6)
    c.setStrokeColor(INK); c.setLineWidth(lw); c.setFillColor(WHITE)
    c.circle(40, 142, 5, stroke=1, fill=1); c.circle(116, 142, 5, stroke=1, fill=1)
    c.setStrokeColor(RED); c.setLineWidth(4); c.setDash([2, 9], 0)
    p = c.beginPath(); p.moveTo(156, 58); p.curveTo(178, 28, 204, 26, 228, 48); c.drawPath(p, stroke=1, fill=0); c.setDash([], 0)
    _poly([(218, 38), (229, 48), (214, 51)], col=RED, w=4)
    _poly([(214, 82), (228, 66), (304, 66), (290, 82)], close=True, fill=True, w=lw)
    _poly([(290, 82), (304, 66), (304, 120), (290, 136)], close=True, fill=True, w=lw)
    c.setStrokeColor(INK); c.setLineWidth(lw); c.setFillColor(WHITE); c.rect(214, 82, 76, 54, stroke=1, fill=1)
    _poly([(259, 66), (252, 82), (252, 98)], col=RED, w=5)
    _poly([(224, 112), (254, 112)], col=BLUE, w=lw); _poly([(224, 122), (244, 122)], col=BLUE, w=lw)
    _poly([(262, 30), (302, 12), (290, 48), (281, 35)], close=True, fill=True, w=lw); _poly([(281, 35), (302, 12)], w=lw)
    c.restoreState()


def check(x, ycenter, size, w=3.6):
    k = size / 24.0
    c.saveState(); c.translate(x, ycenter + size / 2); c.scale(k, -k); c.setLineCap(1); c.setLineJoin(1)
    _poly([(4, 13), (9, 18), (20, 6)], col=RED, w=w); c.restoreState()


def logo(x, ytop, size):
    s = size / 160.0
    c.saveState(); c.translate(x, ytop); c.scale(s, -s)
    if A.eco:
        c.setStrokeColor(LOGO_NAVY); c.setLineWidth(9); c.roundRect(4, 4, 152, 152, 28, stroke=1, fill=0)
        bc = LOGO_NAVY
    else:
        c.setFillColor(LOGO_NAVY); c.roundRect(0, 0, 160, 160, 30, stroke=0, fill=1)
        bc = WHITE
    c.setLineCap(1); c.setLineJoin(1)
    _poly([(80, 38), (121, 60), (121, 106), (80, 128), (39, 106), (39, 60)], close=True, col=bc, w=11)
    _poly([(39, 60), (80, 82), (121, 60)], col=bc, w=11); _poly([(80, 82), (80, 128)], col=bc, w=11)
    _poly([(60, 55), (74, 67), (101, 44)], col=LOGO_RED, w=11)
    c.restoreState()


def qr(x, y, size, url):
    q = qrcode.QRCode(border=0, error_correction=qrcode.constants.ERROR_CORRECT_M); q.add_data(url); q.make(fit=True)
    mods = q.get_matrix(); n, quiet = len(mods), 2; cell = size / (n + 2 * quiet)
    c.setFillColor(WHITE); c.rect(x, y, size, size, stroke=0, fill=1)
    p = c.beginPath()
    for r, row in enumerate(mods):
        j = 0
        while j < n:
            if row[j]:
                s0 = j
                while j < n and row[j]: j += 1
                p.rect(x + (quiet + s0) * cell, y + size - (quiet + r + 1) * cell, (j - s0) * cell, cell)
            else: j += 1
    c.setFillColor(INK); c.drawPath(p, stroke=0, fill=1)


def card():
    c.setFillColor(WHITE); c.rect(0, 0, W, H, stroke=0, fill=1)
    stripe(H - STRIPE); stripe(0)
    M = 4.5*mm
    # 右：値段と QR のパネル
    PW = 30*mm
    px0 = W - M - PW
    ptop, pbot = H - STRIPE - 3.2*mm, STRIPE + 3.2*mm
    if A.eco:
        c.setStrokeColor(RULE); c.setLineWidth(0.5); c.roundRect(px0, pbot, PW, ptop - pbot, 2*mm, stroke=1, fill=0)
    else:
        c.setFillColor(PANEL); c.roundRect(px0, pbot, PW, ptop - pbot, 2*mm, stroke=0, fill=1)
    qs = 20.5*mm
    fs = 11.5
    while pdfmetrics.stringWidth(S['from'], 'NK', fs) > PW - 2.4*mm: fs -= 0.25
    blk = qs + 2.3*mm + 5.4*mm + 2.7*mm + 1.2*mm
    t0 = ptop - ((ptop - pbot) - blk) / 2 + (1.8*mm if BLANK else 0)
    qr(px0 + (PW - qs) / 2, t0 - qs, qs, URL)
    cx = px0 + PW / 2
    y = t0 - qs - 2.3*mm
    text(cx, y, S['scan'], 'NB', 5.6, BLUE, anchor='c')
    y -= 5.4*mm
    text(cx, y, S['from'], 'NK', fs, INK, anchor='c')
    y -= 2.7*mm
    text(cx, y, S['fromSub'], 'N', 5.2, GRAY, anchor='c')
    # 左：見出し・絵・含まれるもの・ロゴ
    LW = px0 - M - 3*mm
    top = H - STRIPE - 3.0*mm
    fs = 20
    while pdfmetrics.stringWidth(S['hook'], 'NK', fs) - 0.4*len(S['hook']) > LW: fs -= 0.25
    yb = top - fs * 0.88
    text(M, yb, S['hook'], 'NK', fs, INK, cs=-0.4)
    yb -= 4.1*mm
    text(M, yb, S['sub'], 'NK', 9.2, RED)
    # ロゴと名前（左下）の上に「含まれるもの」、その上の空きに絵を入れる
    ls = 5.2*mm
    by = STRIPE + 3.2*mm
    yi = by + ls + 2.8*mm
    items = ['Packing', 'Customs form', 'Tracking']
    fsz = 5.6; ck = 2.1*mm
    ws = [ck + 0.6*mm + pdfmetrics.stringWidth(t, 'NB', fsz) for t in items]
    g = (LW - sum(ws)) / 2
    x = M
    for t, w in zip(items, ws):
        check(x, yi + fsz * 0.36, ck)
        text(x + ck + 0.6*mm, yi, t, 'NB', fsz, INK)
        x += w + g
    itop = yb - 2.4*mm
    ibot = yi + fsz + 2.0*mm
    ih = itop - ibot
    iw = min(LW - 1*mm, ih * 317 / 152.0)
    illustration(M + (LW - iw) / 2, itop - (ih - iw * 152 / 317.0) / 2, iw)
    # ロゴと名前（左下）
    logo(M, by + ls, ls)
    nw = text(M + ls + 1.6*mm, by + ls / 2 - 7.2 * 0.36 + 0.9, S['brand'], 'NB', 7.2, INK)
    text(M + ls + 1.6*mm + nw + 1.4*mm, by + ls / 2 - 7.2 * 0.36 + 0.9, S['brandSub'], 'N', 5.4, GRAY)
    if PRETTY:
        text(px0 + PW / 2, pbot + 1.8*mm, PRETTY, 'NB', 5.6, GRAY, anchor='c')
    if BLANK:
        lab = BLANK + '-'
        lw = pdfmetrics.stringWidth(lab, 'NB', 7)
        ul = 13*mm
        x0 = px0 + (PW - lw - 0.8*mm - ul) / 2
        yb = pbot + 2.0*mm
        text(x0, yb, lab, 'NB', 7, GRAY)
        c.setStrokeColor(GRAY); c.setLineWidth(0.5); c.line(x0 + lw + 0.8*mm, yb - 0.6*mm, x0 + lw + 0.8*mm + ul, yb - 0.6*mm)



# ================================================== 裏面
def _ic(x, ytop, size):
    """アイコン用の座標（100×100・下向き）。"""
    k = size / 100.0
    c.saveState(); c.translate(x, ytop); c.scale(k, -k); c.setLineCap(1); c.setLineJoin(1)


def icon_phone(x, ytop, size):
    _ic(x, ytop, size)
    c.setStrokeColor(INK); c.setLineWidth(6); c.setFillColor(WHITE)
    c.roundRect(27, 4, 46, 92, 9, stroke=1, fill=1)
    _poly([(44, 85), (56, 85)], w=6)
    c.setFillColor(WHITE if A.eco else PANEL); c.setStrokeColor(INK); c.setLineWidth(4); c.rect(36, 22, 28, 26, stroke=1, fill=1)
    _poly([(36, 30), (64, 30)], w=4)
    _poly([(42, 16), (42, 25)], w=4); _poly([(58, 16), (58, 25)], w=4)
    _poly([(36, 62), (46, 71), (64, 54)], col=RED, w=7)
    c.restoreState()


def icon_bag(x, ytop, size):
    _ic(x, ytop, size)
    c.setStrokeColor(INK); c.setLineWidth(6); c.setFillColor(WHITE)
    p = c.beginPath(); p.moveTo(14, 42); p.lineTo(62, 42); p.lineTo(66, 94); p.lineTo(10, 94); p.close(); c.drawPath(p, stroke=1, fill=1)
    p = c.beginPath(); p.moveTo(26, 50); p.curveTo(26, 22, 50, 22, 50, 50); c.drawPath(p, stroke=1, fill=0)
    p = c.beginPath(); p.moveTo(52, 30); p.lineTo(86, 30); p.lineTo(90, 94); p.lineTo(48, 94); p.close(); c.drawPath(p, stroke=1, fill=1)
    p = c.beginPath(); p.moveTo(60, 38); p.curveTo(60, 10, 78, 10, 78, 38); c.drawPath(p, stroke=1, fill=0)
    _poly([(58, 62), (80, 62)], col=RED, w=6)
    c.restoreState()


def icon_box(x, ytop, size):
    _ic(x, ytop, size)
    _poly([(8, 50), (20, 36), (70, 36), (58, 50)], close=True, fill=True, w=6)
    _poly([(58, 50), (70, 36), (70, 80), (58, 94)], close=True, fill=True, w=6)
    c.setStrokeColor(INK); c.setLineWidth(6); c.setFillColor(WHITE); c.rect(8, 50, 50, 44, stroke=1, fill=1)
    _poly([(39, 36), (33, 50), (33, 64)], col=RED, w=6)
    _poly([(16, 78), (38, 78)], col=BLUE, w=5)
    _poly([(66, 18), (96, 4), (88, 32), (80, 22)], close=True, fill=True, w=5); _poly([(80, 22), (96, 4)], w=5)
    c.restoreState()


def icon_pin(x, ytop, size):
    _ic(x, ytop, size)
    c.setStrokeColor(RED); c.setLineWidth(10); c.setFillColor(WHITE)
    p = c.beginPath(); p.moveTo(50, 96); p.curveTo(14, 56, 14, 40, 14, 38); p.curveTo(14, 14, 32, 4, 50, 4)
    p.curveTo(68, 4, 86, 14, 86, 38); p.curveTo(86, 40, 86, 56, 50, 96); p.close(); c.drawPath(p, stroke=1, fill=1)
    c.circle(50, 38, 12, stroke=1, fill=0)
    c.restoreState()


def icon_clock(x, ytop, size):
    _ic(x, ytop, size)
    c.setStrokeColor(BLUE); c.setLineWidth(10); c.setFillColor(WHITE); c.circle(50, 50, 42, stroke=1, fill=1)
    _poly([(50, 24), (50, 52), (68, 62)], col=BLUE, w=10)
    c.restoreState()


def icon_form(x, ytop, size):
    """手書きの税関書類に×（使えない）。"""
    _ic(x, ytop, size)
    c.setStrokeColor(INK); c.setLineWidth(5); c.setFillColor(WHITE); c.roundRect(10, 4, 62, 82, 4, stroke=1, fill=1)
    _poly([(20, 18), (50, 18)], w=5)
    for yy in (32, 44, 56):
        p = c.beginPath(); p.moveTo(20, yy); p.curveTo(28, yy - 5, 34, yy + 5, 42, yy); p.curveTo(48, yy - 4, 56, yy + 4, 62, yy)
        c.setStrokeColor(GRAY); c.setLineWidth(3.5); c.drawPath(p, stroke=1, fill=0)
    _poly([(20, 70), (40, 70)], w=5)
    c.setStrokeColor(RED); c.setLineWidth(8); c.setFillColor(WHITE); c.circle(70, 74, 22, stroke=1, fill=1)
    _poly([(55, 89), (85, 59)], col=RED, w=8)
    c.restoreState()


def mark_x(x, yc, size):
    _ic(x, yc + size / 2, size)
    c.setStrokeColor(RED); c.setLineWidth(12); c.setFillColor(WHITE)
    _poly([(22, 22), (78, 78)], col=RED, w=14); _poly([(78, 22), (22, 78)], col=RED, w=14)
    c.restoreState()


def brand_small(x, y, size=4.2*mm, fs=6.2, right=False):
    w = size + 1.2*mm + pdfmetrics.stringWidth(S['brand'], 'NB', fs)
    if right: x -= w
    logo(x, y + size, size)
    text(x + size + 1.2*mm, y + size / 2 - fs * 0.36 + 0.6, S['brand'], 'NB', fs, INK)
    return w


def backA():
    """裏A：流れを3つの絵で。"""
    c.setFillColor(WHITE); c.rect(0, 0, W, H, stroke=0, fill=1)
    M = 5*mm
    top = H - 4.6*mm
    text(M, top - 9.5, S['backA1'], 'NK', 12, INK)
    text(M, top - 9.5 - 4.2*mm, S['backA2'], 'NB', 6.6, RED)
    brand_small(W - M, top - 4.6*mm, right=True)
    # 3つの手順
    cw = (W - 2 * M) / 3
    isz = 12.6*mm
    itop = top - 9.5 - 4.2*mm - 4.6*mm
    steps = [(icon_phone, S['a1t'], S['a1s'], S['a1s2']),
             (icon_bag, S['a2t'], S['a2s'], S['a2s2']),
             (icon_box, S['a3t'], S['a3s'], S['a3s2'])]
    for i, (ic, t, s1, s2) in enumerate(steps):
        cx = M + cw * i + cw / 2
        c.setFillColor(PANEL); c.circle(cx, itop - isz / 2, isz / 2 + 1.3*mm, stroke=0, fill=1)
        ic(cx - isz / 2, itop, isz)
        # 番号
        c.setFillColor(LOGO_NAVY); c.circle(cx - isz / 2 - 0.2*mm, itop - 0.6*mm, 1.9*mm, stroke=0, fill=1)
        text(cx - isz / 2 - 0.2*mm, itop - 0.6*mm - 6 * 0.36, str(i + 1), 'NK', 6, WHITE, anchor='c')
        ty = itop - isz - 2.8*mm - 6.6
        text(cx, ty, t, 'NK', 7.4, INK, anchor='c')
        text(cx, ty - 3.0*mm, s1, 'N', 5.3, GRAY, anchor='c')
        text(cx, ty - 3.0*mm - 2.3*mm, s2, 'N', 5.3, GRAY, anchor='c')
        if i < 2:
            ax = M + cw * (i + 1); ay = itop - isz / 2
            c.setStrokeColor(RED); c.setLineWidth(0.9); c.setLineCap(1); c.setLineJoin(1)
            p = c.beginPath(); p.moveTo(ax - 0.8*mm, ay + 1.3*mm); p.lineTo(ax + 0.6*mm, ay); p.lineTo(ax - 0.8*mm, ay - 1.3*mm)
            c.drawPath(p, stroke=1, fill=0)
    # 下の帯：場所・時間・料金
    by = 4.4*mm
    c.setStrokeColor(RULE); c.setLineWidth(0.5); c.line(M, by + 4.6*mm, W - M, by + 4.6*mm)
    fs = 5.5; isz2 = 2.6*mm
    parts = [(icon_pin, S['i_pin']), (icon_clock, S['i_clock']), (None, S['i_fee'])]
    ws = [(isz2 + 0.8*mm if f else 0) + pdfmetrics.stringWidth(t, 'NB', fs) for f, t in parts]
    g = (W - 2 * M - sum(ws)) / 2
    x = M; yb = by + 1.2*mm
    for (f, t), w in zip(parts, ws):
        if f:
            f(x, yb + fs * 0.36 + isz2 / 2, isz2); x2 = x + isz2 + 0.8*mm
        else:
            x2 = x
        text(x2, yb, t, 'NB', fs, INK)
        x += w + g


def backB():
    """裏B：自分で送れない理由。"""
    c.setFillColor(WHITE); c.rect(0, 0, W, H, stroke=0, fill=1)
    M = 5*mm
    top = H - 4.6*mm
    isz = 15*mm
    icon_form(M, top - 0.6*mm, isz)
    tx = M + isz + 3*mm
    fs = 10.5
    while max(pdfmetrics.stringWidth(S['b1'], 'NK', fs), pdfmetrics.stringWidth(S['b2'], 'NK', fs)) > W - M - tx: fs -= 0.25
    hh = fs * 1.22 + fs * 0.95
    y0 = top - (isz - hh) / 2 - fs * 0.95 + 0.4*mm
    text(tx, y0, S['b1'], 'NK', fs, INK)
    text(tx, y0 - fs * 1.22, S['b2'], 'NK', fs, RED)
    # 3行
    y = top - isz - 5.4*mm
    rows = [(False, S['bx1']), (False, S['bx2']), (True, S['bok'])]
    rs = 6.6; ck = 2.6*mm
    for ok, t in rows:
        if ok:
            check(M, y + rs * 0.36, ck * 1.15, w=4.5)
            text(M + ck + 1.6*mm, y, t, 'NK', rs + 0.6, INK)
        else:
            mark_x(M + 0.2*mm, y + rs * 0.36, ck * 0.8)
            text(M + ck + 1.6*mm, y, t, 'NB', rs, GRAY)
        y -= 5.0*mm
    # 下：ロゴと予約の案内
    by = 4.4*mm
    c.setStrokeColor(RULE); c.setLineWidth(0.5); c.line(M, by + 5.4*mm, W - M, by + 5.4*mm)
    brand_small(M, by, size=4.0*mm, fs=6.2)
    t = S['bbook'] + '  →'
    text(W - M, by + 2.0*mm - 5.6 * 0.36 + 0.6, t, 'NB', 5.6, BLUE, anchor='r')


def backC():
    """裏・まとめ版：自分で送れない理由＋流れ3つ＋富士山ガイド無料。"""
    c.setFillColor(WHITE); c.rect(0, 0, W, H, stroke=0, fill=1)
    M = 4.8*mm
    top = H - 4.2*mm
    # 1. 自分で送れない理由（見出し）
    isz = 9.6*mm
    icon_form(M, top, isz)
    tx = M + isz + 2.2*mm
    fs = 8.6
    text(tx, top - fs * 0.92, S['c_h1'], 'NK', fs, INK)
    text(tx, top - fs * 0.92 - fs * 1.18, S['c_h2'], 'NK', fs, INK)
    text(tx, top - fs * 0.92 - fs * 1.18 - 3.3*mm, S['c_red'], 'NB', 6.3, RED)
    brand_small(W - M, top - 3.6*mm, size=3.6*mm, fs=5.6, right=True)
    # 2. 流れ（3つ）
    cw = (W - 2 * M) / 3
    sz = 10.0*mm
    hb = top - fs * 0.92 - fs * 1.18 - 3.3*mm - 1.8
    BAND_H = 4.6*mm; BAND_GAP = 0.9*mm            # 下の帯（追加の持ち込み・特典）は2本
    band_top = 3.9*mm + 3.4*mm + 2 * BAND_H + BAND_GAP
    blk = 0.9*mm + sz + 1.9*mm + 5.4 + 2.5*mm + 1.8
    itop = hb - ((hb - band_top) - blk) / 2 - 0.9*mm
    steps = [(icon_phone, S['a1t'], S['c1s']), (icon_bag, S['a2t'], S['c2s']), (icon_box, S['c3t'], S['c3s'])]
    for i, (ic, t, sub) in enumerate(steps):
        cx = M + cw * i + cw / 2
        if not A.eco: c.setFillColor(PANEL); c.circle(cx, itop - sz / 2, sz / 2 + 0.9*mm, stroke=0, fill=1)
        ic(cx - sz / 2, itop, sz)
        if A.eco:
            c.setStrokeColor(LOGO_NAVY); c.setLineWidth(0.5); c.setFillColor(WHITE); c.circle(cx - sz / 2 - 0.3*mm, itop - 0.3*mm, 1.45*mm, stroke=1, fill=1)
            text(cx - sz / 2 - 0.3*mm, itop - 0.3*mm - 4.8 * 0.36, str(i + 1), 'NK', 4.8, LOGO_NAVY, anchor='c')
        else:
            c.setFillColor(LOGO_NAVY); c.circle(cx - sz / 2 - 0.3*mm, itop - 0.3*mm, 1.45*mm, stroke=0, fill=1)
            text(cx - sz / 2 - 0.3*mm, itop - 0.3*mm - 4.8 * 0.36, str(i + 1), 'NK', 4.8, WHITE, anchor='c')
        ty = itop - sz - 1.9*mm - 5.4
        text(cx, ty, t, 'NK', 6.4, INK, anchor='c')
        text(cx, ty - 2.5*mm, sub, 'N', 4.9, GRAY, anchor='c')
        if i < 2:
            ax = M + cw * (i + 1); ay = itop - sz / 2
            c.setStrokeColor(RED); c.setLineWidth(0.8); c.setLineCap(1); c.setLineJoin(1)
            p = c.beginPath(); p.moveTo(ax - 0.7*mm, ay + 1.1*mm); p.lineTo(ax + 0.5*mm, ay); p.lineTo(ax - 0.7*mm, ay - 1.1*mm)
            c.drawPath(p, stroke=1, fill=0)
    # 3. 追加の持ち込み（+¥500）と、予約に含まれるもの（値段調べ3点・富士山ガイド）。帯を2本、下から 含まれるもの・追加の持ち込み の順に重ねる
    bh = BAND_H
    by = 3.9*mm + 3.4*mm
    tw = max(pdfmetrics.stringWidth(S[k], 'NK', 6.2) for k in ('free', 'addtag') if S[k]) + 2.6*mm
    bands = [(by, S['free'], S['perk'], RED, HexColor('#FFF4CC')),
             (by + bh + BAND_GAP, S['addtag'], S['addtxt'], LOGO_NAVY, PANEL)]
    for y0, tag, txt, col, fillc in bands:
        if not tag:
            # タグの箱が無い帯（2026-12-24 値段調べ＋富士山ガイド）：枠だけ描いて、文を左から
            if A.eco:
                c.setStrokeColor(col); c.setLineWidth(0.5); c.roundRect(M, y0, W - 2 * M, bh, 1.4*mm, stroke=1, fill=0)
            else:
                c.setFillColor(fillc); c.roundRect(M, y0, W - 2 * M, bh, 1.4*mm, stroke=0, fill=1)
            assert pdfmetrics.stringWidth(txt, 'NB', 6.3) <= W - 2 * M - 3.2*mm, '帯の文が長すぎる: ' + txt
            text(M + 1.6*mm, y0 + bh / 2 - 6.3 * 0.36, txt, 'NB', 6.3, INK)
            continue
        if A.eco:
            c.setStrokeColor(col); c.setLineWidth(0.5); c.roundRect(M, y0, W - 2 * M, bh, 1.4*mm, stroke=1, fill=0)
            c.setLineWidth(0.6); c.roundRect(M + 1.0*mm, y0 + 0.8*mm, tw, bh - 1.6*mm, 0.9*mm, stroke=1, fill=0)
            text(M + 1.0*mm + tw / 2, y0 + bh / 2 - 6.2 * 0.36, tag, 'NK', 6.2, col, anchor='c')
        else:
            c.setFillColor(fillc); c.roundRect(M, y0, W - 2 * M, bh, 1.4*mm, stroke=0, fill=1)
            c.setFillColor(col); c.roundRect(M + 1.0*mm, y0 + 0.8*mm, tw, bh - 1.6*mm, 0.9*mm, stroke=0, fill=1)
            text(M + 1.0*mm + tw / 2, y0 + bh / 2 - 6.2 * 0.36, tag, 'NK', 6.2, WHITE, anchor='c')
        assert pdfmetrics.stringWidth(txt, 'NB', 6.3) <= W - 2 * M - tw - 3.6*mm, '帯の文が長すぎる: ' + txt
        text(M + 1.0*mm + tw + 1.6*mm, y0 + bh / 2 - 6.3 * 0.36, txt, 'NB', 6.3, INK)
    # 4. 場所・時間・料金
    fs = 5.1; isz2 = 2.4*mm; yb = 3.9*mm
    parts = [(icon_pin, S['i_pin2']), (icon_clock, S['i_clock2']), (None, S['i_fee'])]
    ws = [(isz2 + 0.7*mm if f else 0) + pdfmetrics.stringWidth(t, 'NB', fs) for f, t in parts]
    g = (W - 2 * M - sum(ws)) / 2
    x = M
    for (f, t), w in zip(parts, ws):
        x2 = x
        if f:
            f(x, yb + fs * 0.36 + isz2 / 2, isz2); x2 = x + isz2 + 0.7*mm
        text(x2, yb, t, 'NB', fs, INK)
        x += w + g

os.makedirs(A.outdir, exist_ok=True)
name = ('card-%s' % CODE if CODE else 'card') + (('-' + BLANK + 'blank') if BLANK else '') + ('-eco' if A.eco else '')
c = canvas.Canvas(os.path.join(A.outdir, name + '.pdf'), pagesize=(W, H))
c.setTitle('Omakase Ship — business-card flyer'); card(); c.save()
for tag, fn in (('A', backA), ('B', backB), ('C', backC)):
    c = canvas.Canvas(os.path.join(A.outdir, name + '-back%s.pdf' % tag), pagesize=(W, H)); fn(); c.save()

# A4 に 10面（2列×5段・上下 11mm・左右 14mm・すき間なし）
PW4, PH4 = A4
X0, Y0 = 14*mm, 11*mm
c = canvas.Canvas(os.path.join(A.outdir, name + '-a4-10up.pdf'), pagesize=A4)
c.setTitle('Omakase Ship — business-card flyer (A4, 10 per sheet)')
for col in range(2):
    for row in range(5):
        c.saveState(); c.translate(X0 + col*W, Y0 + row*H); card(); c.restoreState()
if A.marks:
    # 切り取り線：カードの縁に沿った点線を、用紙の端近くまで通す
    c.setStrokeColor(HexColor('#8A94A6')); c.setLineWidth(0.4); c.setDash(2.2, 1.8)
    for xx in (X0, X0 + W, X0 + 2*W):
        c.line(xx, 3*mm, xx, PH4 - 3*mm)
    for k in range(6):
        yy = Y0 + k*H
        c.line(3*mm, yy, PW4 - 3*mm, yy)
    c.setDash()
    c.setFont('N', 6); c.setFillColor(HexColor('#8A94A6'))
    c.drawString(X0 + 4*mm, 5.2*mm, S['note'])
c.save()


# 両面用：1ページ目＝表（切り取り線つき）、2ページ目＝裏（線なし）。長い辺でとじる両面印刷。
for tag, fn in (('A', backA), ('B', backB), ('C', backC)):
    c = canvas.Canvas(os.path.join(A.outdir, name + '-a4-10up-duplex-%s.pdf' % tag), pagesize=A4)
    for col in range(2):
        for row in range(5):
            c.saveState(); c.translate(X0 + col*W, Y0 + row*H); card(); c.restoreState()
    c.setStrokeColor(HexColor('#8A94A6')); c.setLineWidth(0.4); c.setDash(2.2, 1.8)
    for xx in (X0, X0 + W, X0 + 2*W): c.line(xx, 3*mm, xx, PH4 - 3*mm)
    for k in range(6): c.line(3*mm, Y0 + k*H, PW4 - 3*mm, Y0 + k*H)
    c.setDash(); c.setFont('N', 6); c.setFillColor(HexColor('#8A94A6')); c.drawString(X0 + 4*mm, 5.2*mm, S['note'])
    c.showPage()
    for col in range(2):
        for row in range(5):
            c.saveState(); c.translate(X0 + col*W, Y0 + row*H); fn(); c.restoreState()
    c.save()


# 折り版：A4 に5セット。左＝表、右＝裏。真ん中（x=105mm）で山折りすると、表と裏がぴったり重なる。
for tag, fn in (('C', backC),):
    c = canvas.Canvas(os.path.join(A.outdir, name + '-a4-fold5-%s.pdf' % tag), pagesize=A4)
    c.setTitle('Omakase Ship — business-card flyer (A4, 5 fold-over sets)')
    FX = PW4 / 2                     # 折り目
    for row in range(5):
        c.saveState(); c.translate(FX - W, Y0 + row*H); card(); c.restoreState()
        c.saveState(); c.translate(FX, Y0 + row*H); fn(); c.restoreState()
    GR = HexColor('#8A94A6')
    # 切り取り線（点線）：段の境目と、外側の左右
    c.setStrokeColor(GR); c.setLineWidth(0.4); c.setDash(2.2, 1.8)
    for k in range(6):
        yy = Y0 + k*H
        c.line(3*mm, yy, PW4 - 3*mm, yy)
    for xx in (FX - W, FX + W):
        c.line(xx, 3*mm, xx, PH4 - 3*mm)
    # 折り目：用紙の上下の余白にだけ、一点鎖線と「山折り」
    c.setDash([4, 1.5, 0.8, 1.5]); c.setLineWidth(0.5)
    c.line(FX, PH4 - 2.5*mm, FX, Y0 + 5*H + 0.8*mm)
    c.line(FX, 6.8*mm, FX, Y0 - 0.8*mm)
    c.setDash()
    c.setFont('N', 6); c.setFillColor(GR)
    c.drawString(FX + 1.4*mm, PH4 - 6.2*mm, S['fold'])
    c.drawString(FX - W + 2*mm, 3.2*mm, S['fnote'])
    c.save()
print('ok', URL)


# 連番：--series PR --count 10 → 1ページに1つの番号（A4・折り5セット）。ページ番号＝番号。

if A.series:
    SER = A.series.strip().upper()
    assert re.fullmatch(r'[A-Z]{2}', SER)
    out = os.path.join(A.outdir, 'series-%s%02d-%s%02d%s.pdf' % (SER, 1, SER, A.count, '-eco' if A.eco else ''))
    c = canvas.Canvas(out, pagesize=A4)
    c.setTitle('Omakase Ship — business-card flyer %s01–%s%02d' % (SER, SER, A.count))
    FX = PW4 / 2; GR = HexColor('#8A94A6')
    for n in range(1, A.count + 1):
        CODE = '%s%02d' % (SER, n); PRETTY = '%s-%02d' % (SER, n)
        URL = A.base + '?lang=en&s=' + CODE
        BLANK = ''
        for row in range(5):
            c.saveState(); c.translate(FX - W, Y0 + row*H); card(); c.restoreState()
            c.saveState(); c.translate(FX, Y0 + row*H); backC(); c.restoreState()
        c.setStrokeColor(GR); c.setLineWidth(0.4); c.setDash(2.2, 1.8)
        for k in range(6):
            c.line(3*mm, Y0 + k*H, PW4 - 3*mm, Y0 + k*H)
        for xx in (FX - W, FX + W):
            c.line(xx, 3*mm, xx, PH4 - 3*mm)
        c.setDash([4, 1.5, 0.8, 1.5]); c.setLineWidth(0.5)
        c.line(FX, PH4 - 2.5*mm, FX, Y0 + 5*H + 0.8*mm)
        c.line(FX, 6.8*mm, FX, Y0 - 0.8*mm)
        c.setDash()
        c.setFont('N', 6); c.setFillColor(GR)
        c.drawString(FX + 1.4*mm, PH4 - 6.2*mm, S['fold'])
        c.drawString(FX - W + 2*mm, 3.2*mm, S['fnote'])
        c.setFont('NB', 8); c.setFillColor(GR)
        c.drawRightString(FX + W, PH4 - 6.4*mm, PRETTY)
        c.showPage()
    c.save()
    print('series', out)
