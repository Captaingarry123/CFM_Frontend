import re
import json
from pathlib import Path

html_path = Path(r'c:\Users\karti\Downloads\CrewDex_Crewing_Officer_Portal.html')
out_dir = Path(__file__).resolve().parent.parent / 'src' / 'pages' / 'crewingOfficer'
out_dir.mkdir(parents=True, exist_ok=True)

text = html_path.read_text(encoding='utf-8', errors='replace')

PORTAL_SHELL_CSS = """
.crewing-co-portal #sb{display:flex;flex-direction:column;overflow:visible;position:relative}
.crewing-co-portal #sb .sb-nav{flex:1;overflow-y:auto;min-height:0}
.crewing-co-portal #sb .sb-nav::-webkit-scrollbar{width:3px}
.crewing-co-portal #sb .sb-nav::-webkit-scrollbar-thumb{background:var(--border)}
.crewing-co-portal button.ni{border:none;background:transparent;width:100%;text-align:left;font:inherit}
.crewing-co-portal #sb.collapsed{width:64px;min-width:64px}
.crewing-co-portal #sb.collapsed .sb-logo{padding:12px 10px;justify-content:center}
.crewing-co-portal #sb.collapsed .sb-logo .lt,
.crewing-co-portal #sb.collapsed .sbl,
.crewing-co-portal #sb.collapsed .ni-label,
.crewing-co-portal #sb.collapsed .nb,
.crewing-co-portal #sb.collapsed .user-info{display:none}
.crewing-co-portal #sb.collapsed .ni{justify-content:center;padding:9px 10px}
.crewing-co-portal .user-block{margin-top:auto}
.crewing-co-portal .modal-content{position:relative}
.crewing-co-portal .sb-logo .li img{display:block}
.crewing-co-portal .sb-logo .li{overflow:hidden;padding:0}
.crewing-co-portal .tbtn.pri,.crewing-co-portal .tbtn-primary,.crewing-co-portal .tbtn.tbtn-primary{background:var(--accent);border-color:var(--accent);color:#fff}
.crewing-co-portal .tbtn.pri:hover,.crewing-co-portal .tbtn-primary:hover,.crewing-co-portal .tbtn.tbtn-primary:hover{background:var(--brand-dark)}
.crewing-co-portal .tbtn.tbtn-sm{font-size:10px;padding:4px 8px}
.crewing-co-portal .tbtn.tbtn-warning{background:rgba(244,185,66,.15);border-color:rgba(244,185,66,.4);color:var(--gold)}
.crewing-co-portal .b.rd{background:rgba(232,69,69,.14);color:#e84545;border:1px solid rgba(232,69,69,.28)}
.crewing-co-portal .b.yl{background:rgba(244,185,66,.14);color:var(--gold);border:1px solid rgba(244,185,66,.28)}
.crewing-co-portal .b.gn{background:rgba(46,204,113,.14);color:#2ecc71;border:1px solid rgba(46,204,113,.28)}
.crewing-co-portal .b.bl{background:rgba(26,143,227,.14);color:#1a8fe3;border:1px solid rgba(26,143,227,.28)}
.crewing-co-portal .fgroup label{display:block;font-size:10.5px;font-weight:600;color:var(--text2);margin-bottom:4px;text-transform:uppercase;letter-spacing:.3px}
.crewing-co-portal .fc,.crewing-co-portal .fgroup select,.crewing-co-portal .fgroup input,.crewing-co-portal .fgroup textarea{width:100%;padding:8px 12px;background:var(--navy3);border:1px solid var(--border);border-radius:7px;color:var(--text);font-size:12px;font-family:inherit}
.crewing-co-portal .fgroup{margin-bottom:12px}
.crewing-co-portal .tw{overflow-x:auto}
.crewing-co-portal .al{padding:10px 14px;border-radius:8px;margin-bottom:14px;font-size:11.5px;display:flex;align-items:center;gap:8px}
.crewing-co-portal .al-i{background:var(--brand-glow);border:1px solid rgba(46,125,50,.3);color:var(--text2)}
.crewing-co-portal .staff-ava{width:32px;height:32px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#fff}
"""

style = re.search(r'<style>(.*?)</style>', text, re.DOTALL).group(1).strip()
css = style.replace(
    "body{font-family:'Segoe UI',system-ui,sans-serif;background:var(--navy);color:var(--text);display:flex;height:100vh;overflow:hidden;font-size:13px}",
    ".crewing-co-portal{font-family:'Segoe UI',system-ui,sans-serif;background:var(--navy);color:var(--text);display:flex;position:fixed;inset:0;z-index:200;height:100vh;overflow:hidden;font-size:13px}\n.crewing-co-portal button.ni,.crewing-co-portal button.tb{font-family:inherit}",
)
(out_dir / 'CrewingOfficerPortal.css').write_text(css + PORTAL_SHELL_CSS, encoding='utf-8')


