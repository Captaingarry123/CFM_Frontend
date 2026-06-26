/**
 * Inject SIDEBAR_SECTIONS, PORTAL_PREFIX, and useCrewPortalShell into large portals.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../src/pages/vessel/crewPortals'
);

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
  const sections = [{ label: 'Overview', items: items.slice(0, 1) }];
  const rest = items.slice(1);
  for (let i = 0; i < rest.length; i += 6) {
    sections.push({
      label: sections.length === 1 ? 'Operations' : '',
      items: rest.slice(i, i + 6)
    });
  }
  return sections;
}

function masterTitlesToSections(titles) {
  const groups = [
    { label: 'Bridge Overview', ids: ['s-dashboard', 's-crewonboard', 's-crewprofile'] },
    {
      label: 'Crew Management',
      ids: [
        's-watchschedule',
        's-resthours',
        's-musterlist',
        's-cabins',
        's-crewchange',
        's-familiarization',
        's-appraisal'
      ]
    },
    {
      label: 'Safety & Compliance',
      ids: [
        's-emergency',
        's-ism',
        's-drills',
        's-ptw',
        's-risk',
        's-incidents',
        's-psc',
        's-sire',
        's-deficiency'
      ]
    },
    { label: 'Navigation & Voyage', ids: ['s-voyage', 's-portops', 's-noon'] },
    {
      label: 'Documents',
      ids: ['s-shipcerts', 's-crewdocs', 's-officiallog', 's-orders', 's-marpol']
    },
    { label: 'Medical & Welfare', ids: ['s-medical', 's-welfare', 's-grievance'] },
    { label: 'Communication', ids: ['s-shorecomm', 's-suptlink', 's-dpachannel', 's-circulars'] },
    { label: 'Reports', ids: ['s-monthlyreport', 's-voyagereport'] },
    { label: 'System', ids: ['s-settings', 's-auditlog'] }
  ];
  return groups
    .map((g) => ({
      label: g.label,
      items: g.ids
        .filter((id) => titles[id])
        .map((id) => ({
          id,
          icon: 'fa-solid fa-circle',
          label: titles[id],
          itemClass: 'ni'
        }))
    }))
    .filter((s) => s.items.length);
}

function parseScreenTitles(src) {
  const start = src.indexOf('const SCREEN_TITLES =');
  if (start < 0) throw new Error('SCREEN_TITLES not found');
  const open = src.indexOf('{', start);
  let depth = 0;
  for (let i = open; i < src.length; i += 1) {
    if (src[i] === '{') depth += 1;
    if (src[i] === '}') {
      depth -= 1;
      if (depth === 0) {
        const code = src.slice(open, i + 1);
        // eslint-disable-next-line no-eval
        return eval(`(${code})`);
      }
    }
  }
  throw new Error('Could not parse SCREEN_TITLES');
}

function patchPortal(name, { prefix, defaultScreen, master = false }) {
  const file = path.join(root, `${name}.js`);
  let src = fs.readFileSync(file, 'utf8');

  if (!src.includes('const SIDEBAR_SECTIONS')) {
    const titles = parseScreenTitles(src);
    const sections = master ? masterTitlesToSections(titles) : titlesToSections(titles);
    const start = src.indexOf('const SCREEN_TITLES =');
    const open = src.indexOf('{', start);
    let depth = 0;
    let end = open;
    for (let i = open; i < src.length; i += 1) {
      if (src[i] === '{') depth += 1;
      if (src[i] === '}') {
        depth -= 1;
        if (depth === 0) {
          end = i + 1;
          break;
        }
      }
    }
    const insert = `\n\nconst SIDEBAR_SECTIONS = ${JSON.stringify(sections, null, 2)};\n\nconst PORTAL_PREFIX = '${prefix}';\n`;
    src = src.slice(0, end) + insert + src.slice(end);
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

  fs.writeFileSync(file, src, 'utf8');
  console.log('Patched', name);
}

patchPortal('SecondEngineerPortal', { prefix: 'se', defaultScreen: 's-dash' });
patchPortal('ChiefEngineerPortal', { prefix: 'ce', defaultScreen: 's-dash' });
patchPortal('MasterPortal', { prefix: 'mp', defaultScreen: 's-dashboard', master: true });
