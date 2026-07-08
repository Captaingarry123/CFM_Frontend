const fs = require('fs');

const src = fs.readFileSync('src/pages/vessel/crewPortals/SecondEngineerPortal.js', 'utf8');
const portalMatch = src.match(/const SECOND_ENGINEER_PORTAL_HTML\s*=\s*`([\s\S]*?)`;/);
const portalHtml = portalMatch[1];
const navStart = portalHtml.indexOf('<div class="sb-section">');
const mainIdx = portalHtml.indexOf('<div class="main">');
console.log({ navStart, mainIdx, portalLen: portalHtml.length });
if (navStart >= 0 && mainIdx > navStart) {
  const sidebar = portalHtml.substring(navStart, mainIdx);
  console.log('sidebar excerpt:', sidebar.slice(0, 200));
}
