#!/usr/bin/env node
// Teacher's-tablet demo: opens the local app as the teacher's tablet with a made-up class of 8 children and items waiting,
// and saves screenshots of what the teacher sees. Everything is made up and stored in a stand-in database in the page
// (the capabilities that only exist inside Claude are replaced by small stand-ins, copied from tests/smoke.js).
//
//   node tests/tools/teacher-demo.js [outdir]      (default outdir: /tmp/wonder-teacher-demo)
//
// It exits 1 on any page error. It prints, from the page's own DOM, what each screen shows.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { pathToFileURL } = require('url');

const outDir = path.resolve(process.argv[2] || '/tmp/wonder-teacher-demo');
fs.mkdirSync(outDir, { recursive: true });
const pageUrl = pathToFileURL(path.join(__dirname, '..', '..', 'wonder-companion', 'index.html')).href + '#fast';
const sha256 = (t) => crypto.createHash('sha256').update(t).digest('hex');

// ---- the made-up school ----
const CHILDREN = [['c_amira1', 'Amira'], ['c_ben001', 'Ben'], ['c_chloe1', 'Chloe'], ['c_dev001', 'Dev'], ['c_ella01', 'Ella'], ['c_femi01', 'Femi'], ['c_gabri1', 'Gabriel'], ['c_hana01', 'Hana']];
const CID = Object.fromEntries(CHILDREN.map(([c, n]) => [n, c]));
const NAMES = CHILDREN.map(([, n]) => n);
const SALT = 'a1b2c3d4e5f60718293a4b5c6d7e8f90'; // 32 hex characters
const SETTINGS = {
  dslName: 'Ms Rivers', dslContact: '01234 567890', area: 'York',
  pinSalt: SALT, pinHash: sha256(SALT + '2468'),
  schoolYear: { start: '2026-09-01', end: '2027-08-31' }, yearEnd: '08-31',
  topics: { death: true, illness: true, bodies: true, babies: true, war: true, family: true, religion: true, identity: true }
};

// a small book the way the smoke test makes one (the text says [HERO]; the page puts the child's name in when it shows the book)
function mk(title, subject) {
  const kinds = ['cover', 'story', 'story', 'lesson', 'story', 'lesson', 'story', 'story', 'lesson', 'story', 'story', 'answer', 'recap'];
  const moods = ['neutral', 'neutral', 'neutral', 'up', 'down', 'up', 'down', 'low', 'rising', 'triumph', 'warm', 'calm', 'calm'];
  return {
    title, subject, age_band: '7–9', learning_aim: 'Why the sky looks blue.', answer: 'Sunlight is all colours, and the air scatters blue light the most, so the sky looks blue.',
    lessons: [{ id: 'l1', title: 'Sunlight has many colours', fact: 'Sunlight looks white but is made of many colours.' }, { id: 'l2', title: 'Air scatters blue light', fact: 'Air scatters blue light more than red light.' }, { id: 'l3', title: 'We see the scattered light', fact: 'The scattered blue light reaches our eyes from all over the sky.' }],
    villain: { name: 'Grumbly Fog', type: 'fog', color: '#8a5cc2' },
    facts_to_check: ['Sunlight is a mix of colours.'], materials: [], needs_teacher: false, teacher_note: '',
    pages: kinds.map((k, i) => ({ kind: k, beat: 'b' + i, mood: moods[i], lesson: k === 'lesson' ? 'l' + (kinds.slice(0, i + 1).filter((x) => x === 'lesson').length) : null,
      text: i === 0 ? title + '! [HERO] is about to find out!' :  k === 'answer' ? 'Pip is pretend. The answer is real.' : '[HERO] looked up on page ' + i + '.',
      prompt: i === 1 ? 'What do you think?' : '', glow: null,
      scene: { setting: k === 'answer' ? 'plain' : ['sky', 'garden', 'riverbank'][i % 3], time: 'day', weather: 'clear', cast: k === 'answer' ? [{ who: 'bird', at: 'right', pose: 'fly' }] : [{ who: 'pip', at: 'left', pose: ['stand', 'cheer', 'point', 'laugh'][i % 4] }], props: [{ what: ['sun', 'cloud', 'kite', 'rainbow', 'globe', 'umbrella'][i % 6], at: 'centre' }], labels: k === 'lesson' ? [{ on: 'sun', text: 'the sun' }] : [], action: null } })),
    at_home: 'Look at the sky at noon and at sunset and draw both.', wonder_prompt: 'What else do you wonder?'
  };
}

