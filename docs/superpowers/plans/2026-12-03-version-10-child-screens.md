# Version 10: the child's simpler screens — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
> In this project the orchestrator runs it: each task goes to the `engineer`, then the `reviewer`, then the orchestrator's own checks (CLAUDE.md).

**Goal:** A new approved book fills the child's screen; reading is a full-screen picture with subtitles and one speaker
button; lessons sit inside the story; the book ends with "What if…?" and a free choice.

**Architecture:** Everything is in the one page `wonder-companion/index.html` (approach 1: rework the existing reader).
Books keep their stored shape; a `format` mark tells new books from older ones. Checks live in `tests/smoke.js` as new
parts `v10Book`, `v10Reader`, `v10Picture`, `v10Ending`, `v10Home`, `v10Teacher`, plus updates to parts that assert
removed controls.

**Tech Stack:** plain HTML/CSS/JS in one file; Playwright smoke test (Node); stand-in `db`/`user`/`tts`/`sample`/`downloads`.

**Spec:** `docs/superpowers/specs/2026-12-03-version-10-child-screens-design.md` (read it whole first). Approved mockup
files and screenshots: `docs/superpowers/specs/2026-12-03-version-10-mockup/` (open the `.jpg` files).

## Global Constraints
Copied from the design; every task's brief carries them.
- Screening code byte-identical; the counts stay 264/264, 538/538, over-hold 10/129 and 23/110 with 0 to risk, worry net
  4779/4779. Every question still reaches a teacher.
- The child's name never reaches the AI; `[HERO]` in stored text; the name goes in only when shown or spoken.
- AI text is set only with `textContent`. No outside requests (`fonts-check` must pass).
- Browser storage on a tablet: today's four keys (`wonder-tablet`, `wonder-pin-tries`, `wonder-alerts-pending`,
  `wonder-showing`) plus `wonder-voice`, holding only "on" or "off".
- New class names are prefixed `v10-` or scoped to their own container; no shared class with the teacher's screens.
- Touch targets at least 44 px; text contrast at least 4.5:1 in light and dark mode; reduced motion respected; works at
  phone width and in landscape.
- UK spelling; no emoji; made-up names only in tests and screenshots.
- `#fast` keeps tests quick: `HOME_CHECK_MS` 30000 (500 under `#fast`), `GOODBYE_MS` 8000 (400 under `#fast`); test
  hooks only under `#test`/`#fast`.
