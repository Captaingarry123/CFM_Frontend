/**
 * Patch large portals missing SIDEBAR_SECTIONS / hook after HTML blob removal.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/pages/vessel/crewPortals');

function iconClass(icon) {
  if (!icon) return 'fa-solid fa-circle';
  if (icon.startsWith('fa-solid')) return icon;
  if (icon.startsWith('fa-')) return `fa-solid ${icon}`;
  return `fa-solid fa-${icon}`;
}

function titlesToSections(titles, itemClass = 'sb-item') {
  const items = Object.entries(titles).map(([id, val]) => ({
    id,
    icon: iconClass(typeof val === 'object' ? val.icon : 'fa-circle'),
    label: typeof val === 'string' ? val : val.label,
    itemClass
  }));
  return [{ label: 'Overview', items: items.slice(0, 1) }, ...chunkRest(items.slice(1), 6)];
}

function chunkRest(items, size) {
  const sections = [];
  for (let i = 0; i < items.length; i += size) {
    sections.push({ label: sections.length === 0 ? 'Operations' : '', items: items.slice(i, i + size) });
  }
  return sections;
}

function masterTitlesToSections(titles) {
  const groups = [
    { label: 'Bridge Overview', ids: ['s-dashboard', 's-crewonboard', 's-crewprofile'] },
    { label: 'Crew Management', ids: ['s-watchschedule', 's-resthours', 's-musterlist', 's-cabins', 's-crewchange', 's-familiarization', 's-appraisal'] },
    { label: 'Safety & Compliance', ids: ['s-emergency', 's-ism', 's-drills', 's-ptw', 's-risk', 's-incidents', 's-psc', 's-sire', 's-deficiency'] },
    { label: 'Navigation & Voyage', ids: ['s-voyage', 's-portops', 's-noon'] },
    { label: 'Documents', ids: ['s-shipcerts', 's-crewdocs', 's-officiallog', 's-orders', 's-marpol'] },
    { label: 'Medical & Welfare', ids: ['s-medical', 's-welfare', 's-grievance'] },
    { label: 'Communication', ids: ['s-shorecomm', 's-suptlink', 's-dpachannel', 's-circulars'] },
    { label: 'Reports', ids: ['s-monthlyreport', 's-voyagereport'] },
    { label: 'System', ids: ['s-settings', 's-auditlog'] }
  ];
  return groups.map((g) => ({
    label: g.label,
    items: g.ids
      .filter((id) => titles[id])
      .map((id) => ({
        id,
        icon: 'fa-solid fa-circle',
        label: titles[id],
        itemClass: 'ni'
      }))
  })).filter((s) => s.items.length);
}

function patchFile(name, { prefix, defaultScreen, variant = 'default', master = false }) {
  const file = path.join(root, `${name}.js`);
  let src = fs.readFileSync(file, 'utf8');

  src = src.replace(/const _mainStartIdx[\s\S]*?const MAIN_AREA_HTML[\s\S]*?;\n\n/g, '');
  src = src.replace(/const _mainStartIdx[\s\S]*?;\n/g, '');
  src = src.replace(/const SIDEBAR_NAV_HTML[\s\S]*?;\n\n/g, '');
  src = src.replace(/const MAIN_AREA_HTML[\s\S]*?;\n\n/g, '');

  if (!src.includes('const SIDEBAR_SECTIONS')) {
    const titlesMatch = src.match(/const SCREEN_TITLES\s*=\s*(\{[\s\S]*?\n\};)/);
    if (!titlesMatch) {
      console.log('No SCREEN_TITLES', name);
      return;
    }
    const titles = eval('(' + titlesMatch[1].replace(/;\s*$/, '') + ')');
    const sections = master ? masterTitlesToSections(titles) : titlesToSections(titles);
    src = src.replace(
      /(const SCREEN_TITLES[\s\S]*?\};)\n/,
      `$1\n\nconst SIDEBAR_SECTIONS = ${JSON.stringify(sections, null, 2)};\n\nconst PORTAL_PREFIX = '${prefix}';\n`
    );
  }

  if (!src.includes('useCrewPortalShell({')) {
    const hook = `
  const {
    contentRef,
    activeScreen,
    pageTitle,
    portalHandlers,
    onNav,
    handleRootClick
  } = useCrewPortalShell({
    prefix: PORTAL_PREFIX,
    screenTitles: SCREEN_TITLES,
    defaultScreen: '${defaultScreen}',
    onSignOut
  });
`;
    src = src.replace(/const (\w+) = \(\{([^}]*)\}\) => \{\n/, `const $1 = ({$2}) => {${hook}\n`);
  }

  if (!src.includes('SecondEngineerPortalMainArea') && name === 'SecondEngineerPortal') {
    /* already has import */
  }

  fs.writeFileSync(file, src, 'utf8');
  console.log('Patched', name);
}

patchFile('SecondEngineerPortal', { prefix: 'se', defaultScreen: 's-dash' });
patchFile('ChiefEngineerPortal', { prefix: 'ce', defaultScreen: 's-dash' });
patchFile('MasterPortal', { prefix: 'mp', defaultScreen: 's-dashboard', master: true });
