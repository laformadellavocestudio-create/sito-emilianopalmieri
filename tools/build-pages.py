#!/usr/bin/env python3
"""Genera una pagina statica per ogni sezione del sito (es. /teatro/kinky/index.html),
con titolo, descrizione e anteprima social propri, più sitemap.xml e 404.html.

Le pagine sono copie di index.html con i metadati cambiati: il contenuto lo disegna app.js
leggendo l'indirizzo. Rieseguire dopo ogni modifica a index.html o alle pagine:
    python3 tools/build-pages.py
I metadati delle pagine sono in tools/pages-meta.json.
"""
import html, json, os, re
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = 'https://www.emilianopalmieri.net'
META = json.loads((ROOT / 'tools' / 'pages-meta.json').read_text(encoding='utf-8'))
TEMPLATE = (ROOT / 'index.html').read_text(encoding='utf-8')
SUFFIX = 'Emiliano Palmieri, compositore, autore e arrangiatore.'


def og_image(page):
    if page['type'] == 'news' and page.get('youtube'):
        return f"https://i.ytimg.com/vi/{page['youtube']}/hqdefault.jpg"
    slug = page['slug'] if page['type'] == 'main' else ('teatro' if page['type'] == 'detail' else 'home')
    local = ROOT / 'og' / f'{slug}.jpg'
    if not local.exists() and page['type'] == 'main' and page['image']:
        from PIL import Image
        src = Image.open(ROOT / page['image'].split('?')[0]).convert('RGB')
        w, h = src.size
        src.crop((0, 0, w, min(h, int(w * 630 / 1200)))).resize((1200, 630), Image.LANCZOS).save(local, quality=86, optimize=True, progressive=True)
    return f"{SITE}/og/{slug if local.exists() else 'home'}.jpg"


def describe(page):
    if page['type'] == 'detail':
        text = f"{page['it']}: {page['role']}. {page['summary']}"
    elif page['type'] == 'news':
        text = f"{page['it']}. {page['summary']}"
    elif page['type'] == 'bio':
        text = 'Biografia di Emiliano Palmieri: una carriera tra parole, musica e scena. Autore, compositore, arrangiatore e adattatore.'
    else:
        text = f"{page['caption']} {SUFFIX}".strip()
    return text if len(text) <= 160 else text[:157].rsplit(' ', 1)[0] + '…'


def set_meta(doc, page):
    title = f"{page['it']} — Emiliano Palmieri"
    desc, url, img = describe(page), SITE + page['path'], og_image(page)
    e = lambda v: html.escape(v, quote=True)
    repl = [
        (r'<title>.*?</title>', f'<title>{e(title)}</title>'),
        (r'(<meta name="description" content=")[^"]*', rf'\g<1>{e(desc)}'),
        (r'(<link rel="canonical" href=")[^"]*', rf'\g<1>{url}'),
        (r'(<meta property="og:title" content=")[^"]*', rf'\g<1>{e(title)}'),
        (r'(<meta property="og:description" content=")[^"]*', rf'\g<1>{e(desc)}'),
        (r'(<meta property="og:url" content=")[^"]*', rf'\g<1>{url}'),
        (r'(<meta property="og:image" content=")[^"]*', rf'\g<1>{img}'),
        (r'(<meta name="twitter:title" content=")[^"]*', rf'\g<1>{e(title)}'),
        (r'(<meta name="twitter:description" content=")[^"]*', rf'\g<1>{e(desc)}'),
        (r'(<meta name="twitter:image" content=")[^"]*', rf'\g<1>{img}'),
    ]
    for pattern, value in repl:
        doc, n = re.subn(pattern, value.replace('\\', '\\\\') if False else value, doc, count=1, flags=re.S)
    return doc


def main():
    (ROOT / 'og').mkdir(exist_ok=True)
    for page in META:
        if page['path'] == '/':
            continue
        target = ROOT / page['path'].strip('/') / 'index.html'
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(set_meta(TEMPLATE, page), encoding='utf-8')
    not_found = TEMPLATE.replace('<meta name="robots" content="index,follow,max-image-preview:large" />', '<meta name="robots" content="noindex" />')
    (ROOT / '404.html').write_text(not_found, encoding='utf-8')
    today = date.today().isoformat()
    urls = '\n'.join(
        f"  <url>\n    <loc>{SITE}{p['path']}</loc>\n    <lastmod>{today}</lastmod>\n    <priority>{'1.0' if p['path'] == '/' else '0.8' if p['type'] == 'main' else '0.6'}</priority>\n  </url>"
        for p in META)
    (ROOT / 'sitemap.xml').write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{urls}\n</urlset>\n', encoding='utf-8')
    print(f'{len(META) - 1} pagine generate, sitemap con {len(META)} indirizzi')


if __name__ == '__main__':
    main()
