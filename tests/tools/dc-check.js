// Static check for a Design canvas folder: node dc-check.js <root>
// Checks project/canvas.json and every project/*.dc.html against the format's silent-failure rules.
const fs = require('fs'), path = require('path');
const root = process.argv[2], proj = path.join(root, 'project');
const problems = [];
const bad = (f, m) => problems.push(`${f}: ${m}`);
let idx;
try { idx = JSON.parse(fs.readFileSync(path.join(proj, 'canvas.json'), 'utf8')); } catch (e) { bad('canvas.json', 'missing or not JSON: ' + e.message); }
const files = fs.readdirSync(proj).filter((f) => f.endsWith('.dc.html'));
if (idx) {
  if (idx.v !== 3) bad('canvas.json', 'v is not 3');
  if (!idx.createdOnFiles || idx.createdOnFiles.v !== 1 || !idx.createdOnFiles.at) bad('canvas.json', 'createdOnFiles missing');
  if (!idx.title) bad('canvas.json', 'no title');
  const keys = Object.keys(idx.boards || {});
  for (const f of files) { if (!keys.includes(f)) bad('canvas.json', `boards has no entry for ${f}`); if (!(idx.order || []).includes(f)) bad('canvas.json', `order lacks ${f}`); }
  for (const k of keys) { if (!files.includes(k)) bad('canvas.json', `board ${k} has no file`); const b = idx.boards[k]; for (const n of ['x', 'y', 'w', 'h']) if (typeof b[n] !== 'number') bad('canvas.json', `${k} has no ${n}`); }
  if (!keys.includes('Main.dc.html')) bad('canvas.json', 'no Main.dc.html');
  // frames must not overlap
  const fr = keys.map((k) => ({ k, ...idx.boards[k] }));
  for (let i = 0; i < fr.length; i++) for (let j = i + 1; j < fr.length; j++) { const a = fr[i], c = fr[j]; if (a.x < c.x + c.w && c.x < a.x + a.w && a.y < c.y + c.h && c.y < a.y + a.h) bad('canvas.json', `${a.k} overlaps ${c.k}`); }
}
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
for (const f of files) {
  const s = fs.readFileSync(path.join(proj, f), 'utf8');
  if (!s.startsWith('<!doctype html>')) bad(f, 'does not start with <!doctype html>');
  if (!s.includes('<script src="./support.js"></script>')) bad(f, 'support.js head line missing or changed');
  for (const need of ['<meta charset="utf-8">', '<title>', '<x-dc>', '</x-dc>', '<helmet>', 'data-dc-script', 'class Component extends DCLogic', 'renderVals()']) if (!s.includes(need)) bad(f, `missing ${need}`);
  for (const ban of [/innerHTML/, /appendChild/, /<iframe/i, /<object/i, /<embed/i, /data:[a-z]+\/[a-z0-9.+-]+;base64/i, /window\.[A-Za-z_$]+\s*=/, /addEventListener\(\s*['"]keydown/]) if (ban.test(s)) bad(f, `forbidden: ${ban}`);
  if (/\p{Extended_Pictographic}/u.test(s)) bad(f, 'contains an emoji');
  // holes are dotted lookups or literals only
  for (const m of s.matchAll(/\{\{\s*([^}]*?)\s*\}\}/g)) {
    const h = m[1];
    if (!/^([A-Za-z_$][\w$]*(\.[\w$]+)*|true|false|null|-?\d+(\.\d+)?|'[^']*'|"[^"]*")$/.test(h)) bad(f, `hole is not a plain lookup: {{${h}}}`);
  }
  // data-props must be single-quoted JSON with $preview
  const dp = s.match(/data-props='([^']*)'/);
  if (!dp) bad(f, "no single-quoted data-props"); else {
    try { const j = JSON.parse(dp[1].replace(/&#39;/g, "'").replace(/&amp;/g, '&')); if (!j.$preview || !j.$preview.width) bad(f, 'data-props has no $preview'); else if (idx && idx.boards[f] && (j.$preview.width !== idx.boards[f].w || j.$preview.height !== idx.boards[f].h)) bad(f, `$preview ${j.$preview.width}x${j.$preview.height} differs from frame ${idx.boards[f].w}x${idx.boards[f].h}`); } catch (e) { bad(f, 'data-props is not JSON: ' + e.message); }
  }
  // the class body parses as JavaScript
  const sm = s.match(/<script type="text\/x-dc" data-dc-script[^>]*>([\s\S]*?)<\/script>/);
  if (sm) { try { new (require('vm').Script)(sm[1]); /* compiles only; never runs */ } catch (e) { bad(f, 'logic script does not parse: ' + e.message); } }
  // tag balance inside <x-dc> (SVG self-closing tags allowed)
  const body = (s.split('<x-dc>')[1] || '').split('</x-dc>')[0].replace(/<style[\s\S]*?<\/style>/g, '').replace(/<!--[\s\S]*?-->/g, '');
  const stack = [];
  for (const m of body.matchAll(/<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>/g)) {
    const [, close, tag, attrs, self] = m; const t = tag.toLowerCase();
    if (!close && /\s[\w:-]+=[^"'\s>]/.test(attrs)) bad(f, `unquoted attribute in <${tag}${attrs.slice(0, 60)}>`);
    if (self || (!close && VOID.has(t))) continue;
    if (!close) stack.push(t); else { const top = stack.pop(); if (top !== t) { bad(f, `tag mismatch: </${t}> closes <${top}>`); break; } }
  }
  if (stack.length) bad(f, `unclosed tags: ${stack.slice(-5).join(', ')}`);
  // accessibility basics
  for (const m of s.matchAll(/<(div|span)[^>]*\sonClick=/g)) bad(f, `onClick on a <${m[1]}> (use a <button>)`);
  for (const m of s.matchAll(/<button((?:[^>"']|"[^"]*"|'[^']*')*)>\s*<svg/g)) if (!/aria-label=/.test(m[1])) bad(f, 'icon-only button without aria-label');
  if (!/prefers-reduced-motion/.test(s) && /@keyframes/.test(s)) bad(f, 'has animation but no prefers-reduced-motion rule');
}
console.log(`checked ${files.length} artboards`);
if (problems.length) { console.log(problems.join('\n')); console.log('DC FAIL'); process.exit(1); }
console.log('DC PASS');
