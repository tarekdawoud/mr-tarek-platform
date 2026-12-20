#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# trigger: يعاد التوليد مع أي تعديل في المحتوى
"""يبني search-index.json من كروت صفحات الصفوف + صفحات المنصة العامة.

بيتشاف تلقائيًا من .github/workflows/search-index.yml مع أي تعديل في المحتوى.
لو عايز تشغّله يدوي:  python3 scripts/build-search-index.py
"""
import io
import json
import os
import re
import glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'search-index.json')

EXTRA = [
    {'t': 'الامتحانات والمراجعات', 'd': 'كل الامتحانات الإلكترونية والمراجعات على المنصة', 'u': '/exams/', 's': 'الامتحانات', 'g': 'كل الصفوف', 'gk': ''},
    {'t': 'الكتب المدرسية', 'd': 'كتب الطالب والتقييمات', 'u': '/books/', 's': 'الكتب', 'g': 'كل الصفوف', 'gk': ''},
    {'t': 'جداول الامتحانات', 'd': 'جداول المديرية الرسمية', 'u': '/timetables/', 's': 'الجداول', 'g': 'كل الصفوف', 'gk': ''},
    {'t': 'ومضة من الوحي', 'd': 'سلسلة فيديوهات', 'u': '/wamda/', 's': 'ومضة من الوحي', 'g': 'كل الصفوف', 'gk': ''},
    {'t': 'التحدي اليومي', 'd': 'تحدي ونقاط وشارات', 'u': '/challenges/', 's': 'التحدي', 'g': 'كل الصفوف', 'gk': ''},
    {'t': 'متابعة أولياء الأمور', 'd': 'حضور ودرجات وامتحانات ابنك بكود الطالب', 'u': '/parents/', 's': 'أولياء الأمور', 'g': 'كل الصفوف', 'gk': ''},
]


def grade_cards():
    out = []
    for p in sorted(glob.glob(os.path.join(ROOT, 'grades', '*', 'index.html'))):
        s = io.open(p, encoding='utf-8').read()
        m = re.search(r'window\.MT_GRADE=(\{.*?\});', s, re.S)
        if not m:
            continue
        try:
            g = json.loads(m.group(1))
        except Exception as e:
            print('skip (parse):', p, e)
            continue
        gname = g.get('name') or ''
        gkey = g.get('key') or os.path.basename(os.path.dirname(p))
        for c in (g.get('cards') or []):
            u = c.get('u') or c.get('h') or ''
            if not u:
                continue
            out.append({
                't': c.get('t') or '',
                'd': c.get('d') or '',
                'u': u,
                's': c.get('s') or '',
                'g': gname,
                'gk': gkey,
            })
    return out


def main():
    seen = set()
    final = []
    for c in grade_cards() + EXTRA:
        k = (c['u'], c['t'])
        if k in seen:
            continue
        seen.add(k)
        final.append(c)
    io.open(OUT, 'w', encoding='utf-8').write(json.dumps(final, ensure_ascii=False, separators=(',', ':')))
    print('search-index.json:', len(final), 'entries')


if __name__ == '__main__':
    main()
