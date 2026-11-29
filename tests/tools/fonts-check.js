// Checks that the page's fonts are built in: every face loads, and the page asks no outside host for anything.
// Usage: node fonts-check.js /home/user/wonder-companion/wonder-companion/index.html
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const ext = [], errs = [];
  p.on('request', (r) => { const u = r.url(); if (/^https?:/i.test(u)) ext.push(u); });
  p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto('file://' + path.resolve(process.argv[2]) + '#fast');
  await p.waitForTimeout(1500);
  const faces = await p.evaluate(async () => {
    await Promise.all([...document.fonts].map((f) => f.load().catch(() => null)));
    await document.fonts.ready;
    return [...document.fonts].map((f) => `${f.family.replace(/["']/g, '')} ${f.weight} ${f.status}`);
  });
  console.log(faces.join('\n'));
  const want = ['Andika 400', 'Andika 700', 'Fredoka 500', 'Fredoka 600', 'Fredoka 700', 'Atkinson Hyperlegible 400', 'Atkinson Hyperlegible 700'];
  const missing = want.filter((w) => !faces.includes(w + ' loaded'));
  console.log('missing faces:', missing.length ? missing.join(', ') : 'none');
  console.log('outside requests:', ext.length, ext.slice(0, 5).join(' '));
  console.log('page errors:', errs.length, errs.slice(0, 3).join(' | '));
  const ok = !missing.length && !ext.length && !errs.length;
  console.log(ok ? 'FONTS PASS' : 'FONTS FAIL');
  await b.close();
  process.exit(ok ? 0 : 1);
})();
