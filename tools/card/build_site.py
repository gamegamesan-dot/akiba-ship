# -*- coding: utf-8 -*-
"""提携店ページ用の名刺チラシ（card-*）を assets/print に作る。
使い方（akiba-ship の直下で）： python tools/card/build_site.py HT01 HT02 CF01 ...
番号を省くと HT・CF・FG の 01〜10 を全部作る。番号なしの見本（card-preview.png）も毎回作る。
作るもの：card-<番号>-a4.pdf（A4 に5組・真ん中で山折り）／card-<番号>.pdf（表と裏の2ページ）／card-<番号>-preview.png（表の下に裏・幅800px）"""
import os, sys, subprocess, tempfile
from PIL import Image
from pypdf import PdfWriter, PdfReader
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', '..', 'assets', 'print')
codes = [a.upper() for a in sys.argv[1:]] or [p + '%02d' % n for p in ('HT', 'CF', 'FG') for n in range(1, 11)]
raw = tempfile.mkdtemp()
def gen(code=''):
    cmd = [sys.executable, os.path.join(HERE, 'gen_card.py'), '--eco', '--outdir', raw] + (['--code', code] if code else [])
    subprocess.run(cmd, check=True, cwd=raw, stdout=subprocess.DEVNULL)
def preview(front, back, out):
    for src, tag in ((front, 'f'), (back, 'b')):
        subprocess.run(['pdftoppm', '-png', '-singlefile', '-scale-to-x', '760', '-scale-to-y', '-1', src, os.path.join(raw, 'tmp_' + tag)], check=True)
    f = Image.open(os.path.join(raw, 'tmp_f.png')).convert('RGB'); b = Image.open(os.path.join(raw, 'tmp_b.png')).convert('RGB')
    g = 20; im = Image.new('RGB', (f.width + 2 * g, f.height + b.height + 3 * g), '#E9EDF3')
    im.paste(f, (g, g)); im.paste(b, (g, 2 * g + f.height)); im.save(out)
for c in codes:
    gen(c); base = os.path.join(raw, 'card-%s-eco' % c); pretty = c[:2] + '-' + c[2:]
    w = PdfWriter(); w.append(PdfReader(base + '-a4-fold5-C.pdf')); w.add_metadata({'/Title': 'Omakase Ship business-card flyer %s (A4, 5 fold-over sets)' % pretty}); w.write(os.path.join(OUT, 'card-%s-a4.pdf' % c))
    w = PdfWriter(); w.append(PdfReader(base + '.pdf')); w.append(PdfReader(base + '-backC.pdf')); w.add_metadata({'/Title': 'Omakase Ship business-card flyer %s (front and back)' % pretty}); w.write(os.path.join(OUT, 'card-%s.pdf' % c))
    preview(base + '.pdf', base + '-backC.pdf', os.path.join(OUT, 'card-%s-preview.png' % c))
    print('ok', c)
gen(); preview(os.path.join(raw, 'card-eco.pdf'), os.path.join(raw, 'card-eco-backC.pdf'), os.path.join(OUT, 'card-preview.png'))
print('ok preview')