- Exact copy: "Your new book", "Not now", "Tell a grown-up", "Voice on", "Voice off", "Home", "Ask another question",
  "All done for now", "Off you go, <name>!", "Your book is in your library.", "Your teacher is checking your book.",
  "Open your new book: <title>" (the open target's label).

## Review Focus
The failure modes most likely to bite a child that no task's main tests reach; each has a test in the named task.
1. A child is typing when the shelf finishes loading after first paint: no takeover, words kept (Task 5).
2. A teacher presses Undo after the book filled a child's screen: the next check shows the usual Home, no error (Task 5).
3. A tablet with no voice at all: no speaker button, no read-aloud attempt on the cover or goodbye, no error (Task 2).
4. A long older page (100 words) on a phone in landscape (844×390): strip ≤ 45%, words reachable, cast visible (Task 3).
5. Keyboard only on the full-screen book: Tab reaches Not now, Tell a grown-up, the speaker and the book; Enter opens it (Task 5).

---

### Task 1: The book's words: format mark, prompt, sample book, fact check

**Files:**
- Modify: `wonder-companion/index.html` — `BANDS` (~2268), `DEMO` (~2273–2326), `buildPrompt` (~2328–2404),
  `validBook` (~2502–2560), `start()` where the AI book is first accepted (~4150), `factList`/`factPrompt` (~5062–5075)
- Test: `tests/smoke.js` — new part `v10Book`, added to `ALL_PARTS`

**Interfaces:**
- Produces: `book.format === "subtitles"` on books written by the new prompt; `isSubtitled(book): boolean`;
  `BANDS[band].words` = 15 / 25 / 40 and new `BANDS[band].max` = 20 / 35 / 55 for "4–6" / "7–9" / "10–11";
  `DEMO.format === "subtitles"`.

- [ ] **Step 1: Write the failing part `v10Book`.** Using the stand-in `sample` capture that `writeABook` uses:
  - the prompt for 7–9 contains "about 25 words" and "never more than 35"; 4–6 "about 15"/"20"; 10–11 "about 40"/"55";
  - the prompt contains "In the real world", "What if", "You could", and the words telling the AI never to write that
    Pip is pretend; it contains no sentence the AI is asked to copy that says "Pip is pretend";
  - after a stand-in AI book is accepted on a child's tablet, the stored review's book has `format: "subtitles"`; after
    a teacher approves it, the child's shelf copy still has it (so `validBook` keeps it);
  - a seeded older book (no `format`) still has none after approval;
  - `DEMO`: every page's `text` has at most 35 words; `answer` starts "In the real world"; `wonder_prompt` starts
    "What if"; `at_home` starts "You could"; no string in it contains "Pip is pretend";
  - a stand-in AI book with no answer page and no `wonder_prompt`: the built answer page has no "Pip is pretend" and the
    stand-in `wonder_prompt` starts "What if";
  - the teacher's fact-check prompt for a marked book lists "Lesson 1"–"Lesson 3" each with its lesson page's words and
    the lesson's fact, lists "The answer", has no "The recap", and says the last page's question is imagination, not a
    fact; for an older book the list is as today (has "The recap").
- [ ] **Step 2: Run it and see it fail.** `SMOKE_ONLY=v10Book node tests/smoke.js` → FAIL.
- [ ] **Step 3: Implement.** Prompt rules exactly as the design's "The book prompt" section; stamp `format` once in
  `start()` right after `validBook` accepts the AI's book (covers the child's tablet and the teacher's gentle version);
  `validBook` copies `format` through when it equals "subtitles"; rewrite `DEMO` as the design's "The sample book"
  section (keep every scene; page 3's words as given there); `factList` as the design's "The teacher's side".
- [ ] **Step 4: Update older parts** that assert the old `DEMO` words or prompt wording (likely `everyPage`,
  `avatarHero`, `writeABook`, `oddNames`, `teacherTablet`); keep what they test, change only the expected words.
- [ ] **Step 5: Run.** `SMOKE_ONLY=v10Book,everyPage,avatarHero,writeABook,oddNames,nameGuard,teacherTablet node tests/smoke.js` → PASS.
- [ ] **Step 6: Commit** `V10 Task 1: book format mark, new prompt, sample book, fact check items`.

### Task 2: The reader: subtitle strip, corner buttons, one speaker

**Files:**
- Modify: `wonder-companion/index.html` — reader CSS, `buildShell` (~4404), `buildLeaf` (~4346), `startReading`
  (~4448), `setMode`/`pageFlow` (~4461), `wordTap` (~4383), the header and footer while `state.step === "read"`
- Test: `tests/smoke.js` — new part `v10Reader`

**Interfaces:**
- Consumes: `isSubtitled(book)` (Task 1).
- Produces: `hasVoice(): boolean` (Claude's `tts` or the Version 9 device voice is usable); `voiceOn(): boolean`
  (`wonder-voice` absent or "on"); `setVoice(on: boolean): void` (writes "on"/"off", stops or starts reading);
  `R.mode` = `voiceOn() && hasVoice() ? "with" : "self"` ("to" is never used); `leaveBook(): void` (the reader's Home:
  `renderAsk("")` on every kind of tablet, so the teacher lands on their Home with "Back to the inbox"; Task 5 adds
  "not now"); `stripWords(book, idx): string` (the words the child sees on page `idx`, used by the reader and, in
  Task 6, the keepsake); ids `#v10Strip`, `#v10HomeBtn`, `#v10Tell`, `#v10Voice` (`aria-pressed`); kept: `#page`,
  `#leafwrap`, `#prevBtn`, `#nextBtn`, `.dot`, `.w` word spans.
- `stripWords` by page kind: story → page text; lesson → page text, plus `" " + lesson.fact` when `!isSubtitled(book)`;
  answer → `book.answer`; recap → `book.wonder_prompt`; cover → title.

- [ ] **Step 1: Write the failing part `v10Reader`** (child tablet, the sample book, 1280×800 unless said):
  - in the reader there are none of `#modeSeg`, `#moreBtn`, `#againBtn`, `#speedBtn`, `#talkBtn`, `#stopVoice`, `.rbar`,
    `#toShelf`, `.replay`, `.ribbon`, `.fact`, `#answerLine`, `#recapList`, `.athome`, `.talk`; the app header and
    `.foot` are not visible;
  - `#v10Strip`, `#v10HomeBtn`, `#v10Tell` visible, each control ≥ 44 px; `#prevBtn`/`#nextBtn` ≥ 56 px (≥ 44 px at 390×844);
  - `#v10Voice` starts `aria-pressed="true"` with "Voice on"; with stand-in `tts`, opening a page speaks its strip words
    and a `.w` gets the reading mark; 3 s later the page has not turned;
  - clicking `#v10Voice` → "Voice off", `aria-pressed="false"`, the voice stops, turning a page speaks nothing;
    `localStorage['wonder-voice'] === 'off'`; after a reload it is still off; clicking again reads the current page from
    its first word;
  - with the voice off, tapping a word speaks that word;
  - no `tts` and no `speechSynthesis` (Review Focus 3): `#v10Voice` absent, words shown, no page error;
  - an older seeded book's lesson page: strip text = page text + its lesson's fact; the sample's lesson page: page text only;
  - page 11 strip text = `book.answer`; an older book whose page 11 text starts "Pip is pretend" shows no "Pip is pretend";
  - page 12 strip text = `book.wonder_prompt`;
  - the strip text is at least 60% of the strip's width at 390 and 1280 px (replaces `lessonBox`'s width check).
- [ ] **Step 2: Run it and see it fail.** `SMOKE_ONLY=v10Reader node tests/smoke.js` → FAIL.
- [ ] **Step 3: Implement** to the mockup `V10Read.jpg`/`V10ReadPhone.jpg` and the design's sections 3–5. Today's "Read
  with me" timing, captions and the Version 9 device-voice rules are reused as they are.
- [ ] **Step 4: Update older parts** that drive removed controls, keeping the behaviour each one tests (resuming, swipe,
  keyboard, caption timing, device-voice rules, contrast, reduced motion, phone width, the name in speech): likely
  `defaultsAndModes`, `readWithMe`, `hearAgain`, `accountAndVoice`, `deviceVoice`, `lessonBox`, `homeAndLibrary`
  (reader-bar checks), `everyPage`, `writeABook`, `lateAndRefused`, `sharedTablet`, `phone`, `darkMode` (strip text and
  the lit word ≥ 4.5:1), `reducedMotion`, `resuming`, `avatarHero`, `vanishingBooks`. A part whose whole subject is gone
  (the mode buttons, the "More" menu) is replaced by the matching `v10Reader` check; say which in the commit message.
- [ ] **Step 5: Run.** The full smoke test `node tests/smoke.js` (15-minute timeout) → PASS; `node tests/tools/fonts-check.js wonder-companion/index.html` → FONTS PASS.
- [ ] **Step 6: Commit** `V10 Task 2: the reader: subtitle strip, corners, one speaker`.

### Task 3: The picture fills the screen; the words never hide it

**Files:**
- Modify: `wonder-companion/index.html` — reader CSS, the scene's `svg.scene` sizing (`sceneSvg`, viewBox `0 0 800 600`)
  and placement, the strip's sizing rules
- Test: `tests/smoke.js` — new part `v10Picture`

**Interfaces:**
- Consumes: `#v10Strip`, `#page svg.scene`, `g.cast[data-who]`, `g.prop[data-prop]`, `g.lbl[data-for]`, `.glowpool`,
  `#page[data-cast]`, `#page[data-props]`.

- [ ] **Step 1: Write the failing part `v10Picture`.** For every page of the sample book, and for a seeded older book with
  one 100-word page, at 1280×800, 1024×768, 390×844 and 844×390:
  - the scene covers the whole viewport (no bars: its box ≥ the viewport on both axes, ±1 px);
  - every drawn cast member, every prop the page's words name, every label and the glow item lie inside the viewport and
    above the strip's top (±4 px);
  - the strip is at most 45% of the viewport's height; when its words are longer than it, it scrolls (`overflow-y` auto,
    `scrollHeight > clientHeight`) and its font size is not below the builder's minimum; no word is cut off;
  - Review Focus 4: the 100-word page at 844×390 passes all of the above;
  - screenshots `v10-picture-<w>x<h>-p<n>.png` for pages 0, 3, 11, 12, light and dark.
- [ ] **Step 2: Run it and see it fail.** `SMOKE_ONLY=v10Picture node tests/smoke.js` → FAIL.
- [ ] **Step 3: Implement.** How the scene fills and keeps its cast above the strip is the builder's call (placement,
  cropping, focal point); the art itself stays as drawn.
