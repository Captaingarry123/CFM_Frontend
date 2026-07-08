const fs = require('fs');
const { extractHtmlConst } = require('./convertCrewPortalExtract.js');
const { extractSidebarNavItems } = require('./htmlStringToJsx.js');

const file = process.argv[2];
const src = fs.readFileSync(file, 'utf8');

// debug inline
const portalMatch = src.match(/const (\w+_PORTAL_HTML)\s*=\s*`([\s\S]*?)`;/);
console.log('portalMatch', !!portalMatch, portalMatch?.[1]);
const portalHtml = portalMatch?.[2];
const navStart = portalHtml?.indexOf('<div class="sb-section">');
const mainIdx = portalHtml?.indexOf('<div class="main">');
console.log({ navStart, mainIdx });
console.log('includes nav close', src.includes("lastIndexOf('</nav>'"));
console.log('includes NAV_START', src.includes('NAV_START_MARKER'));

const sidebar = extractHtmlConst(src, 'SIDEBAR_NAV_HTML');
const main = extractHtmlConst(src, 'MAIN_AREA_HTML');
console.log('sidebar', sidebar?.length, 'main', main?.length);
if (sidebar) {
  const sections = extractSidebarNavItems(sidebar);
  console.log('sections', sections.length);
  fs.writeFileSync(file + '.sections.json', JSON.stringify(sections, null, 2));
}
