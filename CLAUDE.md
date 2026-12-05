# Wonder Companion

A prototype of the AI learning companion for Wonder School, an early-years and primary school
with a daily Wonder block where children follow their own questions.

**How it is used.** It is teacher-led. Every tablet, one per child plus the teacher's own, is signed
in with the teacher's claude.ai account, so children have no accounts. Each child's tablet is set
once to that child and opens on "Hello" and the child's first name. A teacher sets the school up once a year
(class, the school's town or area, safety lead, sensitive topics, Childline, and the school year's
start and end dates as DD/MM/YYYY) and chooses a teacher PIN; the
PIN keeps set-up and tablet changes away from children (press and hold the child's name for 3
seconds, then the PIN). The design basis is `docs/tablets-and-setup.md`.

**What a child does.** A child asks any question. The AI writes an animated picture book that
answers it: a cover and 12 pages with three lessons, a try-fail-try-fail-succeed arc that ends in
triumph, a realistic answer page and a recap. The child's own avatar (made in the avatar maker) is
the hero. The stored text says `[HERO]`, the page puts the child's name in when it shows the book,
and the AI never receives the name. Pip (a leaf-sprout head, a saffron raincoat and a lantern) is
the hero's sidekick, and Pip, a robot, real animals and friendly objects peek in and out around the
question box. Every page has a pen-and-wash watercolour illustration built from what its text says,
with gentle animation. Reading is a full-screen picture with the words as subtitles and one "Voice on / Voice
off" button; each lesson is one short marked line, and the child can tap a word to hear it. A book ends
with "I wonder…": 2-3 questions the child can tap to ask next. When a teacher approves a book, the
child's Home shows only its glowing cover until they reach the last page. Books live in a separate library with shelves by subject (made automatically) and the child's
own topics, where each new book builds on the earlier ones.

**Safety and the teacher.** Every question (and every topic name) is scrubbed of personal details and
screened in two tiers (risk of harm, sensitive topic) by a local word check and an AI check. The
school chooses which sensitive topics are held for a teacher chat; the harm and disclosure checks
can never be switched off. Every question a child asks reaches a teacher. On the teacher's own
tablet the inbox shows safety alerts first, then books to check and questions to read. An AI
assistant checks each book's facts, and only the teacher presses Approve (with Undo). At the end of
the school year a sweep deletes handled items, and each child's books are deleted only after a
keepsake copy (one `.html` file per child) has been given. Safety rules are in `docs/safety.md`.

**Parents' evening.** On the teacher's tablet a "Reports for parents' evening" section makes a Wonder
Journey report for each child (one at a time or "Make all" for a class): the child's book covers with
their own questions, a few lessons, a paragraph the AI writes, things to try at home and places to visit
near the school. No marks, comparisons, labels or jobs. The AI gets masked text only; the teacher reads,
edits and presses "Looks good"; then "Show" puts the report alone on screen for the family (leaving needs
the teacher PIN, even after a reload) and "Save a copy" makes one `.html` file to email or print. Design:
`docs/superpowers/specs/2026-12-01-child-journey-report-design.md`.

It is one self-contained HTML page published as a claude.ai Artifact
(https://claude.ai/artifact/TkopEveNKNjwu94PrGGsr8). It uses six capabilities: `sample` (live story
writing and the fact check), `tts` (read-aloud), `dictation` (voice input), `user` (the profile),
`db` (all storage, with one admin-only rule) and `downloads` (keepsake copies). These work only when
the page is opened in Claude. The built-in sample book about the fox camera works anywhere. The
design basis for the books is `docs/storybook.md`, which builds on `docs/storytelling.md`.
To republish: check with `get_artifact` that the live version is the last one recorded in `docs/progress.md`,
then `publish_files` with that `base_version`. If someone else published in between, read and diff the live
copy first.

## Folder map
- `wonder-companion/index.html`: the whole app. It holds the styles, the painted SVG scenes, the
  book prompt, the flow (set-up, Home, library, Read, Reflect, Family note, and the teacher's inbox
  and check) and the sample book `DEMO`.
- `tests/smoke.js`: the end-to-end check (see below).
- `tests/tools/fonts-check.js`: checks the page's built-in fonts and that it makes no outside requests.
- `tests/tools/dc-check.js`: checks a design-canvas mockup folder (used for the mockups, not the page); run it on a folder holding `canvas.json` and every artboard file.
- `docs/tablets-and-setup.md`: the approved design for teacher-led tablets, set-up, avatars and
  keepsake copies.
- `docs/superpowers/plans/2026-11-29-teacher-led-tablets.md`: the build plan for that design (Tasks 1-8).
- `docs/superpowers/specs/2026-12-01-child-journey-report-design.md` and
  `docs/superpowers/plans/2026-12-01-wonder-journey-report.md`: the Wonder Journey report's design and plan.
