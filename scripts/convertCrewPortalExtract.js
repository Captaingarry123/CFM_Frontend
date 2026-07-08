/**
 * Shared HTML extraction helpers for portal conversion scripts.
 */
function extractHtmlConst(source, name) {
  const re = new RegExp(`const ${name}\\s*=\\s*\`([\\s\\S]*?)\`;`);
  const m = source.match(re);
  if (m) return m[1];

  if (name === 'SIDEBAR_NAV_HTML' || name === 'MAIN_AREA_HTML') {
    const portalMatch = source.match(/const (\w+_PORTAL_HTML)\s*=\s*`([\s\S]*?)`;/);
    if (!portalMatch) return null;
    const portalHtml = portalMatch[2];

    if (name === 'MAIN_AREA_HTML') {
      const mainMarkerMatch = source.match(/MAIN_START_MARKER\s*=\s*'([^']+)'/);
      const mainMarker = mainMarkerMatch ? mainMarkerMatch[1] : '<div class="main">';
      const idx = portalHtml.indexOf(mainMarker);
      let main = idx >= 0 ? portalHtml.substring(idx) : portalHtml;
      if (main.startsWith('<!--')) {
        const afterComment = main.indexOf('-->') + 3;
        main = main.slice(afterComment).trim();
      }
      return main;
    }

    if (name === 'SIDEBAR_NAV_HTML') {
      if (source.includes("lastIndexOf('</nav>'")) {
        const navStart = portalHtml.indexOf('<div class="sb-section">');
        const mainMarkerMatch = source.match(/MAIN_START_MARKER\s*=\s*'([^']+)'/);
        const mainIdx = mainMarkerMatch
          ? portalHtml.indexOf(mainMarkerMatch[1])
          : portalHtml.indexOf('<div class="main">');
        const navClose = mainIdx >= 0 ? portalHtml.lastIndexOf('</nav>', mainIdx) : -1;
        if (navStart >= 0 && navClose > navStart) {
          return portalHtml.substring(navStart, navClose);
        }
      }

      if (/\bNAV_START_MARKER\s*=/.test(source) && !/\bSB_NAV_START_MARKER\s*=/.test(source)) {
        const navMarkerMatch = source.match(/NAV_START_MARKER\s*=\s*'([^']+)'/);
        const mainMarkerMatch = source.match(/MAIN_START_MARKER\s*=\s*'([^']+)'/);
        const navStart = navMarkerMatch ? portalHtml.indexOf(navMarkerMatch[1]) : -1;
        const mainIdx = mainMarkerMatch ? portalHtml.indexOf(mainMarkerMatch[1]) : -1;
        const sbClose = mainIdx >= 0 ? portalHtml.lastIndexOf('</div>', mainIdx) : -1;
        let raw =
          navStart >= 0 && sbClose >= 0
            ? portalHtml.substring(navStart, sbClose)
            : '';
        return raw.replace(
          /<div class="ni([^"]*)"([^>]*)><i class="([^"]+)"><\/i>\s*([^<]*?)<\/div>/g,
          '<div class="ni$1"$2><i class="$3"></i><span>$4</span></div>'
        );
      }

      const navStart = portalHtml.indexOf('<div class="sb-section">');
      const mainIdx = portalHtml.indexOf('<div class="main">');
      if (source.includes('_sbCloseIdx')) {
        const sbClose = mainIdx >= 0 ? portalHtml.lastIndexOf('</div>', mainIdx) : -1;
        if (navStart >= 0 && sbClose > navStart) {
          return portalHtml.substring(navStart, sbClose);
        }
      }
      if (navStart >= 0 && mainIdx > navStart) {
        let raw = portalHtml.substring(navStart, mainIdx);
        return raw.replace(
          /<div class="sb-item([^"]*)"([^>]*)><i class="([^"]+)"><\/i>\s*([^<]*?)<\/div>/g,
          '<div class="sb-item$1"$2><i class="$3"></i><span>$4</span></div>'
        );
      }
    }
  }

  return null;
}


module.exports = { extractHtmlConst };