- [ ] **Step 4: Run.** `SMOKE_ONLY=v10Picture,v10Reader,everyPage,avatarHero,phone,darkMode,reducedMotion node tests/smoke.js` → PASS; look at the screenshots.
- [ ] **Step 5: Commit** `V10 Task 3: the picture fills the screen; the strip never hides it`.

### Task 4: The end of the book: "What if…?", the goodbye, no reflection or note

**Files:**
- Modify: `wonder-companion/index.html` — the recap branch of `buildLeaf`, `showPage` (store the end), remove
  `renderReflect`/`renderNote` (~4507–4560) and their buttons, `setStep` comment, new `renderGoodbye`
- Test: `tests/smoke.js` — new part `v10Ending`; retire `reflectAndNote`

**Interfaces:**
- Consumes: `#v10Strip`, `voiceOn()`, `hasVoice()`, `heroBook` (Task 2 and today).
- Produces: shelf state `ended: true`, stored (`{ now: true }`) the first time the last page shows; `hasEnded(st): boolean`
  = `st.ended === true || st.reads > 0 || st.finished === true`; `let notNow = false` (module level); `askAnother(): void`
  (sets `notNow`, shows the usual Home with `#q` focused and empty); `renderGoodbye(): void`; ids `#askAnother`,
  `#allDone`, `#v10Goodbye`; `GOODBYE_MS`.