const NOW = Date.now(), MIN = 60000;
const store = {};
for (const [cid, name] of CHILDREN) store[`children/${cid}`] = { name, age: '7–9', pronoun: 'they', status: 'active', cls: 'Robins', createdAt: Date.parse('2026-09-02T09:00:00') };
store['staff/settings'] = SETTINGS;
const pendingBook = (cid, id, title, question, subject, at) => { const book = mk(title, subject); book.question = question; store[`reviews/${cid}/items/${id}`] = { title, question, age: '7–9', createdAt: at, status: 'pending', subject, topicId: null, book }; };
const pendingQuestion = (cid, id, question, at) => { store[`reviews/${cid}/items/${id}`] = { kind: 'question', question, age: '7–9', createdAt: at, status: 'pending', reason: 'The AI did not check this question.' }; };
const summariseReviews = (st, cid) => { const rows = Object.entries(st).filter(([k]) => k.startsWith(`reviews/${cid}/items/`)).map(([, v]) => v); st[`reviews/${cid}`] = { pending: rows.filter((r) => r.status === 'pending').length, latestAt: Math.max(...rows.map((r) => r.createdAt)) }; };
pendingBook(CID.Amira, 'book-r1', 'Hungry Volcano', 'Why do volcanoes erupt?', 'earth', NOW - 50 * MIN);
pendingBook(CID.Ben, 'book-r2', 'Giant Footprints', 'How big were dinosaur feet?', 'past', NOW - 44 * MIN);
pendingBook(CID.Chloe, 'book-r3', 'Rainbow Rain', 'Why are rainbows curved?', 'earth', NOW - 37 * MIN);
pendingBook(CID.Dev, 'book-r4', 'Wandering Moon', 'Why does the moon follow our car?', 'space', NOW - 30 * MIN);
pendingBook(CID.Ella, 'book-r5', 'Copycat Camera', 'How does a camera remember a picture?', 'how', NOW - 22 * MIN);
pendingQuestion(CID.Femi, 'q-1', 'Can fish feel cold?', NOW - 15 * MIN);
pendingQuestion(CID.Gabriel, 'q-2', 'Why do cats purr?', NOW - 8 * MIN);
for (const cid of [CID.Amira, CID.Ben, CID.Chloe, CID.Dev, CID.Ella, CID.Femi, CID.Gabriel]) summariseReviews(store, cid);
store[`flags/${CID.Hana}/items/f-hamster`] = { tier: 'sensitive', category: 'death_grief', reason: 'A question about a pet dying.', question: 'Why did my hamster die?', age: '7–9', createdAt: NOW - 5 * MIN, status: 'new', source: 'local' };
store[`flags/${CID.Hana}`] = { count: 1, open: 1, latestAt: NOW - 5 * MIN, highest: 'sensitive' };
const shelf = (cid, id, title, question, subject, day) => { store[`shelves/${cid}/books/${id}`] = { book: mk(title, subject), question, createdAt: Date.parse(`2026-${day}T10:00:00`), lastPage: 0, reads: 1, mode: 'self', approved: true }; };
shelf(CID.Amira, 'b-a1', 'Pip and the Tall Tree', 'How do trees grow so tall?', 'nature', '10-06');
shelf(CID.Amira, 'b-a2', 'Salty Sea', 'Why is the sea salty?', 'earth', '11-03');
shelf(CID.Ben, 'b-b1', 'Bridge Builders', 'How do bridges stay up?', 'how', '10-20');
shelf(CID.Chloe, 'b-c1', 'Sleepy Bears', 'Why do bears sleep all winter?', 'nature', '11-10');

