#!/usr/bin/env python3
"""Build the Celliance site from one source file.

_src/site.html holds the whole site (every section, the shared header, footer and styles).
This script writes the pages GitHub Pages serves:

  index.html                       home + news/contact sections
  regenerative-medicine/index.html sections with data-page="regeneration"
  precision-oncology/index.html    sections with data-page="oncology"
  cell-banking/index.html          sections with data-page="cellbank"
  research/index.html              sections with data-page="rnd"
  sitemap.xml

Each page gets its own <title>, description, canonical URL and social tags; links to a section on
another page become real URLs (../precision-oncology/#io-response), so every business topic has an
address search engines can index. Folders starting with "_" are not published by GitHub Pages.

Edit _src/site.html (never the generated pages), then run:  python3 _src/build.py
"""
import html
import json
import os
import re
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://www.celliance.kr/'
BRAND = '셀라이언스(Celliance)'

# output folder ('' = site root) -> the data-page values it shows, and its search snippet
PAGES = [
    {
        'dir': '', 'pages': ['home', 'news'], 'default': None,
        'title': '셀라이언스(Celliance) | 재생의료 · 정밀항암 · 셀뱅킹 바이오 기업',
        'desc': '셀라이언스(Celliance)는 세포와 오가노이드 기술을 바탕으로 재생의료, 정밀항암, 셀뱅킹 사업을 추진하는 바이오 기업입니다.',
        'priority': '1.0',
    },
    {
        'dir': 'regenerative-medicine', 'pages': ['regeneration'], 'default': 'regeneration',
        'title': '재생의료 — 줄기세포 · CIML NK · EV·엑소좀 연구 | 셀라이언스(Celliance)',
        'desc': '셀라이언스(Celliance)의 재생의료 연구: 중간엽줄기세포(MSC) 배양·특성 분석과 품질평가, '
                'CIML NK(기억유사 NK) 세포 연구, MSC-엑소좀 등 EV·엑소좀 분석과 기능평가, 의료기관 협력.',
        'priority': '0.9',
    },
    {
        'dir': 'precision-oncology', 'pages': ['oncology'], 'default': 'oncology',
        'title': '정밀항암 — 종양 오가노이드 약물반응 평가 · Onco-PDO | 셀라이언스(Celliance)',
        'desc': '환자 유래 종양 오가노이드(Onco-PDO)로 항암제 반응을 평가하고, 면역항암 반응평가와 '
                'NK 세포·항체 병용 등 맞춤형 면역치료 연구로 확장하는 셀라이언스(Celliance)의 정밀항암 플랫폼.',
        'priority': '0.9',
    },
    {
        'dir': 'cell-banking', 'pages': ['cellbank'], 'default': 'cellbank',
        'title': '셀뱅킹 — 세포 보관 대상 · 보관·품질관리 | 셀라이언스(Celliance)',
        'desc': '셀라이언스(Celliance)가 준비 중인 셀뱅킹 서비스: 검토 중인 보관 대상(골수·지방·제대혈·제대 조직·치수·모낭 유래 세포), '
                '보관 과정과 품질·이력 관리, 프라이빗 케어, 자주 묻는 질문.',
        'priority': '0.9',
    },
    {
        'dir': 'research', 'pages': ['rnd'], 'default': 'rnd',
        'title': '연구개발 — 핵심 플랫폼 · 오가노이드 연구서비스 · 특허·논문 | 셀라이언스(Celliance)',
        'desc': '세포 배양, 기능평가, EV 분석, 오가노이드 플랫폼을 바탕으로 한 셀라이언스(Celliance)의 연구 파이프라인, '
                '종양·간 오가노이드 연구서비스, 보유·출원 특허와 연구논문.',
        'priority': '0.8',
    },
]


def url_of(page):
    return SITE + (page['dir'] + '/' if page['dir'] else '')


def split_main(src):
    """Return (before_main_inner, [(data_page, chunk)], after_main_inner); comments ride with the next section."""
    m = re.search(r'(<main id="main">)(.*?)(</main>)', src, re.S)
    head, inner, tail = src[:m.end(1)], m.group(2), src[m.start(3):]
    chunks, pos, pending = [], 0, ''
    for sm in re.finditer(r'<section\b[^>]*>', inner):
        if sm.start() < pos:
            continue
        # find the matching </section>, allowing nested sections
        depth, i = 0, sm.start()
        for t in re.finditer(r'<section\b|</section>', inner[sm.start():]):
            depth += 1 if t.group(0) != '</section>' else -1
            if depth == 0:
                i = sm.start() + t.end()
                break
        pending = inner[pos:sm.start()]
        pg = re.search(r'data-page="([^"]+)"', sm.group(0))
        chunks.append((pg.group(1) if pg else None, pending + inner[sm.start():i]))
        pos = i
    return head, chunks, inner[pos:] + tail


