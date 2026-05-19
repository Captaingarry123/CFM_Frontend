import re
import json
from pathlib import Path

html_path = Path(r'c:\Users\karti\Downloads\CrewDex_Crewing_Superintendent_Portal.html')
text = html_path.read_text(encoding='utf-8', errors='replace')

parts = re.split(r'<motion.div class="screen(?: active)?" id="(s-[^"]+)">', text)
parts = re.split(r'<div class="screen(?: active)?" id="(s-[^"]+)">', text)
screens = {}
for i in range(1, len(parts), 2):
    sid = parts[i]
    body = parts[i + 1]
    end = re.search(r'<div class="screen" id=', body)
    if end:
        body = body[: end.start()]
    end2 = body.find('<motion.div class="modal-overlay"')
    if end2 == -1:
        end2 = body.find('<motion.div class="modal-overlay"')
    if end2 == -1:
        end2 = body.find('<div class="modal-overlay"')
    if end2 != -1:
        body = body[:end2]
    screens[sid] = body.strip()

tab_screens = {}
for sid, body in screens.items():
    tabs_m = re.findall(r'class="tb[^"]*"[^>]*onclick="switchTab\(\'([^\']+)\',\s*(\d+)', body)
    if tabs_m:
        groups = {}
        for g, idx in tabs_m:
            groups.setdefault(g, set()).add(int(idx))
        tab_screens[sid] = {g: max(v) + 1 for g, v in groups.items()}

modals = len(re.findall(r'class="modal-overlay"', text))
forms = sum(len(re.findall(r'<form', b)) for b in screens.values())
inputs = sum(len(re.findall(r'<input', b)) for b in screens.values())
selects = sum(len(re.findall(r'<select', b)) for b in screens.values())
open_modal = len(re.findall(r'openModal\(', text))

print('screens', len(screens))
print('screens_with_tabs', len(tab_screens))
print('modals', modals, 'openModal calls', open_modal)
print('forms', forms, 'inputs', inputs, 'selects', selects)
