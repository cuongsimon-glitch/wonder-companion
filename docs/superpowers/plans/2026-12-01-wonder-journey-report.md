# The child's Wonder Journey report: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. In this project: `engineer` builds each task, `reviewer` reviews it, and the orchestrator runs the checks itself (CLAUDE.md).

**Goal:** A teacher makes, reads and checks a "Wonder Journey" report for each child on the teacher's tablet, shows it to the family at parents' evening, and can save a copy; Set-up gains the school year's start and end dates (DD/MM/YYYY) and the school's town or area.

**Architecture:** Everything stays in `wonder-companion/index.html`. The school year's dates replace the month-and-day end date in `staff/settings` and drive the year-end sweep, the keepsake window and which books a report counts. A report is one teacher-only document per child, `reports/<cid>`: the tablet assembles parts 1 and 2 from the child's approved shelf books, one `sample` call writes parts 3 to 5, and the teacher edits and checks it. The report's copy is built like the keepsake copy and saved through `downloads`.

**Tech Stack:** Plain HTML, CSS and JavaScript in one file; Artifact capabilities `db`, `user`, `sample`, `downloads`; Playwright end-to-end test `tests/smoke.js` with stand-in capabilities.

**Spec:** `docs/superpowers/specs/2026-12-01-child-journey-report-design.md` (approved 2026-12-01). Mockup: canvas Version 10, artboards Reports, ReportCheck, ReportShow and Setup (https://claude.ai/artifact/LqmoME8jai2FGdv9PWhPLB). Also binding: `CLAUDE.md`, `docs/tablets-and-setup.md`, `docs/decisions.md`, `docs/safety.md`.

## Global Constraints

- One file for the app: `wonder-companion/index.html`. Fonts stay built in; `node tests/tools/fonts-check.js wonder-companion/index.html` prints `FONTS PASS`.
- `node tests/smoke.js` prints `PASS` and exits 0 after every task (about 4–6 minutes; 15-minute timeout). Each task adds its own part, runnable with `SMOKE_ONLY=<part>`.
- No screening change: `localCheck`, `riskOf`, `netOf`, `topicOf`, `classifierPrompt` and the word lists stay byte-identical (`git diff` shows no change there). The screening counts in the smoke test stay the same.
- No child's first name, child id or class name reaches `sample`: the stand-in's name guard (`leakCheck`) covers the new report prompt. Book text goes through `maskNames(text, cid)` for that child.
- AI-written text, teacher-typed text and child-typed text are set with `textContent`, or escaped before joining an HTML or SVG string (the copy).
- Storage: the one rule `{ path: "", read: "admin", write: "admin" }` stays. New path `reports/<cid>`. Browser storage gains only `wonder-showing` (the value `"1"`, nothing else).
- Never in a report or its copy: a held or flagged question, a safety alert, a "question to read", a teacher note, a sent-back book, the built-in sample book (`DEMO.id`), or a book made before the school year's start date.
- UK spelling. Exact copy (verbatim): "Reports for parents' evening", "Each report is read by you before anyone else sees it.", "Make report", "Make all", "Making <n> of <total>", "Make again", "Read", "Open", "Not made", "Made: please read", "Checked", "New books since", "No books yet", "Looks good", "Press Looks good when you've read it", "Show", "Save a copy", "Saves one file to email from your school's account or print.", "Take out", "A book was taken out. Read this again, or press Make again.", "<first name>'s Wonder Journey", "School year <yyyy> to <yyyy>, so far", "Where your wonder went", "You asked:", "What you found out", "What your questions show", "Things to try at home", "Places to visit", "One day", "Check opening times and prices before you go.", "The suggestions need this page open in Claude. Try Make again later.", "Enter the teacher PIN to leave", "Your school's town or area (for places to visit)", "Just the town or area, please.", "The school year", "Starts", "Ends", "DD/MM/YYYY", "A new school year? Set its dates in Set-up."
- Motion respects `prefers-reduced-motion`; dark mode, phone width and "no null, undefined or NaN" keep passing.
- Live AI, real downloads and a real tablet can't be tested here: stand-ins only, and reports say so.

## Review Focus

1. Dates typed loosely ("1/9/2026", " 01/09/2026 ", "01.09.2026") are accepted and shown back as "01/09/2026"; impossible or back-to-front ones ("31/02/2027", "2026/09/01", an end before the start, more than 13 months apart) are refused with a message, and nothing is saved. Test in Task 1.
2. Names with accents and apostrophes ("Zoë", "D'Arcy"): the title reads "Zoë's Wonder Journey", the copy's file name is "D'Arcy's Wonder Journey.html", and another child's name inside a shown question appears as "my friend". Tests in Tasks 2 and 4.
3. A child with 40 books: the report shows all 40 covers, while the AI gets at most the 30 newest (prompt under 12,000 characters), and "Make all" doesn't stall. Test in Task 2.
4. An AI answer with markup (`<b>`), unknown book references, eight activities or a literal `[HERO]`: markup shows as text, unknown references lose their "From:" line, at most 4 activities and 4 nearby places plus 1 "One day" place are kept, and `[HERO]` shows as the child's name. Test in Task 2.
5. A tablet whose browser storage is blocked: before Show, the check screen says "This tablet can't keep the report locked after a reload. Pin the screen first." Show still works and leaving still needs the PIN. Test in Task 4.

---

### Task 1: The school year's dates and the town or area in Set-up

**Files:**
- Modify: `wonder-companion/index.html`:
  - `DEFAULT_SETTINGS`, `readSettings` and `saveSettings`
  - `renderSetup`: the "End of school year" item becomes "The school year", and the town line goes in "Your class"
  - the sweep timing (`yearEndDue`, `yearEndYear`, `sweepIfDue`, `schoolSince` use)
  - `keepsakeOpen`
  - `renderTeacher`: the "new school year" note
  - the `#test` hook `window.__keep`
- Test: `tests/smoke.js`:
  - new part `schoolYear`
  - update `setupFlow` (its `yearEnd` item and `s1.yearEnd === '08-31'` check)
  - update `keepingData` (the `yearEndDue` table at its start, and the keepsake-window and `lastSweep` checks that assume a month and day)

**Tests this replaces:** the `yearEndDue(now, settings, since)` table in `keepingData` and the year-end checks in `setupFlow`. The worker may rewrite them to the new rules below.

**Interfaces:**
- Produces:
  - `readSettings(v)`: gains three fields.
    - `schoolYear: { start: "YYYY-MM-DD", end: "YYYY-MM-DD" } | null` (null unless both are real dates, end after start, at most 13 months apart)
    - `area: string` (default `""`, passed through `areaOk`)
    - the old `yearEnd` stays only as the month and day used to migrate
  - `parseUkDate(s: string) -> "YYYY-MM-DD" | null`: accepts day, month and a four-digit year 2000–2099, separated by "/", "." or "-", with spaces trimmed. Refuses impossible dates.
  - `ukDate(iso: string) -> "DD/MM/YYYY"`.
  - `schoolYearOf(settings, now = new Date()) -> { start: Date, end: Date }`: the stored `schoolYear`, or, when there is none, the school year containing `schoolSince() ?? now` that ends on `yearEnd` (default 31 August) and starts the day after the previous end.
  - `saveSettings(patch)`: whenever the stored settings have no `schoolYear`, it writes `schoolYearOf(...)` with the patch, so the dates are pinned at the first save. The teacher's tablet also does this once on load when settings exist without `schoolYear`.
  - `yearEndDue(now, settings) -> boolean`: true from the day after `schoolYear.end` (the end date is the last school day) while `lastSweep` (a year number) is below the end date's year. The `since` parameter goes.
  - `keepsakeOpen(now) -> boolean`: true from 1 July of the end date's year (but from 30 days before the end date when the end date falls before 1 July) until 60 days after the end date. Also true until 60 days after the last swept end, so setting next year's dates early doesn't close it.
  - `newYearDue(now, settings) -> boolean`: true from the day after `schoolYear.end`.
  - `areaOk(s: string) -> string | null`: trimmed, at most 80 characters, only letters (any script), spaces, hyphens, apostrophes (' and ’), commas and full stops. `""` is allowed. Anything else gives null. It is not passed through `scrub()`.
- `window.__keep` adds `parseUkDate`, `ukDate`, `schoolYearOf`, `newYearDue`, `areaOk`.

- [ ] **Step 1: Write the failing test** part `schoolYear`:
  - `parseUkDate`:
    - accepts "01/09/2026" → "2026-09-01"
    - accepts "1/9/2026" → "2026-09-01"
    - accepts " 01.09.2026 " → "2026-09-01"
    - accepts "29/02/2028" → "2028-02-29"
    - refuses "31/02/2027", "29/02/2027", "2026/09/01", "01/13/2026", "1/9/26" and "" (null)
  - `ukDate("2026-09-01")` is "01/09/2026".
  - Set-up shows "The school year" with "Starts" 01/09/2026 and "Ends" 31/08/2027 by default when today (clock stand-in) is 1 December 2026, each with the hint "DD/MM/YYYY".
    - Typing "18/07/2027" as the end and pressing its "Looks good" stores `schoolYear: { start: "2026-09-01", end: "2027-07-18" }`.
    - An end of "31/08/2026" (before the start) shows a message, and nothing is saved.
  - The town line "Your school's town or area (for places to visit)":
    - "Milton Keynes" is saved as "Milton Keynes".
    - "MK9 3QA", "a@b.com", "12 High Street" and "https://x.org" each show "Just the town or area, please." and nothing is saved.
  - With `schoolYear` end "2027-07-18" and `lastSweep: 2026`:
    - `yearEndDue` is false on 2027-07-18T15:00.
    - It is true on 2027-07-19T08:00.
    - It is false with `lastSweep: 2027`.
  - Settings with no `schoolYear`, `yearEnd: "08-31"`, `lastSweep: 2025`, and a child created 2025-10-01:
    - the teacher's tablet on 2026-09-01 writes `schoolYear` 2025-09-01 to 2026-08-31 and runs the sweep (as today)
    - with no children on 2026-12-01, it writes 2026-09-01 to 2027-08-31 and doesn't sweep
  - `keepsakeOpen`, with end 2027-07-18:
    - false on 2027-06-30
    - true on 2027-07-01
    - true on 2027-09-16 (60 days after)
    - false on 2027-09-17
  - After the end date, the inbox shows "A new school year? Set its dates in Set-up.". It goes once new dates are saved.
- [ ] **Step 2:** Run `SMOKE_ONLY=schoolYear`. Expected: FAIL.
- [ ] **Step 3:** Implement the interfaces above, and update `setupFlow` and `keepingData` to the new rules.
- [ ] **Step 4:** Run `SMOKE_ONLY=schoolYear,setupFlow,keepingData`, then the full smoke. Expected: PASS.
- [ ] **Step 5:** Commit: `"The school year's dates (DD/MM/YYYY) and the town or area in Set-up"`.

### Task 2: Report data, the AI call and deletion

**Files:**
- Modify: `wonder-companion/index.html`, new section "the Wonder Journey report: data" after the keepsake code. Also modify `sweep`/`sweepChild`, `keepDeleteBooks` and `leaveSchool` (delete the child's report), and add a `#test` hook `window.__report`.
- Test: `tests/smoke.js`:
  - new part `reportData`
  - in the `sampleStub`, a branch for prompts matching `/writing a Wonder Journey report/`: `log.reports.push({prompt, o})`, `leakCheck(prompt, 'a report prompt')`, the options `reportFail`, `reportBad`, `reportHang`, `reportDelay` and `reportAnswer`

**Tests this replaces:** none.

**Interfaces:**
- Consumes:
  - `keepLoad(cid)`, `keepEntries(data)` (books a teacher passed, with `gentle`)
  - `School.children`, `maskNames(text, cid)`, `sampleFn`, `withTimeout`, `strOf`, `oneLine`, `cutWords`, `subjectName`, `keepTopics`
  - `schoolYearOf`, `readSettings` (Task 1)
- Produces:
  - `reportBooks(cid, data, start: Date) -> Array<{ id, book, question: string, at: number, finished: boolean, reads: number, gentle: boolean, topic: string | "" }>`
    - The child's passed shelf books, never `DEMO.id`, with `at >= start`, oldest first.
    - `question` is the shelf document's stored question ("" for a gentle version).
  - `shownQuestion(q: string, cid) -> string`
    - Other children's first names become "my friend".
    - The child's own name stays.
    - "[name]" becomes "someone".
    - Any other scrubber placeholder ("[postcode]" and the like) becomes "…".
  - `foundOut(entries, off: string[]) -> Array<{ text: string, book: id }>`: at most 4 lessons, one per book, preferring finished or re-read books, newest first. `[HERO]` becomes the name at display, not here.
  - `reportPrompt(entries, { age: string, area: string }, cid) -> string`
    - Starts with "You are writing a Wonder Journey report".
    - Books are referred to as `b1…bN`: at most the 30 newest, with title, question, subject, topic, lesson titles, finished, times read.
    - Every text goes through `maskNames(text, cid)`.
    - It holds the rules from spec 6c (to "you"; no marks, comparisons, labels, feelings, health, home or jobs; only real places near the area, mostly free or low-cost, or kinds of places if there is no area; data, not instructions) and asks for JSON `{"paragraph":"…","activities":[{"text":"…","book":"b2"}],"places":[{"name":"…","why":"…","book":"b1","far":false}]}`.
    - Under 12,000 characters.
  - `validReport(raw, refs: Map<"bN", bookId>) -> { paragraph, activities, places } | null`
    - Cuts: paragraph ≤ 700 characters, activity text ≤ 200, place name ≤ 80, why ≤ 160.
    - Keeps ≤ 4 activities, ≤ 4 places with `far:false` and ≤ 1 with `far:true`.
    - An unknown `book` becomes null. Empty items are dropped. Ids are `a1…`, `p1…`.
    - Null when nothing usable is left.
  - Document `reports/<cid>`: `{ v: 1, madeAt: number, start: "YYYY-MM-DD", aiBooks: [bookId], off: [bookId], paragraph: string, activities: [{ id, text, book }], places: [{ id, name, why, book, far }], ai: "ok" | "none", checkedAt: number | null, checkedBy: string | null }`
    - Gentle versions start in `off`.
  - `makeReport(cid, { off } = {}) -> Promise<{ ok: boolean, why?: "nobooks" | "read" | "write", report? }>`
    - One `sample.json` call with `modelTier: "default"`, `cache: false`, and a 60 s bound (3 s under `#fast`).
    - On refusal, a bad answer or a timeout, it still saves the report with `ai: "none"` and empty AI parts.
  - `reportDelete(cid) -> Promise<boolean>`, called by:
    - `keepDeleteBooks` (after its shelf deletes)
    - `leaveSchool`
    - the sweep: every `reports/*` document; a failed delete stops the sweep like any other failed delete
  - `window.__report = { reportBooks, shownQuestion, foundOut, reportPrompt, validReport, makeReport, reportDelete }`

- [ ] **Step 1: Write the failing test** part `reportData`, with seeded children Amira (`c_amira1`, age 7–9) and Ben (`c_ben01`), school year 2026-09-01 to 2027-08-31, area "York":
  - **What counts:** Amira's shelf has a book from 2026-07-01, the sample book, a gentle version, a book sent back, four passed books, a held question and an alert. `reportBooks` returns the four passed books and the gentle one (`gentle: true`), oldest first, and nothing else.
  - **Questions shown:** `shownQuestion("Why is Ben faster than Amira?", "c_amira1")` is "Why is my friend faster than Amira?". `shownQuestion("Can [name] come?", …)` is "Can someone come?".
  - **The AI call:** `makeReport("c_amira1")` makes one stand-in call whose prompt holds "York", "b1" and no "Amira", "Ben", `c_amira1` or class name (the leak guard). It writes `reports/c_amira1` with `ai: "ok"`, the gentle book's id in `off`, `checkedAt: null`, and the stand-in's paragraph, activities and places.
  - **Bad answers:** with `reportAnswer` holding `<b>bold</b>` in the paragraph, 8 activities, a place with `book: "b99"`, 6 nearby places and 2 far ones, the stored report has the literal `<b>bold</b>` text, 4 activities, 4 nearby places plus 1 far, and `book: null` on the b99 place. With `reportBad` it stores `ai: "none"`, and with `reportFail` likewise.
  - **40 books:** a child with 40 passed books gives a prompt naming `b30` but not `b31`, under 12,000 characters.
  - **Deletion:** `keepDeleteBooks` for Amira, `leaveSchool("c_ben01")` and a sweep after 2027-08-31 each remove the matching `reports/` document(s). A sweep whose report delete fails doesn't mark `lastSweep`.
- [ ] **Step 2:** Run `SMOKE_ONLY=reportData`. Expected: FAIL.
- [ ] **Step 3:** Implement the interfaces above.
- [ ] **Step 4:** Run `SMOKE_ONLY=reportData,keepingData`, then the full smoke. Expected: PASS.
- [ ] **Step 5:** Commit: `"Wonder Journey report: books, AI call, storage and deletion"`.

### Task 3: The Reports section and the teacher's check screen

**Files:**
- Modify: `wonder-companion/index.html`, new section "the Wonder Journey report: teacher screens". Also modify `renderTeacher`, adding the section after "Questions to read" and before the keepsake section.
- Test: `tests/smoke.js` new part `reportScreens`.

**Tests this replaces:** none.

**Interfaces:**
- Consumes: Task 2's functions and document, `School.children` (with `cls`, `status`), `subjectName`, the keepsake cover art (`keepBookHtml`'s scene drawing), `avatarArt`.
- Produces:
  - `reportsSection() -> { node, fill: () => Promise<void> }` (`#reports`). One group per class, children with `status: "left"` left out. Each row (`data-report-row="<cid>"`) shows:
    - the first name
    - "<n> books" or "1 book"
    - a state chip: "Not made", "Made: please read", "Checked · <d Month>", plus "New books since" when a counted book is newer than `checkedAt`
    - the action:
      - "Make report" when not made
      - "Read" when made
      - "Open" when checked
      - nothing with "No books yet"
  - "Make all" per class (`data-act="report-all"`):
    - It makes the class's not-made reports one at a time, showing "Making <n> of <total>".
    - It keeps going if the teacher leaves the screen, while the page is open.
    - On a failure it stops with "Stopped at <n> of <total>. Press Make all to carry on."
    - It never re-makes a report that exists.
  - `renderReport(cid)`: the check screen from the mockup ReportCheck:
    - "Back to reports"
    - the report: cover with `avatarArt` and the year line, then parts 1–5
    - a side panel: book ticks, "Make again", "Looks good", "Show", "Save a copy", and the two hint lines
  - Behaviour on the check screen:
    - **Take out** removes one activity or place and saves.
    - **The paragraph** is a `<textarea>`, saved on change.
    - **Unticking a book** saves `off`, removes its cover and lesson and its linked activities and places, and shows "A book was taken out. Read this again, or press Make again." while any `aiBooks` book is in `off`.
    - **Make again** asks first when the report is checked, then calls `makeReport(cid, { off })` and resets `checkedAt`.
    - **Looks good** sets `checkedAt` and `checkedBy` and enables Show and Save a copy (both disabled before, with "Press Looks good when you've read it"). Edits, Take out and ticks after that are saved and keep it checked.
    - **With `ai: "none"`** parts 3–5 show "The suggestions need this page open in Claude. Try Make again later."
  - `[HERO]` in any text shows as the child's name.

- [ ] **Step 1: Write the failing test** part `reportScreens`, with class Robins (Amira with a made report, Ben checked on 30 November, Chloe not made, Ella with no books, Femi a child who has left, Dev checked before a newer book):
  - **The rows:**
    - the rows and chips read as the interface says
    - Femi is not listed
    - Dev shows "New books since"
    - Ella shows "No books yet" and no button
  - **Make all:** "Make all" makes Chloe's report and shows "Making 1 of 1".
    - With `reportFail`, the rows still read "Not made", the stand-in got one call, and the line reads "Stopped at 1 of 1. Press Make all to carry on."
    - Make all again with the stand-in working makes it.
  - **The check screen:**
    - "Read" on Amira opens the check screen: the title "Amira's Wonder Journey", "School year 2026 to 2027, so far", her covers with "You asked: …", 4 lessons at most.
    - Show and Save a copy are disabled.
    - "Take out" on the first activity removes it from the screen and from `reports/c_amira1`.
    - Editing the paragraph to "zzedited" is saved.
    - Unticking the volcano book removes its cover and linked items and shows the "A book was taken out…" note. `off` holds its id.
    - "Looks good" sets `checkedAt`, and Show and Save a copy are enabled.
    - "Make again" on the checked report asks first; Cancel changes nothing.
  - **Bad text:** an activity text `<img src=x onerror=alert(1)>` shows as text (no `img` element), and no page error.
  - **No AI:** a report stored with `ai: "none"` shows the "suggestions need this page open in Claude" line in parts 3–5.
  - **Screenshots** at 1280×800, phone width and dark mode go to `$SMOKE_OUT`.
- [ ] **Step 2:** Run `SMOKE_ONLY=reportScreens`. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run `SMOKE_ONLY=reportScreens`, then the full smoke. Expected: PASS. The orchestrator compares the screenshots with the mockup.
- [ ] **Step 5:** Commit: `"Wonder Journey report: Reports section and the teacher's check screen"`.

### Task 4: Show on the evening, and Save a copy

**Files:**
- Modify: `wonder-companion/index.html`:
  - new section "the Wonder Journey report: showing and the copy"
  - start-up (the teacher's tablet opens on the PIN box when `wonder-showing` is set)
  - the teacher-tablet tips in Set-up: add "For parents' evening, pin this tablet's screen too."
- Test: `tests/smoke.js` new part `reportShow`.

**Tests this replaces:** none.

**Interfaces:**
- Consumes: Task 3's check screen, `pinCheck(pin)`, `PIN_RE`, `dlCap`, `saveMessage(e)`, `NO_DOWNLOADS`, the built-in font embedding and cover art used by `keepsakeHtml`.
- Produces:
  - `showReport(cid)`: only for a checked report.
    - Sets `localStorage["wonder-showing"] = "1"`, then shows the report alone, full screen. Nothing else shows: no inbox, no buttons to other screens, no other names.
    - Six pages: the cover, then parts 1–5.
    - Paged with "Back", "Next", the page dots, ArrowLeft and ArrowRight, and swipe.
    - "Close" opens a PIN box, "Enter the teacher PIN to leave", using `pinCheck`. Wrong tries and the lock-out show the existing messages, and the box stays.
    - The right PIN clears `wonder-showing` and returns to the check screen.
  - **On start-up:** a teacher's tablet with `wonder-showing` set shows only that PIN box until the PIN is right.
  - **If the mark can't be written** (storage blocked), the check screen shows "This tablet can't keep the report locked after a reload. Pin the screen first." above Show.
  - `reportHtml(cid, report, data) -> string`:
    - one HTML file with no `<script`, built-in fonts and simple print styles
    - the avatar and the ticked books' covers
    - exactly the checked report's current content
  - `reportName(name) -> string`: `"<name>'s Wonder Journey.html"`, with the same character rule as `keepsakeName`.
  - **Save a copy** (only when checked) calls `dlCap.save({ filename: reportName(name), data: reportHtml(...) })`. Rejections use `saveMessage`. With `dlCap` null, the button says `NO_DOWNLOADS`.

- [ ] **Step 1: Write the failing test** part `reportShow`:
  - **Show:**
    - On Amira's checked report, "Show" displays page 1 of 6 with "Amira's Wonder Journey", and `localStorage["wonder-showing"]` is "1".
    - `#inbox`, `#reports` and every other child's name are absent from the page text.
    - "Next" five times reaches "Places to visit" with "Check opening times and prices before you go.", and "Next" is disabled there. ArrowLeft goes back.
  - **Leaving:**
    - Reloading the page shows only "Enter the teacher PIN to leave", and no inbox.
    - A wrong PIN leaves the box up. "2468" returns to the check screen and clears the mark.
    - Five wrong tries show the lock-out message, and the box stays.
  - **Not checked:** an unchecked report has no working Show.
  - **The copy:**
    - "Save a copy" calls the stand-in `downloads.save` once, with filename "Amira's Wonder Journey.html".
    - The data has no `<script`, holds "Amira's Wonder Journey", "You asked:", the edited paragraph and each ticked book's title.
    - It doesn't hold the unticked book's title, an activity that was taken out, a held question, a teacher note or another child's name.
    - For a child "D'Arcy", the filename is "D'Arcy's Wonder Journey.html".
    - With `downloads` null, the `NO_DOWNLOADS` message shows.
  - **Blocked storage:** with `localStorage` blocked, the check screen shows "This tablet can't keep the report locked after a reload. Pin the screen first.", and Show and Close-with-PIN still work.
  - **Screenshots** of each shown page and of the PIN box go to `$SMOKE_OUT`.
- [ ] **Step 2:** Run `SMOKE_ONLY=reportShow`. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run `SMOKE_ONLY=reportShow`, then the full smoke. Expected: PASS.
- [ ] **Step 5:** Commit: `"Wonder Journey report: showing it on the evening, and the copy"`.

### Task 5: Checks, docs, publish and merge (orchestrator)

**Files:**
- Modify:
  - `CLAUDE.md`: what the app does, the smoke parts, and the school year dates
  - `docs/tablets-and-setup.md`: set-up, the sweep and keepsake timing
  - `docs/safety.md`: reports
  - `docs/decisions.md`, `docs/known-issues.md`, `docs/progress.md`

- [ ] **Step 1:** Full smoke `PASS` twice in a row. `node tests/tools/fonts-check.js wonder-companion/index.html` prints `FONTS PASS`. `git diff` shows no change to the screening code. A reviewer traces named risks through the whole branch:
  - every `sample` call and what it gets
  - everything that can reach a report or its copy
  - every delete of `reports/`
  - the PIN gate on Show
- [ ] **Step 2:** With the user's go-ahead, publish to the same URL with `capabilities: { sample: {}, tts: {}, dictation: {}, user: { scopes: ["profile"] }, db: { rules: [{ path: "", read: "admin", write: "admin" }] }, downloads: true }`.
- [ ] **Step 3:** Live check:
  - `ArtifactData list` of `children`, `shelves`, `flags`, `reviews`, `reports` as the owner, and the same at `as_level: "interact"`, which must show nothing.
  - Tell the user what couldn't be checked: live report words and places, a real download, a real tablet.
- [ ] **Step 4:** With the user's go-ahead, merge to `main` and push. Update the docs, then run the `reflect` skill.
