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
      const body = buf.trim(); buf = ''; const ctx = stack.slice(0, -1); const last = stack.pop();
      if (last && !last.startsWith('@') && !ctx.some(s => s.startsWith('@layer'))) {
        const m = ctx.find(s => s.startsWith('@media'));
        rules.push([(m ? m.replace(/\s+/g,'') + '|' : '') + last.replace(/\s+/g,''), last.replace(/\s+/g,' ').trim(), body]);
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
for (const [k,s,v] of parse(compiled)) cMap.set(k, {sel:s, v:norm(v)});
for (const src of [head, theme]) for (const [k,s,v] of parse(src)) if (!hMap.has(k)) hMap.set(k, {sel:s, v:norm(v)});
const onlyC = [...cMap.keys()].filter(k => !hMap.has(k));
const changed = [...cMap.keys()].filter(k => hMap.has(k) && hMap.get(k).v !== cMap.get(k).v);
console.log('=== MISSING FROM SOURCE (' + onlyC.length + ')');
for (const k of onlyC) console.log(k + '\t' + cMap.get(k).sel + '\t' + cMap.get(k).v);
console.log('\n=== CHANGED (' + changed.length + ')');
for (const k of changed) console.log(k + '\n  compiled: ' + cMap.get(k).v + '\n  source  : ' + hMap.get(k).v);