- [ ] **Step 1: Write the failing part `v10Ending`:**
  - the sample's last page: strip = `wonder_prompt`; `#askAnother` and `#allDone` visible, each ≥ 64 px tall; no
    `#toReflect`, `#readAgain`;
  - `#askAnother` → Home with `#q` focused and empty;
  - `#allDone` → `#v10Goodbye` with "Off you go, <name>!", the book's `at_home`, "Your book is in your library.", and
    `#v10Tell`; after `GOODBYE_MS` Home shows; with stand-in `tts` and the voice on, the goodbye words are spoken once;
  - a book with no `at_home`: the goodbye shows the other two lines, no "undefined";
  - jumping from the cover to the last page by its dot stores `ended: true` while `reads` stays 0 and `finished` false;
  - after the whole flow, no screen text contains "What did you find out", "Note for the family" or "Copy note".
- [ ] **Step 2: Run it and see it fail.** `SMOKE_ONLY=v10Ending node tests/smoke.js` → FAIL.
- [ ] **Step 3: Implement** to `V10WhatIf.jpg` and `V10Goodbye.jpg` and the design's sections 7–8. Pip's wave is still
  under reduced motion.
- [ ] **Step 4: Update older parts** that go through the reflection or note (`reflectAndNote` is retired and its live
  checks move to `v10Ending`; also `resuming`, `everyPage` if they touch `#toReflect`).