def wire_nav_links(html: str) -> str:
    html = re.sub(
        r'\s*onclick="nav\(\'([^\']+)\'\)"',
        r' data-nav-screen="\1" role="button" tabindex="0"',
        html,
    )
    html = re.sub(
        r'\s*onclick="openModal\(\'([^\']+)\'\)"',
        r' data-open-modal="\1"',
        html,
    )
    html = re.sub(
        r'\s*onclick="stab\(document\.querySelectorAll\([^)]+\)\[(\d+)\][^"]*"',
        r' data-switch-tab="\1"',
        html,
    )
    html = re.sub(r'\s*onclick="stab\([^"]*\)"', '', html)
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
        return {'hasTabs': False, 'header': '', 'content': wire_nav_links(body.strip())}

    tabs_html = tabs_and_rest[: first_tp.start()]
    tabs_html = re.sub(r'</div>\s*$', '', tabs_html.strip())
    rest = tabs_and_rest[first_tp.start() :]

    tabs = []
    for m in re.finditer(
        r'class="tb(?: active)?"[^>]*onclick="stab\(this,\'([^\']+)\'\)"[^>]*>(.*?)</button>',
        tabs_html,
        re.DOTALL,
    ):
        label = re.sub(r'<[^>]+>', '', m.group(2)).strip()
        tabs.append(
            {
                'group': m.group(1),
                'index': len(tabs),
                'label': label,
                'active': 'active' in m.group(0),
            }
        )

    panel_re = re.compile(
        r'<div class="tp(?: active)?"[^>]*id="([^"]+)"[^>]*>',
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
        panel_id = m.group(1)
        idx_match = re.search(r'-(\d+)$', panel_id)
        idx = int(idx_match.group(1)) if idx_match else i
        group = panel_id.rsplit('-', 1)[0] if idx_match else (tabs[0]['group'] if tabs else 'tab')
        panels.append(
            {
                'group': group,
                'id': panel_id,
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
    if ni and current_section is not None:
        label_html = ni.group(3)
        badge_m = re.search(r'<span class="nb([^"]*)">([^<]*)</span>', label_html)
        label = label_html
        if badge_m:
            label = label.replace(badge_m.group(0), '')
        label = re.sub(r'<[^>]+>', '', label).strip()
        badge = badge_m.group(2).strip() if badge_m else None
        badge_class = (badge_m.group(1) if badge_m else '').strip()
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

titles_match = re.search(r'var titles=\{(.*?)\};', text, re.DOTALL)
if titles_match:
    for m in re.finditer(r"'([^']+)':'([^']*)'", titles_match.group(1)):
        title_by_id[m.group(1)] = m.group(2).replace('\\u2014', '—')

parts = re.split(r'<div class="screen(?: active)?" id="(s-[^"]+)">', text)
screens_raw = {}
screens_structured = {}

for i in range(1, len(parts), 2):
    sid = parts[i]
    body = parts[i + 1]
    end = re.search(r'<div class="screen" id=', body)
    if end:
        body = body[: end.start()]
    end2 = body.find('<!-- ═══════ MODALS ═══════ -->')
    if end2 != -1:
        body = body[:end2]
    end3 = body.find('<div class="modal"')
    if end3 != -1 and end2 == -1:
        body = body[:end3]
    body = body.strip()
    screens_raw[sid] = body
    screens_structured[sid] = parse_screen_body(body)

modals_raw = {}
modals_section = text[text.find('<!-- ═══════ MODALS ═══════ -->') : text.find('<script>')]
modal_id_matches = list(re.finditer(r'<div class="modal" id="([^"]+)">', modals_section))
for i, m in enumerate(modal_id_matches):
    start = m.end()
    end = modal_id_matches[i + 1].start() if i + 1 < len(modal_id_matches) else len(modals_section)
    chunk = modals_section[start:end].strip()
    if chunk.endswith('</div>'):
        chunk = chunk[: -len('</div>')].strip()
    modals_raw[m.group(1)] = wire_nav_links(chunk)

(out_dir / 'portalScreens.json').write_text(json.dumps(screens_raw, ensure_ascii=False), encoding='utf-8')
(out_dir / 'portalScreensStructured.json').write_text(
    json.dumps(screens_structured, ensure_ascii=False), encoding='utf-8'
)
(out_dir / 'portalNav.json').write_text(
    json.dumps({'sections': sections, 'titles': title_by_id}, ensure_ascii=False, indent=2),
    encoding='utf-8',
)
(out_dir / 'portalModals.json').write_text(json.dumps(modals_raw, ensure_ascii=False), encoding='utf-8')

tabbed = sum(1 for s in screens_structured.values() if s.get('hasTabs'))
print('screens', len(screens_structured), 'with_tabs', tabbed, 'modals', len(modals_raw))
