/**
 * Regenerate MainArea from broken JSX by round-tripping through HTML parser.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { htmlStringToJsx } from './htmlStringToJsx.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function jsxFragmentToHtml(jsx) {
  return jsx
    .replace(/className=/g, 'class=')
    .replace(/readOnly/g, 'readonly')
    .replace(/defaultChecked/g, 'checked')
    .replace(/htmlFor=/g, 'for=')
    .replace(/style=\{\{([^}]+)\}\}/g, (_, inner) => {
      const css = inner
        .split(',')
        .map((p) => {
          const idx = p.indexOf(':');
          if (idx === -1) return '';
          const k = p.slice(0, idx).trim();
          const v = p.slice(idx + 1).trim();
          const kebab = k.replace(/([A-Z])/g, '-$1').toLowerCase();
          return `${kebab}:${v.replace(/['"]/g, '')}`;
        })
        .filter(Boolean)
        .join(';');
      return `style="${css}"`;
    })
    .replace(/onClick=\{[^}]+\}/g, '')
    .replace(/class=\{`([^`]+)`\}/g, 'class="$1"')
    .replace(/class=\{`screen\$\{[^}]+\}`\}/g, 'class="screen"')
    .replace(/class=\{`modal\$\{[^}]+\}`\}/g, 'class="modal"')
    .replace(/class=\{`tp\$\{[^}]+\}`\}/g, 'class="tp"')
    .replace(/class=\{`tb\$\{[^}]+\}`\}/g, 'class="tb"')
    .replace(/type="button"\s*/g, '')
    .replace(/\/>/g, '>')
    .replace(/<(\w+)([^>]*)><\/\1>/g, '<$1$2></$1>');
}

function regenerateMainArea(filePath, prefix, rankPrefix) {
  const src = fs.readFileSync(filePath, 'utf8');
  const baseName = path.basename(path.dirname(filePath));
  const mainComponentName = `${baseName}MainArea`;

  const contentMatch = src.match(
    /<div className="content" ref=\{contentRef\}>([\s\S]*?)<\/div>\s*(?:<div className=\{`modal|$)/
  );
  const modalMatch = src.match(
    /(<div className=\{`modal[\s\S]*<\/div>\s*)\n\s*<\/div>\s*\n\);/
  );

  if (!contentMatch) {
    console.log('Skip - no content block', filePath);
    return;
  }

  let screensHtml = jsxFragmentToHtml(contentMatch[1]);
  const modalsHtml = modalMatch ? jsxFragmentToHtml(modalMatch[1]) : '';

  const fullHtml = `<div class="main"><div class="content">${screensHtml}</div>${modalsHtml}</div>`;
  let jsx = htmlStringToJsx(fullHtml, { portalHandlers: true });

  if (jsx.startsWith('<div className="main">')) {
    jsx = jsx.replace(/^<div className="main">\n?/, '');
    jsx = jsx.replace(/\n<\/div>\s*$/, '');
  }

  const hasTopbar = !baseName.includes('Master');
  const topbarImport = hasTopbar
    ? "import { PortalTopbar } from '../PortalSidebar';\n"
    : '';
  const topbarBlock = hasTopbar
    ? `<PortalTopbar
      pageTitle={pageTitle}
      topbarUserId="${prefix}-topbar-user"
      sessionInfo={sessionInfo}
      rankPrefix="${rankPrefix}"
    />`
    : '';

  const out = `import React from 'react';
${topbarImport}
const ${mainComponentName} = ({ portalHandlers, contentRef, pageTitle, sessionInfo, handleRootClick }) => (
  <div className="main" onClick={handleRootClick}>
    ${topbarBlock}
    <div className="content" ref={contentRef}>
${jsx.split('\n').map((l) => '      ' + l).join('\n')}
    </div>
  </div>
);

export default ${mainComponentName};
`;

  fs.writeFileSync(filePath, out, 'utf8');
  console.log('Regenerated', filePath);
}

const meta = {
  ABOSPortal: { prefix: 'abos', rank: 'AB' },
  BosunPortal: { prefix: 'bosun', rank: 'Bosun' },
  CookStewardPortal: { prefix: 'cook', rank: 'Cook' },
  OilerWiperPortal: { prefix: 'oiler', rank: 'Oiler' },
  ETOPortal: { prefix: 'eto', rank: 'ETO' },
  SecondOfficerPortal: { prefix: 'so', rank: '2/O' },
  ThirdOfficerPortal: { prefix: 'to', rank: '3/O' },
  ThirdEngineerPortal: { prefix: 'te', rank: '3/E' },
  SecondEngineerPortal: { prefix: 'se', rank: '2/E' },
  ChiefEngineerPortal: { prefix: 'ce', rank: 'C/E' },
  ChiefOfficerPortal: { prefix: 'co', rank: 'C/O' },
  MasterPortal: { prefix: 'mp', rank: 'Master' }
};

const root = path.resolve(__dirname, '../src/pages/vessel/crewPortals/components');
for (const [dir, m] of Object.entries(meta)) {
  const f = path.join(root, dir, `${dir}MainArea.js`);
  if (fs.existsSync(f)) regenerateMainArea(f, m.prefix, m.rank);
}