// ---- the stand-in db, user and sample (the same contracts as the smoke test's, cut down to what the teacher's tablet uses) ----
function installStubs() {
  const store = JSON.parse(JSON.stringify(window.__seed));
  const log = { sets: [], facts: [], gets: [] };
  window.__stub = { store, log };
  try { localStorage.setItem('wonder-tablet', '{"kind":"teacher"}'); } catch {}
  const snapOf = (p) => ({ id: p.split('/').pop(), exists: p in store, data: () => (p in store ? JSON.parse(JSON.stringify(store[p])) : undefined), metadata: {} });
  const docRef = (p) => ({ id: p.split('/').pop(), path: p,
    get: async () => { await new Promise((r) => setTimeout(r, 10)); return snapOf(p); },
    set: async (d) => { if (typeof d !== 'object' || Array.isArray(d)) throw { code: 'invalid_argument' }; log.sets.push(p); await new Promise((r) => setTimeout(r, 30)); store[p] = JSON.parse(JSON.stringify(d)); },
    update: async (d) => { if (!(p in store)) throw { code: 'invalid_argument', message: 'missing' }; await new Promise((r) => setTimeout(r, 20)); store[p] = { ...store[p], ...JSON.parse(JSON.stringify(d)) }; },
    delete: async () => { delete store[p]; },
    collection: (c) => colRef(p + '/' + c) });
  const colRef = (p) => ({ path: p, doc: (id) => docRef(p + '/' + (id || 'auto' + Math.random().toString(36).slice(2, 8))),
    get: async () => { log.gets.push(p); await new Promise((r) => setTimeout(r, 30)); const docs = Object.keys(store).filter((k) => k.startsWith(p + '/') && !k.slice(p.length + 1).includes('/')).map((k) => snapOf(k)); return { docs, size: docs.length, empty: !docs.length, metadata: {} }; } });
  const me = 'u_teacher';
  const sampleStub = { json: async (prompt) => {
    if (/checking the facts in a children's picture book/.test(prompt)) { // the teacher's fact check (a stand-in: it says every fact is right)
      log.facts.push(prompt);
      await new Promise((r) => setTimeout(r, 400));
      const ids = [...prompt.matchAll(/^(f\d+) \(page/gm)].map((m) => m[1]);
      return { checks: ids.map((id) => ({ id, verdict: 'right', reason: 'This matches what is known.' })) };
    }
    throw { code: 'unavailable', message: 'this demo has no live AI' };
  } };
  const downloadsStub = { save: async () => ({ status: 'saved' }) };
  window.claude = { use: async (name) => ({
    db: { collection: (p) => colRef(p), doc: (p) => docRef(p) },
    user: { id: async () => me, can: async (n) => (n === 'data.write' ? true : null), isOwner: async () => false, canEdit: async () => true, me: async () => ({ id: me }),
      profiles: async (ids) => Object.fromEntries([].concat(ids).map((i) => [i, { id: i, name: '', avatarUrl: '', color: '', email: null, isMe: i === me, guest: false, roles: null }])) },
    tts: null, dictation: null, sample: sampleStub, downloads: downloadsStub
  }[name] || null) };
}

(async () => {
  const errs = [];
  const note = (m) => console.log(m);
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  page.setDefaultTimeout(8000);
  page.on('pageerror', (e) => errs.push(`page error: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error' && !/fonts\.(googleapis|gstatic)\.com/.test(`${m.text()} ${m.location()?.url || ''}`)) errs.push(`console error: ${m.text()}`); });
  const outside = [];
  page.on('request', (r) => { if (!/^(file|data|blob|about):/.test(r.url())) outside.push(r.url()); });
  await page.addInitScript((s) => { window.__seed = s; }, store);
  await page.addInitScript(installStubs);
  await page.clock.install(); // the page's own 120-second timer can be fast-forwarded (the same timer, not a copy of it)
  const saved = [];
  const shot = async (name, fullPage, scroll) => {
    if (scroll) await page.evaluate(scroll); else await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);
    const f = path.join(outDir, name); await page.screenshot({ path: f, fullPage }); saved.push(f); note('saved ' + f);
  };
  // what the page itself shows (read from the DOM)
  const names = (sel) => page.evaluate(([s, all]) => { const t = [...document.querySelectorAll(s)].map((n) => n.innerText).join(' \n '); return all.filter((n) => new RegExp('(^|[^A-Za-z])' + n + '([^A-Za-z]|$)').test(t)); }, [sel, NAMES]);
  const inboxFacts = () => page.evaluate(() => ({
    button: document.querySelector('#teacherBtn')?.textContent, buttonHidden: document.querySelector('#teacherBtn')?.hidden, aria: document.querySelector('#teacherBtn')?.getAttribute('aria-label'),
    books: [...document.querySelectorAll('#bookList [data-book-review]')].map((n) => n.querySelector('.fwho')?.textContent + ': ' + n.querySelector('.bq')?.textContent),
    questions: [...document.querySelectorAll('#questionList .trow, #questionList article')].map((n) => n.innerText.replace(/\s+/g, ' ').trim()),
    alerts: [...document.querySelectorAll('#inbox [data-flag-id]')].map((n) => n.innerText.replace(/\s+/g, ' ').trim().slice(0, 90)),
    banners: [...document.querySelectorAll('#banners .banner, .banner')].filter((n) => n.offsetParent).map((n) => n.innerText.replace(/\s+/g, ' ').trim()),
    booksEmpty: document.querySelector('#booksEmpty')?.textContent || null
  }));

  await page.goto(pageUrl);
  await page.waitForSelector('#teacherBtn:not([hidden])');
  await page.waitForSelector('[data-book-review]');
  await page.waitForFunction(() => document.querySelectorAll('[data-report-row]').length > 0 && ![...document.querySelectorAll('[data-report-row]')].some((r) => r.dataset.state === 'loading'), null, { timeout: 15000 }).catch(() => note('note: the report rows were still loading'));
  await page.waitForTimeout(800);

  // 01: the viewport as the tablet first opens
  await shot('01-teacher-opens.png', false);
  // 02: the whole inbox
  const f2 = await inboxFacts();
  note('\n== 02 inbox ==');
  note('Teacher button: ' + JSON.stringify(f2.button));
  note('alerts: ' + JSON.stringify(f2.alerts));
  note('rows under "Books to check" (' + f2.books.length + '): ' + JSON.stringify(f2.books));
  note('rows under "Questions to read" (' + f2.questions.length + '): ' + JSON.stringify(f2.questions));
  note('class panel ("What your class is curious about") names: ' + JSON.stringify(await names('#curious')));
  note('Reports section names: ' + JSON.stringify(await names('#reports')));
  note('names anywhere on the inbox page: ' + JSON.stringify(await names('body')));
  note('keepsake section present: ' + (await page.locator('#keepsakes').count() ? 'yes (hidden=' + (await page.locator('#keepsakes').evaluate((n) => n.hidden)) + ')' : 'no'));
  await shot('02-inbox-full.png', true);

  // 03: open Amira's book to check
  await page.locator('[data-book-review="book-r1"] [data-act="open-book"]').click();
  await page.locator('#checkScreen').waitFor();
  await page.waitForFunction(() => document.querySelectorAll('#factList li[data-verdict]').length > 0, null, { timeout: 10000 }).catch(() => note('note: the fact check list did not appear'));
  await page.waitForTimeout(600);
  note('\n== 03 check screen ==');
  note('fact check rows: ' + (await page.locator('#factList li[data-verdict]').count()) + '; AI fact-check calls: ' + (await page.evaluate(() => window.__stub.log.facts.length)));
  await shot('03-check-book.png', true);

  // 04: the Reports section
  await page.locator('#checkBack').click(); await page.waitForSelector('[data-book-review]');
  await page.waitForFunction(() => ![...document.querySelectorAll('[data-report-row]')].some((r) => r.dataset.state === 'loading'), null, { timeout: 15000 }).catch(() => {});
  note('\n== 04 reports ==');
  const rep = await page.evaluate(() => [...document.querySelectorAll('[data-report-row]')].map((r) => r.querySelector('.fwho').textContent + ' [' + r.dataset.state + '] ' + (r.querySelector('.repn')?.textContent || '')));
  note('report rows: ' + JSON.stringify(rep));
  note('names in the Reports section: ' + JSON.stringify(await names('#reports')));
  await shot('04-reports.png', false, () => document.querySelector('#reports').scrollIntoView({ block: 'start' }));

  // 05: Set-up (the teacher's own tablet does not ask for the PIN to open Set-up)
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator('#setupOpen').click();
  const pinAsked = await page.locator('#pin1').count() === 0 && await page.locator('input[type="password"]').count();
  await page.locator('#classList').waitFor();
  await page.waitForSelector('[data-child-row]');
  note('\n== 05 set-up ==');
  note('Set-up asked for a PIN before opening: ' + (pinAsked ? 'yes' : 'no (the teacher\'s own tablet opens Set-up straight away)'));
  note('names in the children list: ' + JSON.stringify(await names('#classList')));
  await shot('05-setup-children.png', false, () => document.querySelector('#classList').previousElementSibling.scrollIntoView({ block: 'start' }));

  // 06: with the inbox open, a new book arrives; the page's own 120-second refresh runs
  await page.locator('#setupBack').click(); await page.waitForSelector('[data-book-review]');
  await page.waitForTimeout(500);
  const before = await inboxFacts();
  await page.evaluate(([cid, book]) => {
    const st = window.__stub.store, at = Date.now();
    st[`reviews/${cid}/items/book-r6`] = { title: 'Whispering Shell', question: 'Why can I hear the sea in a shell?', age: '7–9', createdAt: at, status: 'pending', subject: 'earth', topicId: null, book };
    const rows = Object.entries(st).filter(([k]) => k.startsWith(`reviews/${cid}/items/`)).map(([, v]) => v);
    st[`reviews/${cid}`] = { pending: rows.filter((r) => r.status === 'pending').length, latestAt: Math.max(...rows.map((r) => r.createdAt)) };
  }, [CID.Gabriel, Object.assign(mk('Whispering Shell', 'earth'), { question: 'Why can I hear the sea in a shell?' })]);
  await page.clock.fastForward(120000); // the interval in the page (Teacher.refresh) fires
  await page.waitForTimeout(1500);
  const after = await inboxFacts();
  note('\n== 06 new book while the inbox is open ==');
  note('Teacher button before: ' + JSON.stringify(before.button) + '  after: ' + JSON.stringify(after.button) + '  (aria: ' + after.aria + ')');
  note('Teacher button visible on screen: ' + (await page.locator('#teacherBtn').isVisible()));
  note('banners showing: ' + JSON.stringify(after.banners));
  note('rows under "Books to check" before ' + before.books.length + ', after ' + after.books.length + ': ' + JSON.stringify(after.books));
  note('Gabriel\'s "Whispering Shell" in the open inbox list: ' + after.books.some((b) => /Whispering Shell|hear the sea/.test(b)));
  await shot('06-new-book-while-open.png', true);

  // 07: leave the inbox and open it again
  await page.locator('#teacherBack').click(); await page.locator('#q').waitFor();
  note('\n== 07 reopened ==');
  note('On the Ask screen the Teacher button shows: ' + JSON.stringify(await page.locator('#teacherBtn').textContent()));
  await shot('07a-ask-screen.png', false);
  await page.locator('#teacherBtn').click();
  await page.waitForSelector('[data-book-review]');
  await page.waitForFunction(() => ![...document.querySelectorAll('[data-report-row]')].some((r) => r.dataset.state === 'loading'), null, { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(600);
  const f7 = await inboxFacts();
  note('rows under "Books to check" (' + f7.books.length + '): ' + JSON.stringify(f7.books));
  note('Gabriel\'s "Whispering Shell" in the reopened inbox: ' + f7.books.some((b) => /Whispering Shell|hear the sea/.test(b)));
  note('Teacher button: ' + JSON.stringify(f7.button));
  await shot('07-inbox-reopened.png', true);

  note('\nrequests outside the file: ' + (outside.length ? JSON.stringify(outside) : 'none'));
  await browser.close();
  const want = ['01-teacher-opens.png', '02-inbox-full.png', '03-check-book.png', '04-reports.png', '05-setup-children.png', '06-new-book-while-open.png', '07-inbox-reopened.png'];
  const missing = want.filter((f) => !fs.existsSync(path.join(outDir, f)));
  if (missing.length) errs.push('missing screenshots: ' + missing.join(', '));
  if (outside.length) errs.push('the page made outside requests: ' + outside.join(', '));
  if (errs.length) { console.error('\nFAIL\n' + errs.join('\n')); process.exit(1); }
  console.log('\nDONE: 7 screenshots in ' + outDir + ', no page errors');
})().catch((e) => { console.error('FAIL: ' + (e && e.stack || e)); process.exit(1); });
