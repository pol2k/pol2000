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
    # Geddes: UC Berkeley working paper (eScholarship qt9r45g86c), a scan
    # with OCR: the first page, the thesis (PDF 7-8), her test (PDF 14-15).
    'geddes': dict(liste=[3, 7, 8, 14, 15], box=(40, 30, 580, 780), r=170, prefix='s13-ged-p', js='seance13_geddes.js',
                   titre='Geddes (1990), version de travail, UC Berkeley'),
    # Converse: the 2006 reprint in Critical Review 18(1-3), 1-74 (PDF page =
    # printed page + 1): the first page, then p. 44, 45, 49, 51.
    'converse': dict(liste=[2, 3, 45, 46, 50, 52], box=(0, 0, 345, 575), r=260, prefix='s13-con-p', js='seance13_converse.js',
                     titre='Converse (1964), réimpression dans Critical Review 18(1-3), 2006'),
    # Pape (2003), APSR 97(3), 343-361 (library PDF; the Cambridge edge
    # watermark is cropped out): p. 343 (abstract), 344 (findings), 348
    # (table 1).
    'pape': dict(liste=[1, 2, 6], box=(40, 20, 572, 790), r=200, prefix='s13-pap-p', js='seance13_pape.js',
                 titre='Pape (2003), American Political Science Review 97(3), p. 343, 344, 348'),
    # Ansolabehere, Rodden and Snyder (2008), APSR 102(2), 215-232 (library
    # PDF): p. 215 (abstract), 216 (Converse), 222 (figure 1).
    'ars': dict(liste=[1, 2, 8], box=(40, 20, 560, 790), r=200, prefix='s13-ars-p', js='seance13_ars.js',
                titre='Ansolabehere, Rodden et Snyder (2008), APSR 102(2), p. 215, 216, 222'),
    # Acemoglu, Johnson, Robinson and Yared (2008), AER 98(3), 808-842:
    # p. 808-811. https://business.columbia.edu/sites/default/files-efs/pubfiles/2677/AER.2008.v98.n3.p808.pdf
    # Lipset (1959), APSR 53(1), 69-105 (library PDF; edge watermark
    # cropped): p. 69, 74 (table I), 75 (the thesis and the method), 76
    # (table II).
    'lipset': dict(liste=[1, 6, 7, 8], box=(36, 26, 440, 622), r=240, prefix='s13-lip-p', js='seance13_lipset.js',
                   titre='Lipset (1959), American Political Science Review 53(1), p. 69, 74-76'),
    'ajry': dict(liste=[1, 2, 3, 4], box=(20, 20, 470, 692), r=220, prefix='s13-ajr-p', js='seance13_ajry.js',
                 titre='Acemoglu, Johnson, Robinson et Yared (2008), AER 98(3), p. 808-811'),
    # Medeiros (2021), CJPS 54(4), 918-938, open access (CC BY), from the
    # UvA repository: https://dare.uva.nl/id/39dc73b7-1195-4217-82fc-f16de575fa4d
    # PDF pages 2-13 = p. 918-929 (the repository cover page is skipped;
    # the doi footer and the edge watermark are cropped).
    'medeiros': dict(liste=list(range(2, 14)), box=(30, 28, 412, 618), r=220, prefix='s13-med-p', js='seance13_medeiros.js',
                     titre='Medeiros (2021), Revue canadienne de science politique 54(4), p. 918-929'),
    'rr': dict(liste=[2, 3, 8, 9], box=(56, 50, 556, 760), r=200, prefix='s13-rr-p', js='seance13_rr.js',
               titre='Reinhart et Rogoff (2010), NBER Working Paper 15639'),
}

quel, PDF = sys.argv[1], sys.argv[2]
D = DOCS[quel]
ICI = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(ICI, '..', 'static', 'img')
JS = os.path.join(ICI, '..', 'src', 'lib', 'data', D['js'])
R = D['r']
x0, y0, x1, y1 = D['box']
LISTE = D.get('liste') or list(range(D['pages'][0], D['pages'][1] + 1))

pages, mots = [], []
with tempfile.TemporaryDirectory() as tmp:
    for n in LISTE:
        subprocess.run(['pdftoppm', '-f', str(n), '-l', str(n), '-r', str(R), '-png', '-singlefile', PDF, os.path.join(tmp, f'pg{n:04d}')], check=True)
    fichiers = [f'pg{n:04d}.png' for n in LISTE]
    for k, n in enumerate(LISTE):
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
