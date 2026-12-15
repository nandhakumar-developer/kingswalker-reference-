const fs = require('fs');
const compiled = fs.readFileSync('.next/static/chunks/3bjco3t2nmqpu.css', 'utf8').replace(/^\uFEFF/, '');
const src = fs.readFileSync('app/globals.css', 'utf8').replace(/^\uFEFF/, '') + '\n' + fs.readFileSync('app/theme.css','utf8');

function parse(css) {
  const rules = []; let i = 0, buf = '', stack = [];
  while (i < css.length) {
    const c = css[i];
    if (c === '{') { stack.push(buf.trim()); buf = ''; i++; }
    else if (c === '}') {
      const body = buf.trim(); buf = ''; const ctx = stack.slice(0, -1); const last = stack.pop();
      if (last && !last.startsWith('@') && !ctx.some(s => s.startsWith('@layer'))) {
        const m = ctx.find(s => s.startsWith('@media'));
        rules.push({media: m ? m.replace(/\s+/g,'') : '', sel: last.replace(/\s+/g,' ').trim(), body});
      }
      i++;
    } else { buf += c; i++; }
  }
  return rules;
}
const k = r => (r.media ? r.media + '|' : '') + r.sel.replace(/\s+/g,'').replace(/["']/g,'');
const srules = parse(src);
const sset = new Set(srules.map(k));
const cr = parse(compiled);
const missing = cr.filter(r => !sset.has(k(r)));
console.log('MISSING RULES: ' + missing.length);
for (const r of missing) console.log('[' + (r.media||'base') + '] ' + r.sel + ' { ' + r.body + ' }');
