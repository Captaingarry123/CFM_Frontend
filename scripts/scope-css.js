const fs = require('fs');
const path = require('path');

const srcPath = 'c:/Projects/Crewdex.co.au/Dexcentral/src/index.css';
const destPath = 'c:/Projects/Crewdex.co.au/Crewdex_Frontend/src/landing_page/landing.css';

// Ensure the directory exists
const destDir = path.dirname(destPath);
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

let css = fs.readFileSync(srcPath, 'utf8');

// Strip comments
css = css.replace(/\/\*[\s\S]*?\*\//g, '');

// Parse top-level CSS blocks using a brace-matching parser
function parseCSSRules(cssText) {
  const rules = [];
  let currentRule = '';
  let depth = 0;
  
  for (let i = 0; i < cssText.length; i++) {
    const char = cssText[i];
    currentRule += char;
    
    if (char === '{') {
      depth++;
    } else if (char === '}') {
      depth--;
      if (depth === 0) {
        rules.push(currentRule);
        currentRule = '';
      }
    }
  }
  
  if (currentRule.trim()) {
    rules.push(currentRule);
  }
  
  return rules;
}

const rawRules = parseCSSRules(css);
const processedRules = rawRules.map(rule => {
  const trimmed = rule.trim();
  if (!trimmed) return '';
  
  // Skip imports and keyframes
  if (trimmed.startsWith('@import') || trimmed.startsWith('@keyframes') || trimmed.startsWith('@-webkit-keyframes')) {
    return trimmed;
  }
  
  // Find the first {
  const braceIndex = trimmed.indexOf('{');
  if (braceIndex === -1) {
    // Standalone statements (e.g. invalid css or custom declarations)
    return trimmed;
  }
  
  const selectorPart = trimmed.substring(0, braceIndex);
  const bodyPart = trimmed.substring(braceIndex); // includes '{' and everything to '}'
  
  // Process selectors
  const selectors = selectorPart.split(',');
  const scopedSelectors = selectors.map(sel => {
    let s = sel.trim();
    if (!s) return '';
    if (s.startsWith('@')) return s; // E.g., @media (if any)
    
    if (s === '*') {
      return '.dexcentral-root *';
    }
    if (s === ':root') {
      return '.dexcentral-root';
    }
    
    // Replace body or html at the beginning of the selector
    if (s.startsWith('body')) {
      s = s.replace(/^body/, '.dexcentral-root');
    } else if (s.startsWith('html')) {
      s = s.replace(/^html/, '.dexcentral-root');
    } else {
      s = '.dexcentral-root ' + s;
    }
    return s;
  });
  
  return scopedSelectors.join(', ') + ' ' + bodyPart;
});

const result = processedRules.join('\n\n');
fs.writeFileSync(destPath, result, 'utf8');
console.log('Successfully scoped CSS to ' + destPath);
