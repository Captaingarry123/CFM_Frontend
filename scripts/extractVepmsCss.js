const fs = require('fs');

const htmlPath = 'c:/Users/karti/Downloads/crewdex_equipment_tree_v34.html';
const outPath = new URL('../src/pages/vessel/VesselEquipmentPMS.css', import.meta.url);

const html = fs.readFileSync(htmlPath, 'utf8');
const m = html.match(/<style>([\s\S]*?)<\/style>/);
if (!m) throw new Error('no style');
let css = m[1];

css = css.replace(/^\*\{margin:0;padding:0;box-sizing:border-box;\}/m, '');
css = css.replace(/^:root\{([^}]+)\}/m, (_, vars) => `.vepms-equipment{${vars}}`);
css = css.replace(/^\*\{box-sizing:border-box;\}/m, '');
css = css.replace(/^body\{([^}]+)\}/m, (_, b) => `.vepms-equipment{${b}}`);

const header = '.vepms-equipment,.vepms-equipment *{box-sizing:border-box;}\n';
const scoped = css.replace(/^([.#][a-zA-Z0-9_\-.:*\[\], #>+~]+)\{/gm, '.vepms-equipment $1{');

fs.writeFileSync(outPath, header + scoped);
console.log('Wrote', outPath.pathname, scoped.length);