- `docs/progress.md`: what's done and what's next.
- `docs/decisions.md`: decisions and the reasons for them.
- `docs/known-issues.md`: gotchas and open problems.
- `docs/safety.md`: the design basis for screening, the teacher inbox and children's data.
- `.claude/agents/`: the four workers (scout, builder, engineer and reviewer).
- `.claude/skills/reflect/`: the end-of-session review.

## How to check the app
Run `node tests/smoke.js` from the repo root. It must print `PASS` and exit 0. A full run takes
about 4-6 minutes because it shares its parts between 3 worker processes by default; use a
15-minute timeout. `SMOKE_JOBS=1` runs the parts one after another, `SMOKE_TIMES=1` prints how long
each part took, and `SMOKE_ONLY=name,name` runs chosen parts. A failure in any worker fails the
whole run. It loads the page with `#fast` and covers: set-up with the PIN; each kind of tablet (a
child's, the teacher's, one not yet set up); the avatar maker and the avatar as hero in every page
of the sample book; the library, subject shelves and topics; screening on long lists of questions
(including with topics unticked) and topic names; the teacher's inbox, fact check, Approve and
Undo; the year-end sweep and keepsake copies; the school year's dates (`schoolYear`); Wonder Journey
reports (`reportData`, `reportScreens`, `reportShow`, including a real touch swipe); paging by button, keyboard and swipe; read-along
captions; resuming a book; a phone width, dark-mode contrast and reduced motion; stand-in
`db`/`user`/`tts`/`sample`/`downloads` capabilities (including refusals and a late answer); that the
child's name never reaches the AI; and that no screen shows "null", "undefined" or "NaN". Any page
error fails it. Screenshots go to `$SMOKE_OUT` or `/tmp/wonder-smoke` (pass a fresh folder; old
files stay); look at them, since PASS doesn't judge whether a picture matches its text.

Also run `node tests/tools/fonts-check.js wonder-companion/index.html`; it must print `FONTS PASS`.

A "Done when:" check names these commands or the exact clicks and what must appear. Live AI,
read-aloud, dictation, real downloads and real sign-in can't be tested outside Claude. Say so rather
than claim they work.

## Rules

### Roles
- You (the main session) are the orchestrator. You plan, write briefs and check results.
  You don't do bulk work yourself when a worker can do it.
- Pick the worker by how hard the job is:
  - **Haiku workers** take quick, clearly defined work. `scout` finds files and answers
    questions about the code. `builder` does renames, formatting, running tests and small
    changes to an exact brief.
  - **Sonnet workers** take work that needs judgment. `engineer` builds features across
    several files and fixes bugs with no obvious cause. `reviewer` reviews diffs.

### Briefs
Every brief states:
1. **Goal**: what should be true afterwards.
2. **Files to read**: exact paths.
3. **Done when:** a check that can be run or seen, such as a command or what a screenshot must show.
4. **Tests this replaces:** which existing test checks the change makes obsolete, and that the worker may update them.
5. **Constraints:** paste the plan's Global Constraints (or the design's binding rules) into the brief; a task's own section doesn't carry them.

### Checking work
- Before accepting any worker's output, run its check yourself.
- If it fails, send it back with the failure output.
- If a Haiku worker fails the same check twice, give the job to `engineer` instead.
- Never pass on a worker's report unchecked.
- For any change to screening or word lists, test it yourself on a fresh set of questions the worker has never seen, kept outside the scratchpad; a worker's score on its own lists doesn't count.
- Before handing out a plan, check every function name it gives against the code (grep) and every rule it states against the design's exact words.
- Any text the AI writes that a child will see must be listed in the teacher's book check.
- Safety screening: nothing may lower a tier, and every question a child asks must reach a teacher; reject any change that adds an exception. The one exception is the school's own choice of sensitive topics on the set-up screen; harm and disclosure checks can never be switched off.
- Before ruling on dates, deletion or retention, list the cases the rule must handle (a brand-new school, a correction, the year boundary) and put them in the fix's "Done when:".
- When asking the user to publish, ask in the same question for permission to write and delete one probe record for the live access check.
- If a worker stops at a usage limit, commit its changes as a snapshot on the feature branch, then resume the same worker with SendMessage after the reset.

### Sessions
- **Start of every session:** read this file and the three files in `docs/`.
- **End of every session:** update `docs/progress.md`, add new decisions to `docs/decisions.md`
  and new gotchas to `docs/known-issues.md`. Then run the `reflect` skill to propose skill or
  CLAUDE.md edits, with evidence from this session. The user approves them before you apply them.
  Record the live app's and the mockup canvas's current version ids in `docs/progress.md`.
- Write a check's result into the docs only after it has finished.
