# Version 9 Fixes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix the squashed lesson text, add a Refresh button to the teacher's inbox, and let read-aloud use the tablet's own on-device voice when Claude's voice isn't there.

**Architecture:** All changes are in the one-page app `wonder-companion/index.html`. The lesson fix scopes the teacher's fact-check styles to the teacher's list. The Refresh button lives in `renderTeacher` and is fed by `Teacher.refresh`. The device voice is a small wrapper with the same shape as Claude's `tts` capability, installed in `capsReady` only when `tts` is null, so the rest of the reader is unchanged.

**Tech Stack:** plain HTML/CSS/JS in one file; Playwright end-to-end checks in `tests/smoke.js`.

**Spec:** `docs/superpowers/specs/2026-12-02-version-9-fixes-design.md`

## Global Constraints

- One file for the app: `wonder-companion/index.html`. Fonts stay built in; `node tests/tools/fonts-check.js wonder-companion/index.html` prints `FONTS PASS`.
- `node tests/smoke.js` prints `PASS` and exits 0 after every task (about 6–7 minutes; 15-minute timeout). Each task adds its own part, runnable with `SMOKE_ONLY=<part>`.
- No screening change: `localCheck`, `riskOf`, `netOf`, `topicOf`, `classifierPrompt` and the word lists stay byte-identical (`git diff` shows no change there). The screening counts in the smoke test stay the same.
- No child's first name, child id or class name reaches `sample` (the stand-in's `leakCheck` keeps passing).
- Storage: the one rule `{ path: "", read: "admin", write: "admin" }` stays; no new storage paths; browser storage stays `wonder-tablet`, `wonder-pin-tries`, `wonder-alerts-pending`, `wonder-showing` only.
- Device voice: on-device voices only (`localService === true`); never a voice whose `localService` is false. Claude's `tts`, when present, always wins.
- UK spelling. Exact new copy: "Refresh", "Refresh (<n> new)", "Read-aloud works (this tablet's own voice)".
- Motion respects `prefers-reduced-motion`; dark mode, phone width and "no null, undefined or NaN" keep passing.
- A real iPhone or iPad voice, the Claude app's support for `speechSynthesis` and iOS tap-to-speak rules can't be tested here: stand-ins only, and reports say so.

## Review Focus

1. A tablet where Claude's `tts` works (Chrome, Claude desktop app): the device voice is never used. Test in Task 3.
2. A device whose only voices are network voices (`localService: false`, e.g. "Google UK English Female"): no device voice; read-aloud stays unavailable, and no utterance is ever spoken. Test in Task 3.
3. Stop, page turn or a tapped word while the device voice is speaking: speech stops at once (`speechSynthesis.cancel`), no two voices overlap, and the next page reads from its start. Test in Task 3.
4. A teacher has typed a note in a "Close with a note" box but not saved it, then presses Refresh: the typed text is still there. Test in Task 2.
5. Items handled by the teacher after the inbox was drawn (the total goes down) and then one new book arrives: the button shows the real number of new items, never a negative or stale number, and plain "Refresh" after pressing it. Test in Task 2.

---

### Task 1: The lesson box shows whole lines again

**Files:**
- Modify: `wonder-companion/index.html` (the teacher's fact-check rules at about lines 839-855: `.fact`, `.fact[data-verdict=…]`, `.fact .ficon`, `.fact p`, `.fact .fverdict`, `.fact .freason`, `.fact .ffix`, `.fact .fact-acts`, and the `@media (max-width: 560px)` line)
- Test: `tests/smoke.js` (new part `lessonBox`)

**Interfaces:**
- Consumes: the reader's `div.fact` (lesson pages, `data-fact`) and `div.fact#answerLine` (answer page), built at about lines 4261-4262; the teacher's `li.fact` rows inside `#factList` (about line 5054).
- Produces: nothing new.

- [ ] **Step 1: Write the failing test `lessonBox`**: on a child's tablet, open the sample book (`DEMO`) at 390×844 and at 1280×800; go to the first lesson page and to the answer page. For each `.fact .read`: `textWidth >= 0.8 * boxWidth`, and the paragraph's height is at most 6 lines of its line height. Then on the teacher's tablet open a book to check and assert `#factList .fact` still computes `display: grid` with 3 columns at 1280 and 2 at 390.
- [ ] **Step 2: Run** `SMOKE_ONLY=lessonBox node tests/smoke.js`. Expected: FAIL (text width 28 px).
- [ ] **Step 3: Scope the teacher's rules to `#factList .fact`** (or rename the teacher's class; pick the smaller change). The reader's `.fact` keeps only its own rules (about lines 294-295).
- [ ] **Step 4: Run** `SMOKE_ONLY=lessonBox node tests/smoke.js`, then the full `node tests/smoke.js` and the fonts check. Expected: PASS, FONTS PASS. Look at the lesson and answer page screenshots at both widths, in light and dark.
- [ ] **Step 5: Commit** `fix: lesson and answer text no longer squeezed by the teacher's fact-check styles`.