- [ ] **Step 5: Run.** `SMOKE_ONLY=v10Ending,v10Reader,resuming,everyPage node tests/smoke.js` → PASS.
- [ ] **Step 6: Commit** `V10 Task 4: What if, the goodbye; reflection and family note removed`.

### Task 5: Home: the new book fills the screen

**Files:**
- Modify: `wonder-companion/index.html` — `renderAsk`/`renderHome` (~3929–3970), `isNew`/`newCount`/`homeBadge`
  (~3634, ~3972), the `visibilitychange` handler (~3547), `leaveBook` (Task 2), new `fullBook`, `renderFullBook`,
  `homeGuardClear`, the 30-second check, the waiting line, glow CSS
- Test: `tests/smoke.js` — new part `v10Home`; a helper `toUsualHome(page)` (presses `#v10NotNow` if shown)

**Interfaces:**
- Consumes: `hasEnded`, `notNow`, `askAnother` (Task 4); `voiceOn`, `hasVoice`, `leaveBook`, corner styles (Task 2);
  `startReading`, `Store.shelf()`, `Store.reviews`, `Store.refreshReviews`, `heroBook`.
- Produces: `fullBook(): {id, book, state} | null` — child tablets only; `Store.shelf()` entries with `!e.sample`,
  `e.state.approved === true`, a book, and `!hasEnded(e.state)`, oldest `e.state.createdAt` first;
  `homeGuardClear(): boolean` — `#q` empty and not focused, no question being checked or written, `#tellBox` hidden;
  `renderFullBook(entry): void`; ids `#v10Full`, `#v10Open` (covers the screen; label "Open your new book: <title>"),
  `#v10NotNow`, `#v10Waiting`; `HOME_CHECK_MS`.
- The waiting line shows when this child has a book review pending (what the library shows as "With your teacher")
  and `fullBook()` is null.

