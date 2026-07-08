const fs = require('fs');

const src = fs.readFileSync('src/pages/vessel/crewPortals/MasterPortal.js', 'utf8');
const portalMatch = src.match(/const (\w+_PORTAL_HTML)\s*=\s*`([\s\S]*?)`;/);
const portalHtml = portalMatch[2];
const navMarkerMatch = src.match(/NAV_START_MARKER\s*=\s*'([^']+)'/);
const mainMarkerMatch = src.match(/MAIN_START_MARKER\s*=\s*'([^']+)'/);
console.log('markers', navMarkerMatch?.[1], mainMarkerMatch?.[1]);
const navStart = navMarkerMatch ? portalHtml.indexOf(navMarkerMatch[1]) : -1;
const mainIdx = mainMarkerMatch ? portalHtml.indexOf(mainMarkerMatch[1]) : -1;
console.log({ navStart, mainIdx });
const sbClose = mainIdx >= 0 ? portalHtml.lastIndexOf('</div>', mainIdx) : -1;
console.log({ sbClose, rawLen: sbClose - navStart });
