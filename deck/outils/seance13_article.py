#!/usr/bin/env python3
"""Pages of two articles for séance 13 (M8Article, reused with props):

  ggl      Gerber, Green and Larimer (2008), « Social Pressure and Voter
           Turnout », APSR 102(1), p. 33-40 (PDF pages 2-9; page 1 is the
           APSA cover sheet): static/img/s13-ggl-p*.png, src/lib/data/seance13_ggl.js
  lettre   the same article, Appendix A, the « Neighbors » mailing, p. 46
           (PDF page 15): static/img/s13-lettre-p1.png, src/lib/data/seance13_lettre.js
  ab       Arel-Bundock, Briggs, Doucouliagos, Mendoza Aviña and Stanley
           (2022), « Quantitative Political Science Research is Greatly
           Underpowered », I4R Discussion Paper 6, p. 3-11 (PDF pages 3-11):
           static/img/s13-ab-p*.png, src/lib/data/seance13_ab.js

Same output as outils/seance11_article.py: each page cropped to a box, and
every word's box (in % of its cropped page, from `pdftotext -bbox`) so that
src/lib/deck/article.js can highlight a sentence where it is printed.
The PDFs stay out of the repository.

Usage, from deck/:
  python3 -I outils/seance13_article.py ggl /path/to/ggl.pdf
  python3 -I outils/seance13_article.py lettre /path/to/ggl.pdf
  python3 -I outils/seance13_article.py ab /path/to/I4R_DP006.pdf
  (ggl.pdf: https://isps.yale.edu/resource/download/831 ;
   I4R DP 6: https://www.rwi-essen.de/fileadmin/user_upload/RWI/Publikationen/I4R_Discussion_Paper_Series/006_I4R_DP_ArelBundock_Briggs_Dougouliagos_MendozaAvina_Stanley.pdf)
"""
import json, os, re, subprocess, sys, tempfile, html

DOCS = {
    # first, last PDF page; crop box in PDF points (APSR pages are 594 x 792)
    'ggl': dict(pages=(2, 9), box=(40, 14, 554, 780), r=200, prefix='s13-ggl-p', js='seance13_ggl.js',
                titre='Gerber, Green et Larimer (2008), APSR 102(1), p. 33-40'),
    'lettre': dict(pages=(15, 15), box=(40, 14, 554, 780), r=200, prefix='s13-lettre-p', js='seance13_lettre.js',
                   titre='Gerber, Green et Larimer (2008), APSR 102(1), annexe A, p. 46'),
    'ab': dict(pages=(3, 11), box=(60, 16, 552, 776), r=200, prefix='s13-ab-p', js='seance13_ab.js',
               titre='Arel-Bundock et al. (2022), I4R Discussion Paper 6, p. 3-11'),
}

quel, PDF = sys.argv[1], sys.argv[2]
D = DOCS[quel]
ICI = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(ICI, '..', 'static', 'img')
JS = os.path.join(ICI, '..', 'src', 'lib', 'data', D['js'])
R = D['r']
x0, y0, x1, y1 = D['box']
a, b = D['pages']

pages, mots = [], []
with tempfile.TemporaryDirectory() as tmp:
    subprocess.run(['pdftoppm', '-f', str(a), '-l', str(b), '-r', str(R), '-png', PDF, os.path.join(tmp, 'pg')], check=True)
    fichiers = sorted(f for f in os.listdir(tmp) if f.startswith('pg'))
    for k, n in enumerate(range(a, b + 1)):
        s = R / 72
        g = f'{round((x1 - x0) * s)}x{round((y1 - y0) * s)}+{round(x0 * s)}+{round(y0 * s)}'
        out = os.path.join(IMG, f"{D['prefix']}{k + 1}.png")
        subprocess.run(['magick', os.path.join(tmp, fichiers[k]), '-crop', g, '+repage', '-strip', '-colors', '32', out], check=True)
        pages.append({'img': f"{D['prefix']}{k + 1}.png", 'l': round((x1 - x0) * s), 'h': round((y1 - y0) * s)})
        bbox = subprocess.run(['pdftotext', '-f', str(n), '-l', str(n), '-bbox', PDF, '-'], check=True, capture_output=True, text=True).stdout
        w, h = x1 - x0, y1 - y0
        for m in re.finditer(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>', bbox):
            p, q, c, d = map(float, m.groups()[:4])
            if p < x0 or c > x1 or q < y0 or d > y1:
                continue
            mots.append([k, round((p - x0) / w * 100, 2), round((q - y0) / h * 100, 2),
                         round((c - p) / w * 100, 2), round((d - q) / h * 100, 2), html.unescape(m.group(5))])

with open(JS, 'w') as f:
    f.write(f"/* Généré par outils/seance13_article.py ({quel}). {D['titre']} :\n"
            '   les pages (images) et la boîte de chaque mot, en % de sa page découpée.\n'
            '   [page, x, y, largeur, hauteur, mot]. Ne pas modifier à la main. */\n')
    f.write('export const PAGES = ' + json.dumps(pages) + ';\n')
    f.write('export const MOTS = ' + json.dumps(mots, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(len(pages), 'pages,', len(mots), 'mots ->', os.path.relpath(JS))
