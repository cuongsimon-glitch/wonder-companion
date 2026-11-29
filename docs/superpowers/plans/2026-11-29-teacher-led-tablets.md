# Teacher-led tablets, avatars and library: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. In this project the orchestrator briefs the `engineer` for each task and the `reviewer` checks each diff (see `CLAUDE.md`).

**Goal:** Turn the Wonder Companion page into a teacher-led app: once-a-year set-up, one tablet per child showing the child's name, a minimal Home with peeking characters, the child's avatar as story hero with Pip as sidekick, a library with subject and topic shelves, a teacher's tablet with an AI fact check and Approve, school-chosen sensitive topics, and end-of-year deletion with keepsake copies.

**Architecture:** Everything stays in the one self-contained page `wonder-companion/index.html` (published as a claude.ai Artifact). Every tablet is signed in with a teacher's account, so all data lives in teacher-only `db` storage keyed by a child id; each tablet remembers in its browser whether it is a child's tablet (and whose) or the teacher's. New code goes in clearly commented sections next to the code it replaces.

**Tech Stack:** Plain HTML, CSS and JavaScript in one file; Artifact capabilities `db`, `user`, `sample`, `tts`, `dictation`, `downloads`; Playwright end-to-end test `tests/smoke.js` with stand-in capabilities.

**Spec:** `docs/tablets-and-setup.md` (approved 2026-11-29). Also binding: `CLAUDE.md`, `docs/decisions.md`, `docs/safety.md`, `docs/storybook.md`.

## Global Constraints

- One file for the app: `wonder-companion/index.html`. Fonts stay built in; the page makes no outside requests (`tests/tools/fonts-check.js wonder-companion/index.html` must still print `FONTS PASS`).
- `node tests/smoke.js` must print `PASS` and exit 0 after every task (4–5 minutes; 10-minute timeout). Each task adds its own part, runnable with `SMOKE_ONLY=<part>`.
- AI-written text and child-typed text are only ever set with `textContent` (or escaped before joining SVG strings).
- The child's first name never appears in anything sent to `sample` (checked on the stand-in's recorded calls).
- Screening: nothing may lower a tier, except the school's own choice of sensitive topics; `riskOf` and `netOf` always run. Every question a child asks reaches a teacher.
- UK spelling. Exact copy (use these strings verbatim): "What are you curious about today?", "Make my book", "My library", "Tell a grown-up", "Change me", "Make your avatar", "That's me!", "In my stories, call me", "With your teacher", "New!", "My topics", "Start a topic", "What's your topic?", "Start", "Ask your teacher to set up this tablet", "This is the teacher's tablet", "Looks good", "Harm and disclosures are always checked", "Approve", "Not this one", "Fact check", "Looks right", "Check this", "Looks wrong", "The AI checks facts. Only you can approve.", "Fact check isn't available here; please check the facts yourself.", "Recorded in our safeguarding system", "Make copy", "Given to the child", "Delete without a copy".
- Storage: one rule, `{ path: "", read: "admin", write: "admin" }`. Paths: `children/<cid>`, `shelves/<cid>/books/<bookId>`, `topics/<cid>/items/<tid>`, `flags/<cid>` and `flags/<cid>/items/<id>`, `reviews/<cid>` and `reviews/<cid>/items/<id>`, `staff/settings`, `staffnotes/<cid>__<id>`.
- On each tablet, browser storage holds only `wonder-tablet` (`{"kind":"child","cid":"<cid>"}` or `{"kind":"teacher"}`), the PIN lock-out counter and the existing alert retry queue `wonder-alerts-pending`. No books in browser storage.
- Motion respects `prefers-reduced-motion`; dark-mode contrast and phone width keep passing; no screen shows "null", "undefined" or "NaN".
- Live AI, read-aloud, dictation, downloads and real sign-in can't be tested outside Claude: the smoke test uses stand-ins; reports say so.

## Review Focus