def build():
    src = open(os.path.join(ROOT, '_src', 'site.html'), encoding='utf-8').read()
    head, chunks, tail = split_main(src)

    # which output page owns each id, and the first content section of each output page
    owner, first, sections = {}, {}, set()
    for page in PAGES:
        for pg, chunk in chunks:
            if pg in page['pages']:
                for i in re.findall(r'\bid="([^"]+)"', chunk):
                    owner[i] = page['dir']
                tag = re.match(r'\s*(?:<!--.*?-->\s*)*(<section\b[^>]*>)', chunk, re.S).group(1)
                sid = re.search(r'\bid="([^"]+)"', tag)
                if sid:
                    sections.add(sid.group(1))
                if sid and 'data-page-hero' not in tag and page['dir'] not in first:
                    first[page['dir']] = sid.group(1)

    for page in PAGES:
        here = page['dir']
        up = '../' if here else ''
        body = head + ''.join(c for pg, c in chunks if pg in page['pages']) + tail

        def link(m):
            target = m.group(1)
            if target in ('main',):
                return m.group(0)
            if target == 'top':
                # the brand logo and HOME crumbs lead home; back-to-top links stay
                return m.group(0) if not here else 'href="%s"' % (up or './')
            dest = owner.get(target)
            if dest is None or dest == here:
                return m.group(0)
            path = up + (dest + '/' if dest else '')
            if not path:
                path = './'
            return 'href="%s%s"' % (path, '' if first.get(dest) == target and dest else '#' + target)

        # back-to-top links keep #top: protect them before rewriting
        body = body.replace('href="#top" data-to-top', 'href="#__keep_top__" data-to-top')
        body = re.sub(r'href="#([^"]+)"', link, body)
        body = body.replace('href="#__keep_top__"', 'href="#top"')

        # asset paths from a sub-folder
        if here:
            body = re.sub(r'(src|href)="(assets|shared)/', r'\1="../\2/', body)
            body = re.sub(r'url\((["\']?)assets/', r'url(\1../assets/', body)

        # head: title, description, canonical, social tags
        url = url_of(page)
        body = re.sub(r'<title>.*?</title>', '<title>%s</title>' % html.escape(page['title'], quote=False), body, count=1)
        body = re.sub(r'<meta name="description" content="[^"]*">',
                      '<meta name="description" content="%s">' % html.escape(page['desc']), body, count=1)
        extra = [
            '<link rel="canonical" href="%s">' % url,
            '<meta property="og:type" content="website">',
            '<meta property="og:site_name" content="%s">' % BRAND,
            '<meta property="og:locale" content="ko_KR">',
            '<meta property="og:title" content="%s">' % html.escape(page['title']),
            '<meta property="og:description" content="%s">' % html.escape(page['desc']),
            '<meta property="og:url" content="%s">' % url,
            '<meta property="og:image" content="%sassets/celliance-logo.png">' % SITE,
        ]
        if not here:
            org = {
                '@context': 'https://schema.org', '@type': 'Organization',
                'name': '셀라이언스', 'alternateName': ['Celliance', '셀라이언스 바이오', BRAND],
                'description': page['desc'], 'url': SITE, 'logo': SITE + 'assets/celliance-logo.png',
            }
            extra.append('<script type="application/ld+json">%s</script>' % json.dumps(org, ensure_ascii=False))
            # old one-page links (/#oncology, /#io-response ...) move to the new pages
            moved = {i: (d + '/' + ('' if first.get(d) == i else '#' + i)) for i, d in owner.items() if d and i in sections}
            extra.append('<script>(function(){var m=%s,h=decodeURIComponent(location.hash.slice(1));'
                         'if(m[h])location.replace(m[h]);})();</script>' % json.dumps(moved, ensure_ascii=False, sort_keys=True))
        else:
            crumbs = {
                '@context': 'https://schema.org', '@type': 'BreadcrumbList',
                'itemListElement': [
                    {'@type': 'ListItem', 'position': 1, 'name': '셀라이언스', 'item': SITE},
                    {'@type': 'ListItem', 'position': 2, 'name': page['title'].split(' — ')[0], 'item': url},
                ],
            }
            extra.append('<script type="application/ld+json">%s</script>' % json.dumps(crumbs, ensure_ascii=False))
        body = body.replace('</title>\n', '</title>\n' + '\n'.join(extra) + '\n', 1)

        if page['default']:
            body = body.replace('<body>', '<body data-default-page="%s">' % page['default'], 1)

        out_dir = os.path.join(ROOT, here)
        os.makedirs(out_dir, exist_ok=True)
        with open(os.path.join(out_dir, 'index.html'), 'w', encoding='utf-8') as f:
            f.write(body)

    today = date.today().isoformat()
    with open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8') as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')
        for page in PAGES:
            f.write('  <url><loc>%s</loc><lastmod>%s</lastmod><priority>%s</priority></url>\n'
                    % (url_of(page), today, page['priority']))
        f.write('</urlset>\n')
    print('built', ', '.join('/' + p['dir'] for p in PAGES), '+ sitemap.xml')


if __name__ == '__main__':
    build()