### Task 2: A Refresh button on the teacher's inbox

**Files:**
- Modify: `wonder-companion/index.html`: `renderTeacher` (about lines 5227-5278, next to `#setupOpen`), `Teacher.refresh` (about lines 4656-4666)
- Test: `tests/smoke.js` (new part `inboxRefresh`)

**Interfaces:**
- Consumes: `Teacher.readAll(false)`, `Teacher.readReviews()`, `Teacher.open`, `Teacher.books`, `Teacher.questions`.
- Produces: button `#inboxRefresh`; `Teacher.shown` (the number of open alerts + books + questions when the inbox was last drawn); under `#fast` only, `window.__teacherRefresh = () => Teacher.refresh()` for the test.

- [ ] **Step 1: Write the failing test `inboxRefresh`**: teacher's tablet with 1 pending book and 1 pending question. Open the inbox; `#inboxRefresh` reads "Refresh". Type "seen" into the question's note box without saving. Add a second pending book to the stand-in store and call `window.__teacherRefresh()`: the button reads "Refresh (1 new)", the list still has 1 book row. Press it: 2 book rows, the button reads "Refresh", and the note box still holds "seen". Then approve one book, add one more pending book, call `__teacherRefresh()`: the button reads "Refresh (1 new)".
- [ ] **Step 2: Run** `SMOKE_ONLY=inboxRefresh node tests/smoke.js`. Expected: FAIL (no `#inboxRefresh`).
- [ ] **Step 3: Implement.** `renderTeacher` draws a "Refresh" button beside "Set-up", records `Teacher.shown`, and redraws in place on press, keeping the scroll position and any unsaved note text. `Teacher.refresh` compares the new total with `Teacher.shown` and, while the inbox is on screen, sets the label to `Refresh (<n> new)` when n > 0 and highlights it (a class, not motion). Handling items in the inbox updates `Teacher.shown` so the count never counts the teacher's own actions.
- [ ] **Step 4: Run** `SMOKE_ONLY=inboxRefresh node tests/smoke.js`, then the full smoke and the fonts check. Expected: PASS, FONTS PASS. Look at the inbox screenshot with "Refresh (1 new)".
- [ ] **Step 5: Commit** `feat: Refresh button on the teacher's inbox, showing how many new items arrived`.

### Task 3: Read-aloud with the tablet's own voice

**Files:**
- Modify: `wonder-companion/index.html`: `capsReady` (about line 3001), the reader's voice code (about lines 4201-4241 and 4286), the tablet checks in set-up (about lines 6409-6440)
- Test: `tests/smoke.js` (new part `deviceVoice`)

**Interfaces:**
- Consumes: the `tts` shape the reader already uses: `speak(itemsOrText, { voice, rate }) → Promise` (rejects with `{ code: "stopped" }` when stopped), `stop() → Promise`, `setRate(r) → Promise`, `onLine(cb({ line }))`, `onPosition(cb({ ms, line }))`, `onState(cb({ state }))`.
- Produces: `deviceVoice() → Promise<ttsLike | null>` and `ttsKind` = `"claude"`, `"device"` or `null`.

- [ ] **Step 1: Write the failing test `deviceVoice`** with a stand-in `speechSynthesis` and `SpeechSynthesisUtterance` (no `tts` capability):
  - voices `[{ name: "Google UK English Female", lang: "en-GB", localService: false }, { name: "Daniel", lang: "en-GB", localService: true }]`, given only after a `voiceschanged` event: "Read to me" speaks the page's sentences with "Daniel", never the Google voice; a word lights up after a `boundary` event; set-up's check reads "Read-aloud works (this tablet's own voice)".
  - Stop and a page turn while speaking call `cancel()` and the next page starts from its first sentence; tapping a word speaks just that word.
  - only the Google voice: nothing is spoken, and the check reads "Read-aloud isn't available".
  - with the usual `tts` stand-in present as well: the stand-in speaks and the stand-in `speechSynthesis.speak` is never called.
- [ ] **Step 2: Run** `SMOKE_ONLY=deviceVoice node tests/smoke.js`. Expected: FAIL.
- [ ] **Step 3: Implement `deviceVoice()`**: waits up to 1.5 s for voices (`getVoices()` or `voiceschanged`); picks a `localService` voice, `en-GB` first, then any `en`; returns null when there is none or `speechSynthesis` is missing. One utterance per item; `onLine` fires at each utterance's start; `onPosition` turns a `boundary` event's character index into `ms = wordsBefore * 380 / rate`, so the reader's formula lands on that word (with no boundary events, step by the same estimate); `stop()` calls `cancel()`. Utterance rate is the page's rate × 0.9. In `capsReady`, when `tts` is null, `tts = await deviceVoice()` and set `ttsKind`.
- [ ] **Step 4: Run** `SMOKE_ONLY=deviceVoice node tests/smoke.js`, then the full smoke twice in a row and the fonts check. Expected: PASS, FONTS PASS.
- [ ] **Step 5: Commit** `feat: read-aloud falls back to the tablet's own on-device voice`.