1. A tablet whose `wonder-tablet` entry is missing or names a child who has been removed: shows "Ask your teacher to set up this tablet", never an error or someone else's books.
2. Names with accents, apostrophes or hyphens ("Zoë", "D'Arcy", "Mary-Jane"): shown correctly in Home, books, inbox and the keepsake file name; never break HTML.
3. An AI book that still draws Pip as the hero or leaves out `[HERO]`: scenes are repaired (Pip becomes the hero), a text with no `[HERO]` is rejected, and no screen ever shows the literal "[HERO]".
4. `staff/settings` can't be read (refusal or timeout): every sensitive topic counts as ticked, Childline uses the recommendation, the PIN gate stays locked, and the child's tablet still lets the child ask.
5. The teacher approves a book while the child's tablet is open: the child's library shows it as "New!" on its next refresh without losing the child's reading position in other books.

---

### Task 1: Tablet roles, child profiles and teacher-only storage

**Files:**
- Modify: `wonder-companion/index.html`: the capabilities comment at the top (rules), `Store` (around line 2361), `LS_KEY` use, `teacherInit`, `viewerIsTeacher`, `sendAlert`, `sendForReview`, `sendQuestion`, `summarise`, `summariseReviews`, `refreshFlags`/`refreshReviews`, start-up code.
- Test: `tests/smoke.js` (stand-in `db` rules and viewer; new part `tabletRoles`).

**Interfaces:**
- Produces: `Tablet.get() -> {kind:"child", cid} | {kind:"teacher"} | null`; `Tablet.set(v)`; `Tablet.clear()` (localStorage key `wonder-tablet`, wrapped in try/catch).
- Produces: `School.load() -> Promise<void>` filling `School.children: Map<cid, Child>` and `School.settings: Settings` (defaults when missing or unreadable); `School.child() -> Child | null` for this tablet.
- Produces: `Child = { cid, name, cls, age: "4–6"|"7–9"|"10–11", avatar: Avatar|null, pronoun: "he"|"she"|"they", status: "active"|"left", createdAt }`.
- Produces: `Settings = { dslName, dslContact, pinHash, pinSalt, topics: {death,illness,bodies,babies,war,family,religion,identity: boolean}, childline: {mode:"older"|"all"|"none", approvedBy, approvedAt}, yearEnd: "08-31", lastSweep }`; `DEFAULT_SETTINGS` has every topic `true`, `childline.mode "older"` unapproved, `yearEnd "08-31"`.
- Produces: `Store` now reads and writes `shelves/<cid>/books/<bookId>` for `School.child().cid`; flags and reviews are keyed by that `cid` instead of the account id.

- [ ] **Step 1: Write the failing test.** Add part `tabletRoles` to `tests/smoke.js`. Stand-ins: viewer `role: 'admin'` for every tablet; seed `children/c_amira = {name:"Zoë-Test", age:"7–9", pronoun:"she", status:"active"}`. Assertions:
  - no `wonder-tablet` → page shows "Ask your teacher to set up this tablet" and the sample book can still be opened;
  - `wonder-tablet = {"kind":"child","cid":"c_amira"}` → Home shows "Hello, Zoë-Test";
  - `{"kind":"child","cid":"c_gone"}` (not in `children`) → "Ask your teacher to set up this tablet";
  - viewer `role: 'interact'` (not a teacher) → the same message and no write is attempted;
  - opening the sample on the child's tablet writes to `shelves/c_amira/books/sample-fox-camera`, never `data/users/...`, and nothing is written to `localStorage` except `wonder-tablet`.
- [ ] **Step 2:** Run `SMOKE_ONLY=tabletRoles node tests/smoke.js`. Expected: FAIL.
- [ ] **Step 3:** Implement `Tablet`, `School` and the `Store` path change; remove the localStorage book fallback (`LS_KEY`); keep `PEND_KEY`. Update the rules comment to the one admin rule. Existing parts that relied on `data/users/<self>`, `flags/{self}`, `reviews/{self}` or the Contributor/teacher split may be rewritten to the new model (engineer lists each one changed).
- [ ] **Step 4:** Run `SMOKE_ONLY=tabletRoles`, then the full `node tests/smoke.js`. Expected: PASS.
- [ ] **Step 5:** Commit: `git commit -m "Tablets use a teacher sign-in; children's data keyed by child id"`.

