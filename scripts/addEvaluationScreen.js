/* eslint-disable */
// One-shot script to add the `s-evaluation` (Familiarization & Eval) screen
// into portalScreensStructured.json by extracting markup from the original
// CrewDex Crewing Officer Portal HTML mock.

const fs = require('fs');
const path = require('path');

const HTML_PATH = 'C:/Users/karti/.cursor/projects/c-Users-karti-OneDrive-Desktop-Crewdex/uploads/c__Users_karti_Downloads_CrewDex_Crewing_Officer_Portal__1_-L1-L3597-0.html';
const STRUCT_JSON_PATH = path.resolve(__dirname, '..', 'src', 'pages', 'crewingOfficer', 'portalScreensStructured.json');

const html = fs.readFileSync(HTML_PATH, 'utf8');

// Extract <div class="screen" id="s-evaluation"> ... </div> (the matching closing div).
const screenStart = html.indexOf('<div class="screen" id="s-evaluation">');
if (screenStart === -1) throw new Error('Could not find s-evaluation screen in HTML');

// Walk forward and find the closing </div> that closes the screen, by counting <div>/</div>.
function extractBalanced(source, openIndex) {
  let depth = 0;
  let i = openIndex;
  const openRe = /<div\b/gi;
  const closeRe = /<\/div\s*>/gi;
  while (i < source.length) {
    openRe.lastIndex = i;
    closeRe.lastIndex = i;
    const openMatch = openRe.exec(source);
    const closeMatch = closeRe.exec(source);
    if (!closeMatch) throw new Error('Unbalanced div');
    if (openMatch && openMatch.index < closeMatch.index) {
      depth += 1;
      i = openMatch.index + openMatch[0].length;
    } else {
      depth -= 1;
      i = closeMatch.index + closeMatch[0].length;
      if (depth === 0) return source.slice(openIndex, i);
    }
  }
  throw new Error('Walk failed');
}

const screenHtml = extractBalanced(html, screenStart);

// Within the screen, the layout is:
//   <div class="card">
//     <div class="ch">...header...</div>
//     <div class="tabs">...tabs...</div>
//     <div class="tp ..." id="evl-0">...</div>
//     ... up through evl-5
//   </div>
// (extra closing </div> closes the screen)

// Find the header card's ch div.
const chMatch = screenHtml.match(/<div class="ch">[\s\S]*?<\/div>\s*<\/div>\s*<div class="tabs">/);
if (!chMatch) throw new Error('Could not find ch+tabs');
const chBlock = chMatch[0].replace(/<\/div>\s*<\/div>\s*<div class="tabs">$/, '</div>');

// Build the header wrapper (a card containing only the header row), matching
// the convention used by other screens such as s-training / s-safety.
let header = `<div class="card">\n${chBlock}</div>`;

// Convert stab() onclicks on the header buttons to data-switch-tab attributes
// so the React tab handler can react to them.
header = header.replace(
  /onclick="stab\(document\.querySelectorAll\('#s-evaluation \.tb'\)\[(\d+)\],'evl'\)"/g,
  'data-switch-tab="$1"'
);

// Extract tab labels.
const tabsBlockMatch = screenHtml.match(/<div class="tabs">([\s\S]*?)<\/div>/);
if (!tabsBlockMatch) throw new Error('No tabs block');
const tabsBlock = tabsBlockMatch[1];
const tabLabelRe = /<button[^>]*class="tb(?:\s+active)?"[^>]*>([\s\S]*?)<\/button>/g;
const tabs = [];
let m;
let idx = 0;
while ((m = tabLabelRe.exec(tabsBlock))) {
  const label = m[1].replace(/\s+/g, ' ').trim();
  const active = /class="tb\s+active"/.test(m[0]);
  tabs.push({ group: 'evl', index: idx, label, active });
  idx += 1;
}

// Extract each panel by id evl-0 .. evl-N.
const panels = [];
for (let i = 0; i < tabs.length; i += 1) {
  const panelOpenRe = new RegExp(`<div class="tp(?: active)?" id="evl-${i}">`);
  const panelOpenMatch = screenHtml.match(panelOpenRe);
  if (!panelOpenMatch) throw new Error(`Panel evl-${i} not found`);
  const panelStart = panelOpenMatch.index;
  const panelFull = extractBalanced(screenHtml, panelStart);
  const innerStart = panelFull.indexOf('>') + 1;
  const innerEnd = panelFull.lastIndexOf('</div>');
  const inner = panelFull.slice(innerStart, innerEnd).trim();
  panels.push({
    group: 'evl',
    index: i,
    id: `evl-${i}`,
    active: i === 0,
    html: inner,
  });
}

const entry = {
  hasTabs: true,
  header,
  defaultTabIndex: 0,
  tabs,
  panels,
};

const struct = JSON.parse(fs.readFileSync(STRUCT_JSON_PATH, 'utf8'));
struct['s-evaluation'] = entry;

// Rebuild the file so that the new key is inserted just after s-training
// (keeps the file roughly grouped the way it already is).
const orderedKeys = [];
Object.keys(struct).forEach((k) => {
  if (k === 's-evaluation') return;
  orderedKeys.push(k);
  if (k === 's-training') orderedKeys.push('s-evaluation');
});
if (!orderedKeys.includes('s-evaluation')) orderedKeys.push('s-evaluation');

const reordered = {};
orderedKeys.forEach((k) => {
  reordered[k] = struct[k];
});

fs.writeFileSync(STRUCT_JSON_PATH, JSON.stringify(reordered, null, 0));
console.log('Inserted s-evaluation with', tabs.length, 'tabs and', panels.length, 'panels.');
console.log('Tab labels:', tabs.map((t) => t.label));
console.log('First panel snippet:', panels[0].html.slice(0, 160));
