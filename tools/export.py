"""Export the design-canvas screens (.dc.html) into this static demo site.

usage: python3 tools/export.py <canvas project dir> <images dir>

Writes screens/<board>.dc.html for every phone-sized board: dc-lite.js instead of the canvas
runtime, local images instead of /_blob/ links, and targets for the older screens' menu and
back links, which the canvas draws without targets. The canvas itself is not changed.
"""
import html
import json
import pathlib
import re
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'screens'

BLOBS = {
    '92611b79574cb19ac9e059f1f1c11b0e': 'ap-group.jpg',
    '7c463378e0f5ab5ed15f52a04dffd2fa': 'ap-trainer.jpg',
    'e0c45693e021357e3fa941d944c15c7f': 'ap-listen.jpg',
    'e33794f682153750bd353454c9f3fa4b': 'ap-vid1.jpg',
    '8a84f8326362afd40eb39b7a51fe3756': 'ap-vid2.jpg',
    'abe988f8ff1423c53a690b639bb7a22c': 'ap-vid3.jpg',
    'ab753f14493dbffb05994acc7add4275': 'ap-logo.svg',
    '5dc3b75f9cd44945a9fa71e899c5ac90': 'ap-avatar.jpg',
}

# Older screens of В, Д and Е: menu, back links and a few buttons get the screen they point to.
WIRED_KITS = {'C', 'IOS', 'AND'}
MENU = {'Головна': 'Home', 'Розклад': 'Schedule', 'Мапа': 'Map', 'Клуби': 'Clubs'}
LINKS = {
    'Schedule': MENU,
    'Calendar': MENU,
    'Map': MENU,
    'Club': {**MENU, 'Назад до клубів': 'Clubs'},
    'Event': {**MENU, 'Клуб «Липа»': 'Club', 'Назад': 'Club'},
    'EventDark': {**MENU, 'Клуб «Липа»': 'Club', 'Назад': 'Club'},
}
BUTTONS = {
    'Schedule': {'Записатися': 'Event', 'Почати тренування': 'Workout'},
    'Calendar': {'Список': 'Schedule'},
    'Map': {'Розклад': 'Schedule'},
    'Workout': {'Завершити…': 'Home', 'Завершити тренування': 'Home'},
    'WorkoutDark': {'Завершити…': 'Home', 'Завершити тренування': 'Home'},
}

PAGE = """<!doctype html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=390">
<meta name="robots" content="noindex">
<title>{title}</title>
<style>html,body{{margin:0;overflow:hidden}}</style>
</head>
<body>
<div id="dc-root"></div>
<template id="dc-tpl">{template}</template>
<script type="text/x-dc" id="dc-logic">{logic}</script>
<script src="dc-lite.js"></script>
</body>
</html>
"""


def label(tag, inner):
    text = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', inner))).strip()
    if text:
        return text
    m = re.search(r'aria-label="([^"]*)"', tag)
    return html.unescape(m.group(1)) if m else ''


def wire(template, kit, screen):
    links = LINKS.get(screen, {})
    buttons = BUTTONS.get(screen, {})

    def link(m):
        target = links.get(label(m.group(0), m.group(2)))
        if not target:
            return m.group(0)
        return f'<a href="{kit}-{target}.dc.html"{m.group(1)}>{m.group(2)}</a>'

    def button(m):
        target = buttons.get(label(m.group(0), m.group(2)))
        if not target:
            return m.group(0)
        return f'<button data-go="{kit}-{target}.dc.html"{m.group(1)}>{m.group(2)}</button>'

    template = re.sub(r'<a href="#"([^>]*)>(.*?)</a>', link, template, flags=re.S)
    return re.sub(r'<button(?![^>]*onClick)([^>]*)>(.*?)</button>', button, template, flags=re.S)


def main(src, images):
    src, images = pathlib.Path(src), pathlib.Path(images)
    boards = json.loads((src / 'canvas.json').read_text())['boards']
    OUT.mkdir(exist_ok=True)
    (OUT / 'img').mkdir(exist_ok=True)
    for name in sorted(set(BLOBS.values())):
        shutil.copy(images / name, OUT / 'img' / name)
    done = []
    for file, meta in boards.items():
        if meta['w'] != 390:
            continue
        s = (src / file).read_text()
        kit, screen = file.split('.')[0].split('-', 1)
        template = s.split('<x-dc>', 1)[1].split('</x-dc>', 1)[0]
        logic = re.search(r'data-dc-script[^>]*>(.*?)</script>', s, re.S).group(1)
        title = re.search(r'<title>(.*?)</title>', s, re.S).group(1)
        template = re.sub(r'/_blob/([0-9a-f]{32})', lambda m: 'img/' + BLOBS[m.group(1)], template)
        if kit in WIRED_KITS:
            template = wire(template, kit, screen)
        (OUT / file).write_text(PAGE.format(title=title, template=template, logic=logic))
        done.append(file)
    print(len(done), 'screens')


if __name__ == '__main__':
    main(*sys.argv[1:3])