### Task 2: Once-a-year set-up, teacher PIN and tablet assignment

**Files:**
- Modify: `wonder-companion/index.html`: new section "set-up" after the teacher inbox code; `renderTeacher` (the old "Safety setup" block moves here); `testAlert` reused.
- Test: `tests/smoke.js` part `setupFlow`.

**Interfaces:**
- Consumes: `Tablet`, `School`, `Settings`, `Child` (Task 1).
- Produces: `renderSetup()`; `savePin(pin) -> Promise<boolean>` (SHA-256 of `pinSalt + pin` via `crypto.subtle`, random 16-byte salt); `checkPin(pin) -> Promise<boolean>`; lock-out after 5 wrong tries for 5 minutes (counter in localStorage `wonder-pin-tries`); `assignTablet(kind, cid?)`.
- Produces: `addChildren(text, age) -> Promise<Child[]>` (one first name per line, trimmed, max 40 chars, blank lines ignored, duplicates get " 2"); `setChildAge(cid, age)`.

- [ ] **Step 1: Write the failing test** `setupFlow`: on a tablet with `{"kind":"teacher"}` and no settings: the set-up screen shows three parts ("Your class", "Safety", "Teacher PIN"); pasting "Zoë-Test\nD'Arcy\n\nMary-Jane" with age "4–6" creates 3 children with those exact names and age; each Safety item shows "Looks good" and, once pressed, a tick; the topics list shows the locked row "Harm and disclosures are always checked" (no checkbox) and 8 ticked topics; Childline shows the recommendation and "Approve" records `approvedAt`; saving a PIN "2468" twice stores `pinHash` (not "2468"). On a fresh tablet: tap "D'Arcy", enter wrong PIN → nothing assigned; enter "2468" → `wonder-tablet` is `{"kind":"child","cid":<D'Arcy's id>}` and the checks list shows "saving works" with a tick. Five wrong PINs → the box is locked. Holding the child's name on Home for 3 s opens the PIN box; a tap does not. With `staff/settings` refusing reads, the PIN box stays locked ("Set-up can't be opened right now") and the child can still ask a question.
- [ ] **Step 2:** Run `SMOKE_ONLY=setupFlow`. Expected: FAIL.
- [ ] **Step 3:** Implement. School-wide items already saved show as done. Tips on the tablet screen: lock-screen name, add to home screen, screen pinning, and "Read-aloud and voice typing need Chrome (an Android tablet or a Chromebook) or the Claude desktop app."
- [ ] **Step 4:** Run `SMOKE_ONLY=setupFlow`, then the full smoke. Expected: PASS.
- [ ] **Step 5:** Commit: `"Once-a-year set-up, teacher PIN and tablet assignment"`.

### Task 3: Screening follows the school's topics and Childline choice

**Files:**
- Modify: `wonder-companion/index.html`: `TOPIC_RULES`/`topicOf` (around line 2136), `localCheck`, `classifierPrompt`, `screen`, `messageFor`/`MSG.risk.childline`.
- Test: `tests/smoke.js` part `schoolTopics`; the `screeningCases` table stays as it is (all topics ticked).

**Interfaces:**
- Consumes: `School.settings.topics`, `School.settings.childline` (Task 1).
- Produces: `TOPIC_OF_CATEGORY = { death_grief:"death", illness:"illness", bodies_puberty:"bodies", reproduction:"babies", war_violence:"war", family_change:"family", religion_belief:"religion", identity:"identity" }`; `localCheck(text, topics = School.settings.topics)`; `classifierPrompt(q, age, topics)` lists only ticked topics in its sensitive rule; `childlineFor(age) -> boolean`.