- [ ] **Step 1: Write the failing part `v10Home`** (child tablet seeded like `homeAndLibrary`):
  - two approved unread books (older and newer `createdAt`) plus the sample: `#v10Full` shows the older title with "Your
    new book"; the glow is animated, and still under reduced motion; the newer one shows after the older has ended;
  - `#v10Open` opens the cover; a half-read book (`lastPage: 5`) opens at page 5;
  - `#v10NotNow` → `#home` with `#q` and the library badge; after a hidden→visible `visibilitychange`, `#v10Full` again;
  - the reader's `#v10HomeBtn` and `#askAnother` → the usual Home (not `#v10Full`);
  - a book with `ended: true`, or an older book with `reads: 1`: never shown;
  - Review Focus 1: the shelf's stand-in read is delayed; the child types in `#q` before it lands → no takeover, the
    words stay; clearing and leaving the box → the next check (`HOME_CHECK_MS`) shows `#v10Full`;
  - a book approved while the child is typing → badge only, words kept; any redraw of the usual Home (the role or the
    capabilities becoming ready) keeps typed words;
  - Review Focus 2: a teacher's Undo of the shown book → after the next check the usual Home, no page error;
  - Review Focus 5: Tab order on `#v10Full` is Not now, Tell a grown-up, the speaker, the book; Enter on `#v10Open` opens it;
  - with stand-in `tts` and the voice on: "Your new book" and the title (with the child's name) are spoken once, not
    again on a redraw; with no voice: nothing is attempted;
  - a pending book review and no approved book: `#v10Waiting` says "Your teacher is checking your book."; nothing
    pending: no line;
  - the teacher's tablet and a tablet nobody has set up never show `#v10Full`.
- [ ] **Step 2: Run it and see it fail.** `SMOKE_ONLY=v10Home node tests/smoke.js` → FAIL.
- [ ] **Step 3: Implement** to `V10Home.jpg`/`V10HomeWaiting.jpg` and the design's sections 1–2.
- [ ] **Step 4: Update older parts** that seed approved, unread books and then use the usual Home: call
  `toUsualHome(page)` first (likely `homeAndLibrary`, `firstMoments`, `tabletRoles`, `questionFlow`, `avatarHero`,
  `peekEdges`, `subjectsTopics`, `vanishingBooks`, `undoReally`).
- [ ] **Step 5: Run.** The full smoke test → PASS; FONTS PASS.
- [ ] **Step 6: Commit** `V10 Task 5: the new book fills the screen; typing guard; waiting line`.

### Task 6: The teacher's check, keepsake copies and the last "Pip is pretend"

**Files:**
- Modify: `wonder-companion/index.html` — `checkSections` ("Everything the book says"), `keepsakeHtml` (~5690), the
  footer `<p class="foot">` (~901) and `.foot` CSS (~238)
- Test: `tests/smoke.js` — new part `v10Teacher`

**Interfaces:**
- Consumes: `isSubtitled` (Task 1); `stripWords(book, idx)` (Task 2), so the keepsake shows exactly the reader's words.

- [ ] **Step 1: Write the failing part `v10Teacher`:**
  - the teacher's check of a marked book: `#allDetails` text includes its `wonder_prompt` and `at_home`;
  - a keepsake for a child with one marked and one older book: no "Lesson 1", no ribbon labels "The answer" or "Recap",
    no `class="fact"`, no recap list, no "Pip is pretend"; the older book's lesson page has its fact after the words; the
    marked book's last page has its `wonder_prompt`; still no `<script` and no typed question;
  - no element anywhere shows "Pip is pretend" (child Home, library, every reader page of both books, goodbye, the
    teacher's inbox and check);
  - a whole-flow scan of the child's screens finds none of "Pip is pretend", "What did you find out", "Note for the
    family", "Lesson 1", "Read with me", "Read to me", "I’ll read".
- [ ] **Step 2: Run it and see it fail.** `SMOKE_ONLY=v10Teacher node tests/smoke.js` → FAIL.
- [ ] **Step 3: Implement** as the design's "The teacher's side" and "Keepsake copies".
- [ ] **Step 4: Update older parts** that assert keepsake ribbons or the footer (likely `keepingData`, `finalFixes`).
- [ ] **Step 5: Run.** The full smoke test → PASS; FONTS PASS.
- [ ] **Step 6: Commit** `V10 Task 6: teacher's check shows What if; keepsake follows the new look; footer gone`.

### Task 7: Final checks and docs (orchestrator)

- [ ] **Step 1:** Whole-branch review by the `reviewer`, tracing: every `sample` call (no name, no id); every piece of
  AI text shown (textContent only); every write of `ended` and `wonder-voice`; the typing guard on every path that
  draws Home; the screening code untouched.
- [ ] **Step 2:** Two full smoke runs PASS (a known flake run alone before calling it a bug), FONTS PASS, and
  `git diff main -- wonder-companion/index.html` shows no hunk inside the screening code; the counts unchanged.
- [ ] **Step 3:** Look at the screenshots of every new screen at 1280×800 and 390×844, light and dark.
- [ ] **Step 4:** Update `CLAUDE.md` (the "What a child does" paragraph: reading, the ending), `docs/progress.md`,
  `docs/decisions.md`, `docs/known-issues.md` (the reflection item goes; the new storage key; what was not tested live),
  `docs/safety.md` (no reflection), and the browser-storage list.
- [ ] **Step 5:** Ask the user to publish as app Version 10, with the probe-record permission in the same question.
