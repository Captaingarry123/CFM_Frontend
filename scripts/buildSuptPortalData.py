import re
import json
from pathlib import Path

html_path = Path(r'c:\Users\karti\Downloads\CrewDex_Crewing_Superintendent_Portal.html')
out_dir = Path('src/pages/crewingSuperintendent')
out_dir.mkdir(parents=True, exist_ok=True)

text = html_path.read_text(encoding='utf-8', errors='replace')

style = re.search(r'<style>(.*?)</style>', text, re.DOTALL).group(1).strip()
css = style.replace(
    "body{font-family:'Segoe UI',system-ui,sans-serif;background:var(--navy);color:var(--text);display:flex;height:100vh;overflow:hidden;font-size:13px}",
    ".crewing-supt-portal{font-family:'Segoe UI',system-ui,sans-serif;background:var(--navy);color:var(--text);display:flex;position:fixed;inset:0;z-index:200;height:100vh;overflow:hidden;font-size:13px}\n.crewing-supt-portal button.ni,.crewing-supt-portal button.tb{font-family:inherit}",
)
(out_dir / 'CrewSuperintendentPortal.css').write_text(css, encoding='utf-8')


def wire_nav_links(html: str) -> str:
    html = re.sub(
        r'\s*onclick="nav\(\'([^\']+)\'\)"',
        r' data-nav-screen="\1" role="button" tabindex="0"',
        html,
    )
    html = re.sub(r'\s*onclick="switchTab\([^"]*\)"', '', html)
    html = re.sub(r'\s*onclick="openModal\([^"]*\)"', '', html)
    html = re.sub(r'\s*onclick="closeModal\([^"]*\)"', '', html)
    return html


def parse_screen_body(body: str) -> dict:
    tabs_match = re.search(r'<div class="tabs">', body)
    if not tabs_match:
        return {'hasTabs': False, 'header': '', 'content': wire_nav_links(body.strip())}

    header = body[: tabs_match.start()].strip()
    tabs_and_rest = body[tabs_match.end() :]
    first_tp = re.search(r'<div class="tp', tabs_and_rest)
    if not first_tp:
        return {'hasTabs': False, 'header': '', 'content': body.strip()}
    tabs_html = tabs_and_rest[: first_tp.start()]
    tabs_html = re.sub(r'</div>\s*$', '', tabs_html.strip())
    rest = tabs_and_rest[first_tp.start() :]

    tabs = []
    for m in re.finditer(
        r'class="tb(?: active)?"[^>]*onclick="switchTab\(\'([^\']+)\',\s*(\d+)[^"]*"[^>]*>(.*?)</div>',
        tabs_html,
        re.DOTALL,
    ):
        label = re.sub(r'<[^>]+>', '', m.group(3)).strip()
        tabs.append(
            {
                'group': m.group(1),
                'index': int(m.group(2)),
                'label': label,
                'active': 'active' in m.group(0),
            }
        )

    panel_re = re.compile(
        r'<div class="tp(?: active)?"[^>]*data-tg="([^"]+)"[^>]*id="([^"]+)"[^>]*>',
        re.DOTALL,
    )
    starts = list(panel_re.finditer(rest))
    panels = []
    for i, m in enumerate(starts):
        start = m.end()
        end = starts[i + 1].start() if i + 1 < len(starts) else len(rest)
        html = rest[start:end].strip()
        if html.endswith('</div>'):
            html = html[: -len('</div>')].strip()
        idx = int(m.group(2).rsplit('-', 1)[-1])
        panels.append(
            {
                'group': m.group(1),
                'id': m.group(2),
                'index': idx,
                'html': wire_nav_links(html),
                'active': 'active' in m.group(0),
            }
        )

    default_index = 0
    for t in tabs:
        if t.get('active'):
            default_index = t['index']
            break

    return {
        'hasTabs': True,
        'header': wire_nav_links(header),
        'tabs': tabs,
        'panels': panels,
        'defaultTabIndex': default_index,
    }


EXCLUDED_NAV_IDS = {'s-hierarchy', 's-ai-docs'}

sidebar_lines = text[text.find('<div id="sb">'): text.find('<div id="main">')].split('\n')
sections = []
current_section = None

for line in sidebar_lines:
    sbl = re.match(r'<div class="sbl">(.*)</div>', line.strip())
    if sbl:
        title = re.sub(r'<[^>]+>', '', sbl.group(1)).strip()
        current_section = {'category': title, 'items': []}
        sections.append(current_section)
        continue
    ni = re.search(
        r'class="ni(?: active)?" onclick="nav\(\'([^\']+)\'\)".*?<i class="([^"]+)"></i>\s*(.*?)</div>',
        line,
    )
    if ni and current_section is not None and ni.group(1) not in EXCLUDED_NAV_IDS:
        label_html = ni.group(3)
        badge_m = re.search(r'<span class="nb[^"]*">([^<]*)</span>', label_html)
        label = re.sub(r'<[^>]+>', '', label_html).strip()
        badge = badge_m.group(1).strip() if badge_m else None
        if badge:
            label = label.replace(badge, '').strip()
            label = re.sub(r'\s+\d[\d,]*\s*$', '', label).strip()
        badge_class = ''
        if badge_m:
            bc = re.search(r'class="nb\s*([^"]*)"', label_html)
            badge_class = (bc.group(1) if bc else '').strip()
        current_section['items'].append(
            {
                'id': ni.group(1),
                'icon': ni.group(2),
                'label': label,
                'badge': badge,
                'badgeClass': badge_class,
            }
        )

title_by_id = {item['id']: item['label'] for sec in sections for item in sec['items']}

parts = re.split(r'<div class="screen(?: active)?" id="(s-[^"]+)">', text)
screens_raw = {}
screens_structured = {}

for i in range(1, len(parts), 2):
    sid = parts[i]
    body = parts[i + 1]
    end = re.search(r'<div class="screen" id=', body)
    if end:
        body = body[: end.start()]
    end2 = body.find('<div class="modal-overlay"')
    if end2 != -1:
        body = body[:end2]
    body = body.strip()
    screens_raw[sid] = body
    screens_structured[sid] = parse_screen_body(body)

(out_dir / 'portalScreens.json').write_text(json.dumps(screens_raw, ensure_ascii=False), encoding='utf-8')
(out_dir / 'portalScreensStructured.json').write_text(
    json.dumps(screens_structured, ensure_ascii=False), encoding='utf-8'
)
(out_dir / 'portalNav.json').write_text(
    json.dumps({'sections': sections, 'titles': title_by_id}, ensure_ascii=False, indent=2),
    encoding='utf-8',
)

tabbed = sum(1 for s in screens_structured.values() if s.get('hasTabs'))
print('screens', len(screens_structured), 'with_tabs', tabbed)