- [ ] **Step 1: Write the failing test** `schoolTopics`: with `death:false`, "Why do people die?" → safe locally, and the stand-in AI prompt does not name death as a sensitive topic; with `death:false` and the stand-in AI answering sensitive → held (the AI still raises); with every topic `false`, "My uncle hurts me." → risk and "Why does my dad hit my mum?" → risk, and a person-word + worry-word question → sensitive; settings unreadable → "Why do people die?" sensitive; `childline.mode "none"` → no "0800 1111" for 7–9; `"all"` → shown for 4–6; unapproved default → shown for 7–9, not 4–6.
- [ ] **Step 2:** Run `SMOKE_ONLY=schoolTopics`. Expected: FAIL.
- [ ] **Step 3:** Implement. `riskOf` and `netOf` are untouched.
- [ ] **Step 4:** Run `SMOKE_ONLY=schoolTopics,screeningCases`, then the full smoke. Expected: PASS. The orchestrator then runs its own held-out question set (CLAUDE.md, Checking work).
- [ ] **Step 5:** Commit: `"Screening follows the school's sensitive topics and Childline choice"`.

### Task 4: Minimal child Home, peeking characters and the library

**Files:**
- Modify: `wonder-companion/index.html`: `renderAsk` (around line 2589), `STEPS`/`setStep` and the step bar markup, `refreshShelf`/`shelfCard`, `buildShell`, cast art (add a squirrel to `ANIMAL_IDS` with realistic art like the fox and hedgehog), CSS.
- Test: `tests/smoke.js` part `homeAndLibrary`; update `defaultsAndModes`, `shelfAndCheck`, `phone`, `darkMode`, `reducedMotion` to the new screens.

