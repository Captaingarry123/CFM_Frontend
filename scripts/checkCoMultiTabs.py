import re
from pathlib import Path

html = Path(r'c:\Users\karti\Downloads\CrewDex_Crewing_Officer_Portal.html').read_text(encoding='utf-8', errors='replace')
parts = re.split(r'<div class="screen(?: active)?" id="(s-[^"]+)">', html)
for i in range(1, len(parts), 2):
    sid = parts[i]
    body = parts[i + 1]
    end = re.search(r'<div class="screen" id=', body)
    if end:
        body = body[: end.start()]
    end2 = body.find('<!-- ═══════ MODALS ═══════ -->')
    if end2 != -1:
        body = body[:end2]
    tabs = len(re.findall(r'<div class="tabs">', body))
    if tabs > 1:
        print(sid, 'tabs groups:', tabs)
