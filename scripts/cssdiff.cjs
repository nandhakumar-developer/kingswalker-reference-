const fs = require('fs');
const compiled = fs.readFileSync('.next/static/chunks/3bjco3t2nmqpu.css', 'utf8').replace(/^\uFEFF/, '');
const head = fs.readFileSync('C:/Users/User/AppData/Local/Temp/opencode/head.css', 'utf8').replace(/^\uFEFF/, '');
const theme = fs.readFileSync('app/theme.css', 'utf8');

function parse(css) {
  const rules = []; let i = 0, buf = '', stack = [];
  while (i < css.length) {
    const c = css[i];
    if (c === '{') { stack.push(buf.trim()); buf = ''; i++; }
    else if (c === '}') {
      const body = buf.trim(); buf = '';
      const ctx = stack.slice(0, -1); const last = stack.pop();
      if (last && !last.startsWith('@') && !ctx.some(s => s.startsWith('@layer'))) {
        const m = ctx.find(s => s.startsWith('@media'));
        rules.push([(m ? m + ' | ' : '') + last.replace(/\s+/g, ' ').trim(), body]);
      }
      i++;
    } else { buf += c; i++; }
  }
  return rules;
}
function norm(body) {
  const parts = []; let depth = 0, cur = '';
  for (const ch of body) {
    if (ch === '(') depth++; if (ch === ')') depth--;
    if (ch === ';' && depth === 0) { parts.push(cur.trim()); cur = ''; } else cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  return [...new Set(parts.map(p => p.replace(/\s+/g, ' ')))].sort().join('; ');
}
const cMap = new Map(), hMap = new Map();
for (const [k, v] of parse(compiled)) cMap.set(k, norm(v));
for (const src of [head, theme]) for (const [k, v] of parse(src)) if (!hMap.has(k)) hMap.set(k, norm(v));
const onlyC = [...cMap.keys()].filter(k => !hMap.has(k));
const changed = [...cMap.keys()].filter(k => hMap.has(k) && hMap.get(k) !== cMap.get(k));
console.log('=== ONLY IN COMPILED (user additions + mine)');
for (const k of onlyC) console.log('• ' + k + '  =>  ' + cMap.get(k));
console.log('\n=== CHANGED vs baseline');
for (const k of changed) console.log('• ' + k + '\n   compiled: ' + cMap.get(k) + '\n   head    : ' + hMap.get(k));
