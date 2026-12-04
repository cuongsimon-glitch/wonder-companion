# Version 10 Child's Screens Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the child's screens simpler: a glowing cover on Home once a book is approved, a full-screen picture with subtitles and one speaker button, lessons as one marked line, and an "I wonder…" ending, with quiet 30-second checks on both tablets.

**Architecture:** All changes are in the one-page app `wonder-companion/index.html`. The book prompt and `normaliseBook` gain `lessons[].line` and `wonder_questions`; the reader (`buildShell`, `buildLeaf`, `showPage`, `pageFlow`) is restyled to a picture with a subtitle bar and a two-state speaker; `renderReflect`/`renderNote` are replaced by `renderWonder` and `renderGoodbye`; `renderHome` gains a cover mode; the teacher's timer drops to 30 seconds and redraws in place through the existing `Teacher.pressRefresh` path when the teacher is not busy.

**Tech Stack:** plain HTML/CSS/JS in one file; Playwright end-to-end checks in `tests/smoke.js`.

**Spec:** `docs/superpowers/specs/2026-12-04-version-10-child-screens-design.md` (approved). Mockup: canvas https://claude.ai/artifact/LqmoME8jai2FGdv9PWhPLB, row "Version 10" (`V10Home`, `V10HomeWaiting`, `V10Read`, `V10ReadPhone`, `V10Answer`, `V10WhatIf`, `V10Goodbye`).

## Global Constraints

- One file for the app: `wonder-companion/index.html`. Fonts stay built in; `node tests/tools/fonts-check.js wonder-companion/index.html` prints `FONTS PASS`. No outside requests.
- `node tests/smoke.js` prints `PASS` and exits 0 after every task (15-minute timeout). Each task adds its own part, runnable with `SMOKE_ONLY=<part>`.
- No screening change: `localCheck`, `riskOf`, `netOf`, `topicOf`, `classifierPrompt`, `scrub` and the word lists stay byte-identical. Every question, including a tapped "I wonder" question, goes through `start()`/`submitQuestion` exactly as a typed one. Nothing may lower a tier.
- The stored book keeps `[HERO]`; no child's first name, child id or class name reaches `sample` (the stand-in's `leakCheck` keeps passing). The hero's name is never put into `wonder_questions`.
- Storage: the one rule `{ path: "", read: "admin", write: "admin" }` stays; no new storage paths; browser storage keys unchanged. The speaker setting reuses the per-book `mode` field ("self" = off, "to" = on, old "with" = on).
- The teacher's inbox never shows an emptier list than the truth: a failed read keeps what was shown (Version 9 rule).
- Exact new copy (UK spelling): "Your book is being made. Come back soon to check!", "Voice on", "Voice off", "I wonder…", "Tap one to ask it, or ask your own!", "Ask another question", "All done for now", "See you next time!".
- Reduced motion: no glow pulse, no page-turn animation. Dark mode contrast, phone width (390×844) and "no null, undefined or NaN on screen" keep passing.
- "Tell a grown-up" is reachable on every child screen.
- Live AI, read-aloud, real tablets and the iPhone can't be tested here: stand-ins only, and reports say so.

## Review Focus

1. A child is typing in the question box when the 30-second check finds a newly approved book: the words and cursor stay, Home does not switch; it switches once the box is empty and not focused. Test in Task 4.
2. A teacher is typing a note (or has an item open) when a new book arrives: no redraw, "Refresh (1 new)" lights; with nothing open, the book appears in place and the scroll position holds. Test in Task 5.
3. A book saved before Version 10 (no `line`, no `wonder_questions`, `mode: "with"`) opens, reads with voice on, shows `fact` as the marked line, and ends on "I wonder…" with its old `wonder_prompt` or just the two buttons. Test in Tasks 2 and 3.
4. The AI returns a `wonder_questions` entry holding `[HERO]`, a name, or more than 3 questions: such entries are dropped and at most 3 shown; tapping one never sends the child's name to `sample`. Test in Tasks 1 and 3.
5. The background read fails or times out: the screen does not change and shows no error. Test in Task 4.

---

### Task 1: The book: short lesson lines, "I wonder" questions, no "Pip is pretend"

**Files:**
- Modify: `wonder-companion/index.html`: `buildPrompt` (about 2330-2404), `normaliseBook` lesson and return parts (about 2505-2558), the fallback answer page (about 2534), the sample book `DEMO` (about 2281-2326), the footer line (about 901), the teacher's check `renderCheck` lesson list (about 4235-4253) and `factItems` (about 5065).
- Modify: `docs/storybook.md` rule 6 (line 70): the realistic answer page is the bridge; no "Pip is pretend" line.
- Test: `tests/smoke.js` (new part `v10Book`).