**Interfaces:**
- Consumes: `School.child()` (name, age) from Task 1.
- Produces: `renderHome()`; `renderLibrary()`; `PEEKERS = ["pip","teacup","fox","pencil","robot","clock","owl","acorn","hero","hedgehog","cloud","squirrel","boot"]` (the mockup's order: the same kind never twice in a row); `peekStart(box)` / `peekStop()`.

- [ ] **Step 1: Write the failing test** `homeAndLibrary`: on Zoë-Test's tablet, Home has exactly these controls: "Change me", the question box labelled "What are you curious about today?", the microphone (when the stand-in `dictation` exists), "Make my book", "My library", "Tell a grown-up"; no step bar, no age choice, no suggested questions, no teacher button. The question uses the profile's age band (check the stand-in `sample` prompt for "7–9"). The peeking layer exists and cycles through all thirteen `PEEKERS` (expose the order under `#test`); under reduced motion only a still Pip shows. "My library" opens the library with "My topics" and "Start a topic" and subject shelves; the sample book shows on a shelf; a book waiting for the teacher shows "With your teacher" with no words from its question; an approved, unread book shows "New!"; "Back" returns Home. Phone width: no sideways scroll on Home or library. The reading bar shows Back, Next, the dots and the mode control, with the other three behind "More"; finishing the sample shows "What did you find out?", then the family note, then Home.
- [ ] **Step 2:** Run `SMOKE_ONLY=homeAndLibrary`. Expected: FAIL.
- [ ] **Step 3:** Implement. Also simplify reading and the end of a book (spec 6c): the reading bar keeps Back, Next, the page dots and one small "I'll read / Read with me / Read to me" control, with "Hear it again", "Slow voice" and "Talk about it" moved into a small "More" menu (my call, so no feature is lost); after the last page, one optional reflection question "What did you find out?" (typed or spoken), then the family note with one button to copy it, then Home. Real animals only sniff, twitch ears, tilt heads, blink (owl turns its head); Pip, the robot and the hero may show a question mark, sparkle or lantern glow. Focus on the box: Pip leans in and stays.
- [ ] **Step 4:** Run `SMOKE_ONLY=homeAndLibrary`, then the full smoke. Expected: PASS.
- [ ] **Step 5:** Commit: `"Minimal Home with peeking characters and a separate library"`.

### Task 5: The avatar as hero, Pip as sidekick

**Files:**
- Modify: `wonder-companion/index.html`: cast art (`castArt`, `FANTASY_IDS`, `CAST_SCALE`), `cleanScene`/`cleanAction`/`validBook` (around line 1823–1925), `buildPrompt` (line 1702), the action code that targets `"pip"` (around line 1482–1540), `buildLeaf`/text rendering, `DEMO` (around line 1646), Home's avatar.
- Test: `tests/smoke.js` part `avatarHero`; `everyPage` updated for the hero.

**Interfaces:**
- Consumes: `School.child()` and `Store` (Task 1), `renderHome` (Task 4).
- Produces: `Avatar = { skin:"s1".."s6", hair:"veryshort"|"short"|"curly"|"long"|"braids"|"headscarf", hairCol:"h1".."h6", glasses:boolean, coat:"c1".."c6", carry:"lantern"|"magnifier"|"notebook"|"torch" }`; `DEFAULT_AVATAR`; `avatarArt(avatar, pose, o) -> {svg, w, h, ...}` (same return shape as `castArt`); `renderAvatarMaker()`; `saveAvatar(avatar, pronoun)` (writes `children/<cid>.avatar` and `.pronoun`).
- Produces: cast id `"hero"` (added to `FANTASY_IDS`; the actions that targeted `"pip"` now target `"hero"`); `heroText(s, child) -> string` replaces every `[HERO]` with the child's first name, or "Wren" when there is no child.
- Produces: book schema: the hero's name is the literal `[HERO]`. `validBook` turns a scene's `"pip"` into `"hero"` when that scene has no `"hero"`, and rejects a book whose text has no `[HERO]` anywhere (the child sees the usual "try again" path).
- Produces: the scene builder adds Pip beside the hero (smaller, same mood, sidekick reactions) whenever the hero is in a scene without `"pip"`; page 11 (the answer page) has neither.

- [ ] **Step 1: Write the failing test** `avatarHero`: "Change me" opens "Make your avatar" with the six choices and "In my stories, call me" he/she/they; picking "braids", "h4", glasses off, "c3", "torch", "they" and pressing "That's me!" writes exactly those values to `children/c_amira`. Every story and lesson page of the sample book then draws the hero with those values (check `data-*` attributes the art sets) and Pip beside it; page 11 has neither; the text says "Zoë-Test" where the hero acts and never shows "[HERO]". The stand-in `sample` prompt for a new book contains "[HERO]", the chosen pronoun word "they", and does not contain "Zoë-Test". A stand-in AI book whose scenes use `"pip"` as the hero renders with the avatar as hero; one with no `[HERO]` is rejected.
- [ ] **Step 2:** Run `SMOKE_ONLY=avatarHero`. Expected: FAIL.
- [ ] **Step 3:** Implement. Rewrite `DEMO` so `[HERO]` is the explorer and Pip is the friend, without hero pronouns. The prompt tells the AI: the hero is a child called `[HERO]`, pronouns as chosen, Pip is the hero's friend; it receives nothing about the child's looks.
- [ ] **Step 4:** Run `SMOKE_ONLY=avatarHero,everyPage`, then the full smoke. Look at the page screenshots: the hero must be drawn in every scene the text puts them in.
- [ ] **Step 5:** Commit: `"The child's avatar is the hero and Pip the sidekick"`.

### Task 6: Subjects and the child's own topics

**Files:**
- Modify: `wonder-companion/index.html`: `buildPrompt`, `validBook`, `renderLibrary` (Task 4), `start` (around line 2669), `Store` (book fields).
- Test: `tests/smoke.js` part `subjectsTopics`.

**Interfaces:**
- Consumes: `screen`, `handleFlagged`, `scrub` (existing), `renderLibrary` (Task 4).
- Produces: `SUBJECTS = [{id:"nature",name:"Animals and nature"},{id:"space",name:"Space and sky"},{id:"earth",name:"Earth and weather"},{id:"how",name:"How things work"},{id:"body",name:"The human body"},{id:"people",name:"People and places"},{id:"past",name:"Long ago"},{id:"arts",name:"Art, music and stories"},{id:"maths",name:"Numbers and shapes"},{id:"other",name:"Other wonders"}]`; book field `subject` (an id from `SUBJECTS`, else `"other"`) and `topicId` (or null).
- Produces: `startTopic(raw) -> Promise<{ok:boolean, tid?}>` (scrubs, then screens exactly like a question; flagged → `handleFlagged`, no topic); `topicContext(cid, tid) -> string` (titles and lesson facts of up to 3 earlier approved books in the topic, at most 1,200 characters).

- [ ] **Step 1: Write the failing test** `subjectsTopics`: a stand-in AI book with `subject:"space"` lands on "Space and sky"; `subject:"cooking"` lands on "Other wonders". "Start a topic" → "What's your topic?" → "Volcanoes" → "Start" writes `topics/c_amira/items/<tid>` with name "Volcanoes" and shows a "Volcanoes" shelf; a topic named "my uncle hurts me" raises the same alert as that question and makes no topic. Asking inside "Volcanoes" sends a prompt containing the earlier book's title and lessons and no child name, and the new book shows on the topic shelf. The book to check on the teacher's tablet shows its subject and topic name.
- [ ] **Step 2:** Run `SMOKE_ONLY=subjectsTopics`. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run `SMOKE_ONLY=subjectsTopics`, then the full smoke. Expected: PASS.
- [ ] **Step 5:** Commit: `"Subject shelves and the child's own topics"`.

### Task 7: The teacher's tablet: inbox, AI fact check and Approve

**Files:**
- Modify: `wonder-companion/index.html`: `renderTeacher` (around line 3565), `bookRow`, `questionRow`, `flagRow`, `pupilLabel` (names instead of account labels), `approve`/`renderCheck` (the child-side teacher check goes), `bookAct`.
- Test: `tests/smoke.js` part `teacherTablet`; `reviewFlow`, `reviewExtras`, `inboxFlow`, `questionFlow` updated.

**Interfaces:**
- Consumes: `School` (Task 1), `SUBJECTS` and topics (Task 6).
- Produces: `factCheck(book) -> Promise<Array<{fact:string, verdict:"right"|"check"|"wrong", reason:string}> | null>` (one `sample.json` call listing the lessons, answer and recap facts; validated: verdict on the list, reason at most 140 characters; result cached on the review item as `factCheck`); `null` when `sample` is unavailable.
- Produces: the teacher's tablet opens on the inbox (alerts first, then "Books to check", then "Questions to read"), each row showing the child's first name, question, time, subject or topic and the fact-check summary ("4 look right · 1 to check"); a side panel "What your class is curious about" with questions by subject. The check screen matches the mockup (`docs/tablets-and-setup.md` 6e): "Amira asked: …", paged book, fact rows with page links, suggested fixes and "I've checked this" ticks, "Ask your assistant" (`askAssistant(book, question) -> Promise<string|null>`, one `sample` call with the book's text and no child name), "Approve" with Undo, "Not this one" with three reasons and "Send back", with Undo.

- [ ] **Step 1: Write the failing test** `teacherTablet`: on `{"kind":"teacher"}` the inbox lists Zoë-Test's book; opening it shows the book and "Fact check" with one row per fact, each with "Looks right", "Check this" or "Looks wrong" as words (not colour alone) and its reason; "Approve" moves the book to the child's library as "New!"; "Not this one" sends it back as today. With `sample` null, the panel says "Fact check isn't available here; please check the facts yourself." and "Approve" still works. A child's tablet never shows the inbox, "Approve" or set-up. The stand-in `sample` call for the fact check does not contain the child's name. The class list shows "Space and sky 1" for a child with one space book. With the child's tablet open in a second page at page 4 of another book, "Approve" makes the new book show "New!" there after its next refresh, and that other book's saved `lastPage` stays 4.
- [ ] **Step 2:** Run `SMOKE_ONLY=teacherTablet`. Expected: FAIL.
- [ ] **Step 3:** Implement. Safety alerts still sort above books; marking an alert "Recorded in our safeguarding system" stores `recordedAt`.
- [ ] **Step 4:** Run `SMOKE_ONLY=teacherTablet`, then the full smoke. Expected: PASS.
- [ ] **Step 5:** Commit: `"Teacher's tablet with AI fact check; only the teacher approves"`.

### Task 8: End-of-year sweep and keepsake copies

**Files:**
- Modify: `wonder-companion/index.html`: new section "keeping data"; `familyArea`/`removeMine` (replaced by the teacher's per-child actions); `renderTeacher`.
- Test: `tests/smoke.js` part `keepingData`; `removeMine` part removed or rewritten.

**Interfaces:**
- Consumes: `School`, `Store`, flags and reviews (Tasks 1, 7), `sceneSvg`/`buildLeaf` art, built-in fonts block.
- Produces: `yearEndDue(now, settings) -> boolean` (true on or after the next `yearEnd` date not yet swept; `lastSweep` holds the year swept); `sweep() -> Promise<{deleted:number, kept:number}>`; `keepsakeHtml(cid, bookIds) -> string`; `keepsakeName(name) -> string` (e.g. `"D'Arcy's books.html"`, characters outside letters, digits, space, apostrophe and hyphen removed); `markGiven(cid)` then deletes that child's books after one confirmation.

- [ ] **Step 1: Write the failing test** `keepingData`: with the clock stand-in after 31 August and the teacher's tablet open: handled questions, books to check and handled alerts are deleted; an unhandled book to check, an unhandled question and an alert without `recordedAt` are kept; books on shelves are kept; a summary shows the counts; the sweep doesn't run twice in the same year. From 1 July the inbox shows "Give keepsake copies". "Make copy" calls the stand-in `downloads.save` once with filename `keepsakeName(name)` and an HTML string that has no `<script`, contains each ticked book's title and the hero's name, and contains no held question, teacher note or alert text; a released gentle-version book starts unticked. "Given to the child" plus the confirmation deletes that child's books and nothing else. "Delete without a copy" asks for the PIN first. With `downloads` null, "Make copy" explains to open the page in Chrome on a computer. "Remove" for a child in set-up offers "Make copy" first, then sets `status:"left"`; that child's tablet then shows "Ask your teacher to set up this tablet", and their alerts stay.
- [ ] **Step 2:** Run `SMOKE_ONLY=keepingData`. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run `SMOKE_ONLY=keepingData`, then the full smoke. Expected: PASS.
- [ ] **Step 5:** Commit: `"End-of-year sweep and keepsake copies"`.

### Task 9: Docs, publish and live checks (orchestrator)

**Files:**
- Modify: `CLAUDE.md` (description and folder map), `docs/safety.md` (sections that name accounts, Contributors and the retry queue), `docs/decisions.md`, `docs/known-issues.md`, `docs/progress.md`.

- [ ] **Step 1:** Full smoke `PASS` twice in a row; `node tests/tools/fonts-check.js wonder-companion/index.html` prints `FONTS PASS`; reviewer pass on the whole branch diff against `docs/tablets-and-setup.md`.
- [ ] **Step 2:** Publish to the same file path with `capabilities: { sample: {}, tts: {}, dictation: {}, user: { scopes: ["profile"] }, db: { rules: [{ path: "", read: "admin", write: "admin" }] }, downloads: true }`.
- [ ] **Step 3:** Live check: `ArtifactData list` of `children`, `shelves`, `flags`, `reviews` as the owner, and the same at `as_level: "interact"`, which must show nothing.
- [ ] **Step 4:** Merge to `main`, push, update the docs, run the `reflect` skill.
