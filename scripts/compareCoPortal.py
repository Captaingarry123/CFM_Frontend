import re
import json
from pathlib import Path

html = Path(r'c:\Users\karti\Downloads\CrewDex_Crewing_Officer_Portal.html').read_text(encoding='utf-8', errors='replace')
nav_ids = re.findall(r"onclick=\"nav\('([^']+)'\)\"", html)
screens = re.findall(r'<div class="screen(?: active)?" id="(s-[^"]+)">', html)
tabs_count = len(re.findall(r'onclick="stab\(', html))

nav_path = Path(__file__).resolve().parent.parent / 'src' / 'pages' / 'crewingOfficer' / 'portalNav.json'
struct_path = Path(__file__).resolve().parent.parent / 'src' / 'pages' / 'crewingOfficer' / 'portalScreensStructured.json'
nav = json.loads(nav_path.read_text(encoding='utf-8'))
struct = json.loads(struct_path.read_text(encoding='utf-8'))

json_nav_ids = [item['id'] for sec in nav['sections'] for item in sec['items']]
json_screens = list(struct.keys())

print('HTML nav count:', len(nav_ids))
print('JSON nav count:', len(json_nav_ids))
print('HTML screens:', len(screens))
print('JSON screens:', len(json_screens))
print('HTML tabs buttons:', tabs_count)

missing_nav = [x for x in nav_ids if x not in json_nav_ids]
extra_nav = [x for x in json_nav_ids if x not in nav_ids]
missing_screens = [x for x in nav_ids if x not in json_screens]
extra_screens = [x for x in json_screens if x not in nav_ids]

print('missing_nav:', missing_nav)
print('extra_nav:', extra_nav)
print('missing_screens:', missing_screens)
print('extra_screens:', extra_screens)

# tab counts per screen in HTML
sidebar = html[html.find('<div id="sb">'):html.find('<div id="main">')]
html_sections = re.findall(r'<div class="sbl">(.*?)</div>', sidebar)
json_sections = [sec['category'] for sec in nav['sections']]
print('HTML sections:', len(html_sections), html_sections)
print('JSON sections:', len(json_sections))

tab_issues = []
for sid in nav_ids:
    s = struct.get(sid, {})
    if not s:
        tab_issues.append((sid, 'NO STRUCTURE'))
        continue
    if s.get('hasTabs'):
        tabs = s.get('tabs', [])
        panels = s.get('panels', [])
        if len(tabs) != len(panels):
            tab_issues.append((sid, f'tabs={len(tabs)} panels={len(panels)}'))
        if not tabs:
            tab_issues.append((sid, 'hasTabs but no tabs'))

print('tab_issues count:', len(tab_issues))
for issue in tab_issues[:20]:
    print(' ', issue)

# nested tabs inside panel html
nested = []
for sid, v in struct.items():
    if not v.get('hasTabs'):
        continue
    for p in v.get('panels', []):
        if re.search(r'<div class="tabs">', p.get('html', '')):
            nested.append((sid, p['id']))
print('nested tab groups in panels:', len(nested))
if nested:
    print(' samples:', nested[:10])

# openModal in screen content
raw_path = Path(__file__).resolve().parent.parent / 'src' / 'pages' / 'crewingOfficer' / 'portalScreens.json'
raw = json.loads(raw_path.read_text(encoding='utf-8'))
open_modal_screens = [sid for sid, body in raw.items() if 'openModal(' in body or 'modal-' in body]
print('screens mentioning modals in raw (before strip):', len(open_modal_screens))

# check stripped content for data-open-modal
stripped_with_modal = 0
for sid, v in struct.items():
    blob = json.dumps(v)
    if 'data-open-modal' in blob:
        stripped_with_modal += 1
print('structured screens with data-open-modal:', stripped_with_modal)

for line in sidebar.split('\n'):
    ni = re.search(r"onclick=\"nav\('([^']+)'\)\".*?<i class=\"([^\"]+)\"></i>\s*(.*?)</div>", line)
    if not ni:
        continue
    sid = ni.group(1)
    label_html = ni.group(3)
    badge_m = re.search(r'<span class="nb([^"]*)">([^<]*)</span>', label_html)
    html_label = label_html
    if badge_m:
        html_label = html_label.replace(badge_m.group(0), '')
    html_label = re.sub(r'<[^>]+>', '', html_label).strip()
    json_item = next((item for sec in nav['sections'] for item in sec['items'] if item['id'] == sid), None)
    if json_item and json_item['label'] != html_label:
        print(f'label mismatch {sid}: HTML={html_label!r} JSON={json_item["label"]!r}')