**Interfaces:**
- Produces: `book.lessons[i].line: string` (≤ 120 chars; "" for old books); `book.wonder_questions: string[]` (0-3 items, each ≤ 90 chars, none containing `[HERO]` or `[`); old `wonder_prompt` kept as read. `lessonLine(l) => l.line || l.fact` used by Tasks 2 and 3.

- [ ] **Step 1: Write the failing test `v10Book`**: (a) `buildPrompt("why do foxes...", "7–9")` contains `"line"` and `"wonder_questions"` and does not contain `Pip is pretend`; (b) normalising a raw book with `wonder_questions: ["Do owls see at night?", "Where does [HERO] go?", "Q3?", "Q4?"]` gives `["Do owls see at night?", "Q3?", "Q4?"]` (entry with `[HERO]` dropped, at most 3); (c) a raw book with no `line` gives `line: ""` and `lessonLine` returns `fact`; (d) `DEMO` has a `line` per lesson of at most 12 words and 2-3 `wonder_questions`; no page text in `DEMO` or the fallback answer page contains "Pip is pretend"; the page footer text doesn't; (e) on the teacher's tablet, checking a book lists each lesson's `line` next to its `fact` (`#lessonList li` text contains both); (f) `leakCheck` still passes.
- [ ] **Step 2: Run** `SMOKE_ONLY=v10Book node tests/smoke.js`. Expected: FAIL.
- [ ] **Step 3: Change `buildPrompt`**: each lesson gets `"line"` (one story line, at most 12 everyday words, said by Pip, [HERO] or the narrator; the lesson page's `text` leads up to it and does not repeat it); page 11 instruction drops "Pip is pretend. [The real thing] is real." and says only realistic, no hero, no Pip; `wonder_prompt` replaced by `wonder_questions` (2-3 questions, at most 10 words each, growing from the book's topic, sparking the child's own curiosity, never a name and never [HERO]). The `Pip is pretend.` sentence in the prompt's Pip description may stay (only the AI reads it).
- [ ] **Step 4: Change `normaliseBook`, the fallback answer page, `DEMO`, the footer, `renderCheck` and `factItems`** to the Interfaces above. `DEMO` answer page text becomes e.g. "Foxes are real. Here is how a real trail camera works."
- [ ] **Step 5: Run** `SMOKE_ONLY=v10Book node tests/smoke.js`, then the full smoke and fonts check. Update older parts that assert "Pip is pretend" text. Expected: PASS, FONTS PASS.
- [ ] **Step 6: Commit** `V10 Task 1: lesson lines and I wonder questions in the book; no Pip is pretend`.

### Task 2: Reading: full-screen picture, subtitles, one speaker button

**Files:**
- Modify: `wonder-companion/index.html`: `buildShell` (about 4405-4445), `buildLeaf` (about 4346-4385), `startReading`/`setMode`/`pageFlow` (about 4448-4475), `defaultMode` (3565), the reader CSS.
- Test: `tests/smoke.js` (new part `v10Read`); replace the reader checks in `defaultsAndModes`, `readWithMe`, `hearAgain`, `lessonBox`, `everyPage`, `phone`, `darkMode`, `reducedMotion` that use `#modeSeg`, `#moreBtn`, `#talkBtn`, `#speedBtn`, `#againBtn`, `.fact`, `#toReflect`.

**Interfaces:**
- Consumes: `lessonLine(l)` from Task 1.
- Produces: `#voiceBtn` (`aria-pressed` "true"/"false", text "Voice on"/"Voice off"); subtitle bar `.subs` inside each `.leaf`; the marked lesson line `.lessonline[data-lesson=<id>]`; `#tellRead` ("Tell a grown-up" on the reader); on the recap page a `#toWonder` button ("Next →" goes there too) consumed by Task 3.

- [ ] **Step 1: Write the failing test `v10Read`**: on a child's tablet open `DEMO` at 1280×800 and 390×844: the scene `svg` covers at least 90% of the viewport width; `.subs` sits at the bottom and holds all page words; `#modeSeg` and `#moreBtn` don't exist; `#voiceBtn` exists, toggling it flips `aria-pressed` and stores `mode` "to"/"self"; with voice on, the stand-in `tts` is called for the page on open and `.w.reading` moves; with voice off, no `speak` call except on a tapped word; pages never turn by themselves in either state; lesson page 3 shows `.lessonline[data-lesson=l1]` with `DEMO`'s `line`; an old book (lessons without `line`, `mode: "with"`) shows `fact` in `.lessonline` and opens with voice on; `#tellRead` is present; under reduced motion no page-turn animation runs; dark mode text in `.subs` has contrast ≥ 4.5:1.
- [ ] **Step 2: Run** `SMOKE_ONLY=v10Read node tests/smoke.js`. Expected: FAIL.
- [ ] **Step 3: Implement** the layout of `V10Read`/`V10ReadPhone`: picture fills the screen, `.subs` subtitle bar with page words, ribbon for lesson/answer/recap kept small; replace the mode group and "More" with `#voiceBtn`; `pageFlow` reads the page when voice is on and never calls `showPage` by itself; `defaultMode` unchanged (on for 4–6, off for 7–9); recap shows the three `lessonLine`s with their small pictures and `#toWonder`.
- [ ] **Step 4: Run** `SMOKE_ONLY=v10Read`, then the full smoke and fonts check; replace the obsolete checks listed under Files. Look at the reading screenshots at both widths, light and dark. Expected: PASS, FONTS PASS.
- [ ] **Step 5: Commit** `V10 Task 2: full-screen reading with subtitles and one speaker button`.

### Task 3: The end: "I wonder…" and "All done for now"

**Files:**
- Modify: `wonder-companion/index.html`: replace `renderReflect` and `renderNote` (about 4506-4555) and their `state` fields (`reflection`, `interest`, `teacherObs`, 3550 and 4075); `setStep` values.
- Test: `tests/smoke.js` (new part `v10End`); replace `reflectAndNote`.

**Interfaces:**
- Consumes: `#toWonder` (Task 2), `book.wonder_questions` and `wonder_prompt` (Task 1), `renderAsk(prefill)`, `state.topicId`.
- Produces: `renderWonder()` (step "wonder": `#wonderList` of buttons `.wonderq`, `#askAnother`, `#allDone`, `#tellEnd`); `renderGoodbye()` (step "goodbye": "See you next time!", `#backHome`).

- [ ] **Step 1: Write the failing test `v10End`**: finishing `DEMO` and pressing `#toWonder` shows "I wonder…", 2-3 `.wonderq`, "Tap one to ask it, or ask your own!", `#askAnother`, `#allDone`; tapping a `.wonderq` shows Home with exactly that text in `#q` and sends nothing to `sample` until "Make my book" is pressed, after which the question reaches the teacher inbox like a typed one and `leakCheck` passes; a book read inside a topic keeps `state.topicId` for the tapped question; `#askAnother` shows Home with an empty box; `#allDone` shows "See you next time!" and `#backHome` returns Home; an old book with only `wonder_prompt` shows it as the one `.wonderq`; a book with neither shows only the two buttons; no screen contains "What did you find out?", "Note for the family" or "Pip is pretend"; with voice on the questions are read aloud.
- [ ] **Step 2: Run** `SMOKE_ONLY=v10End node tests/smoke.js`. Expected: FAIL.
- [ ] **Step 3: Implement `renderWonder` and `renderGoodbye`** following `V10WhatIf` and `V10Goodbye`; delete `renderReflect`, `renderNote` and the unused state.
- [ ] **Step 4: Run** `SMOKE_ONLY=v10End`, then the full smoke and fonts check. Confirm keepsake copies and reports still build (`reportData`, `keepingData` parts pass). Expected: PASS, FONTS PASS.
- [ ] **Step 5: Commit** `V10 Task 3: I wonder ending; reflection and family note removed`.

### Task 4: Home: the glowing cover and the child's 30-second check

**Files:**
- Modify: `wonder-companion/index.html`: `renderHome` (about 3937-3970), `isNew`/`newCount` (3634-3635), `homeBadge`, a child Home timer next to the teacher's (about 6813).
- Test: `tests/smoke.js` (new part `v10Home`); update `homeAndLibrary`, `vanishingBooks`, `resuming` where they expect the question box with a new book waiting.

**Interfaces:**
- Consumes: `Store.shelf()`, `Store.refreshReviews(force)`, an entry's `state.approved`, `state.reads`, `state.lastPage`.
- Produces: `waitingCover(e) => e.state?.approved === true && !(e.state.reads > 0) && !e.sample`; Home cover mode `#coverHome` with `#newCover` (button, opens `startReading` at `lastPage`) and `.coverstack` for further books (oldest approved in the middle); the pending line `#bookMaking`; under `#fast`, `window.__childCheck = () => <the 30-second check, now>`.

- [ ] **Step 1: Write the failing test `v10Home`**: (a) no books: question screen, no `#coverHome`; (b) a question sent, book not approved: question screen plus `#bookMaking` "Your book is being made. Come back soon to check!"; (c) approve it (teacher stand-in), call `__childCheck()`: Home shows `#coverHome` with `#newCover`, no `#q`, `#tellHome` present; (d) two approved books: the older is `#newCover`, one in `.coverstack`; (e) open the book, go to page 4, press Home: the cover is still shown and opens at page 4; read to the last page: Home shows the question screen; (f) Review Focus 1: type "why is" in `#q` with focus, approve a book, `__childCheck()`: `#q` still holds "why is" with focus; clear and blur the box, `__childCheck()`: cover shown; (g) Review Focus 5: make the stand-in `db` read fail, `__childCheck()`: screen unchanged, no error text; (h) the timer: in `#fast` the check runs only while step is "ask" and `document.visibilityState === "visible"` (no reads counted while a book is open); (i) reduced motion: `#newCover` has no running animation; (j) the teacher's own Home is unchanged.
- [ ] **Step 2: Run** `SMOKE_ONLY=v10Home node tests/smoke.js`. Expected: FAIL.
- [ ] **Step 3: Implement** the cover mode following `V10Home`/`V10HomeWaiting` (slow glow via CSS animation, still under reduced motion), the pending line, and the 30-second child timer (`setInterval` 30000; skip unless step "ask", visible, child role; no Home redraw unless the set of waiting covers changed and the box is empty and unfocused).
- [ ] **Step 4: Run** `SMOKE_ONLY=v10Home`, then the full smoke and fonts check; update the parts listed under Files. Look at the Home screenshots at both widths, light and dark. Expected: PASS, FONTS PASS.
- [ ] **Step 5: Commit** `V10 Task 4: glowing cover on Home and a quiet 30-second check`.

### Task 5: The teacher's inbox shows new books by itself

**Files:**
- Modify: `wonder-companion/index.html`: the teacher timer (about 6813), `Teacher.refresh` (about 4774-4789), `Teacher.pressRefresh` (about 4808-4832).
- Test: `tests/smoke.js` (new part `v10Inbox`); update `inboxRefresh` where it expects the button only.

**Interfaces:**
- Consumes: `Teacher.pressRefresh()` (redraw in place, keeps scroll, open rows and typed notes; a failed read keeps the screen), `window.__teacherRefresh`.
- Produces: `teacherBusy() => boolean` (true when a note box in the inbox has focus or non-empty unsaved text, or a row/check is open, or a drawing or refresh is in progress); timer interval 30000.

- [ ] **Step 1: Write the failing test `v10Inbox`**: (a) inbox open, nothing busy, a new book arrives, `__teacherRefresh()`: the book appears in the list without pressing Refresh, `scrollY` unchanged, button reads "Refresh"; (b) Review Focus 2: type into a note box (unsaved), a new book arrives, `__teacherRefresh()`: no redraw, the typed text stays, button reads "Refresh (1 new)"; (c) a failed read: the lists stay as they were and say so as in Version 9; (d) the timer interval is 30000 and skips while `document.visibilityState` is "hidden".
- [ ] **Step 2: Run** `SMOKE_ONLY=v10Inbox node tests/smoke.js`. Expected: FAIL.
- [ ] **Step 3: Implement**: after `Teacher.refresh` finds new keys, call `Teacher.pressRefresh()` when `!teacherBusy()`, else keep lighting the button; change the interval to 30000.
- [ ] **Step 4: Run** `SMOKE_ONLY=v10Inbox`, then the full smoke and fonts check. Expected: PASS, FONTS PASS.
- [ ] **Step 5: Commit** `V10 Task 5: the teacher's inbox shows new books by itself`.

### Task 6: Final review and docs

- [ ] **Step 1:** `reviewer` reads the whole branch diff against the spec and this plan's Global Constraints and Review Focus; fixes go back to `engineer`.
- [ ] **Step 2:** Orchestrator runs the full smoke (fresh `SMOKE_OUT`), the fonts check, and looks at the screenshots of Home (cover, waiting), a lesson page, the answer page, recap, "I wonder…" and goodbye at 1280×800 and 390×844, light and dark.
- [ ] **Step 3:** Update `docs/progress.md`, `docs/decisions.md`, `docs/known-issues.md`; commit. Then ask the user to publish as app Version 10, with permission to write and delete one probe record for the live access check in the same question.
