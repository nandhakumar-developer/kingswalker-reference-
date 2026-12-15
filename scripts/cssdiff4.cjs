const fs = require('fs');
const compiled = fs.readFileSync('.next/static/chunks/3bjco3t2nmqpu.css', 'utf8').replace(/^\uFEFF/, '');
const src = fs.readFileSync('app/globals.css', 'utf8').replace(/^\uFEFF/, '');

function parse(css, file) {
  const rules = []; let i = 0, buf = '', stack = [];
  while (i < css.length) {
    const c = css[i];
    if (c === '{') { stack.push(buf.trim()); buf = ''; i++; }
    else if (c === '}') {
      const body = buf.trim(); buf = ''; const ctx = stack.slice(0, -1); const last = stack.pop();
      if (last && !last.startsWith('@') && !ctx.some(s => s.startsWith('@layer'))) {
        const m = ctx.find(s => s.startsWith('@media'));
        rules.push({media: m ? m.replace(/\s+/g,'') : '', sel: last.replace(/\s+/g,' ').trim(), body, line: css.slice(0,i).split('\n').length});
      }
      i++;
    } else { buf += c; i++; }
  }
  return rules;
}
const normSel = s => s.replace(/::/g, ':').replace(/\s+/g,'').replace(/["']/g,'').replace(/\[aria-current=page\]/g,'[aria-current=page]').replace(/\[aria-current="page"\]/g,'[aria-current=page]');
const key = r => (r.media? r.media.replace(/\s+/g,'') + '|' : '') + normSel(r.sel);

function decls(body){ // returns map prop->value, expanding nothing
  const out = {}; let depth=0, cur='';
  const parts=[];
  for (const ch of body){ if(ch==='(')depth++; if(ch===')')depth--; if(ch===';'&&depth===0){parts.push(cur);cur='';} else cur+=ch; }
  if(cur.trim())parts.push(cur);
  for(const p of parts){ const idx=p.indexOf(':'); if(idx<0)continue; const prop=p.slice(0,idx).trim(); let val=p.slice(idx+1).trim();
    prop.split(',').forEach(()=>{});
    out[prop]=val; }
  return out;
}
function normVal(v){
  let s=v.toLowerCase().replace(/\s+/g,' ').trim();
  s=s.replace(/\b0px\b/g,'0').replace(/0\.(\d+)(s|ms)/g,'.$1$2').replace(/(\d+)ms\b/g,(m,n)=> (n/1000)+'s');
  s=s.replace(/#ffffff/g,'#fff').replace(/transparent/g,'0 0').replace(/white/g,'#fff');
  s=s.replace(/(^|\s)0 (\d)/g,'$1$2');
  return s;
}
const srcRules = parse(src);
const srcMap = new Map(); for (const r of srcRules) if(!srcMap.has(key(r))) srcMap.set(key(r), r);
const out=[];
for (const r of parse(compiled)) {
  const k = key(r); const s = srcMap.get(k); if (!s) continue;
  const cd = decls(r.body), sd = decls(s.body);
  const diffs=[];
  for (const p in cd){ if(!(p in sd)) diffs.push(' + '+p+': '+cd[p]); else if(normVal(cd[p])!==normVal(sd[p])) diffs.push(' ~ '+p+': source='+sd[p]+' | compiled='+cd[p]); }
  for (const p in sd) if(!(p in cd)) diffs.push(' - '+p);
  if(diffs.length) out.push('['+(r.media||'base')+'] '+r.sel+'   (source line '+s.line+')\n    '+diffs.join('\n    '));
}
console.log(out.join('\n'));
