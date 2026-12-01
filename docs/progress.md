# Progress

## Done
- 2026-11-27: Prototype v1 published. It has an ask screen with age bands and example questions,
  AI story writing in a random story form, a teacher check, and four chapters, each with an
  obstacle, a hidden clue and three choices. It also has a villain meter, a finale, a reflection
  step with "Actually, that's not what I was curious about", and a family note to copy. The
  sample fox-camera story works without AI.
- 2026-11-27: Set up the orchestrator and workers (CLAUDE.md, docs, agents and the reflect skill).
- 2026-11-27: Added `tests/smoke.js` (written by a Haiku builder). It found that answer buttons
  showed before the clue in the local file; fixed by adding `[hidden]` to the page's CSS. Also
  fixed the story title running under the mischief meter on phones. Published as version 3.
  The test passes.
- 2026-11-27: Research on story structures, choice patterns and clue design written to
  `docs/storytelling.md` (Sonnet worker, 27 sources).
- 2026-11-27: Engine v2 published as version 4 (engineer, then reviewer, then one round of fixes).
  The animation acts out every choice with 35 action steps; consequences carry forward (villain
  power, hearts, backpack, locked and unlocked choices); six clue kinds plus a clue revealed by
  each consequence; three endings; "Try a different path". Reviewer findings fixed: kinder
  `validStory`, stricter locks, dark-mode button contrast, empty-backpack theft, animations
  leaking into the next scene, pronouns in captions, reduced-motion pacing. Smoke test passes.

- 2026-11-27: Changed direction to an animated storybook (user request). New research in
  `docs/storybook.md`. The engineer built it; the reviewer failed the first version with 12
  findings (saving the place, the Ask screen inside Claude, "Hear it again", full-read counting,
  shared tablets and more), and I found two more (literal "nullnull" on the shelf, and a villain
  who looked like a fox). All 14 fixed with a test for each. Published as version 5.

- 2026-11-28: Child safety released as version 6 (merged from `safety-features`). Personal
  details are scrubbed; questions are screened by a local word check and an AI check into safe,
  sensitive and risk; flagged questions go to a teacher inbox (Editors and the owner); teachers
  approve every AI-written book; questions the AI couldn't check, or whose book failed, arrive as
  questions to read, so every question a signed-in child asks reaches a teacher. Also: Tell a
  grown-up on every screen, a families' notice, Remove my books and questions, DSL setup with a
  test alert, Raise as a safety alert, and a teacher-only Try the safety check panel. Built over
  six engineer rounds and five review rounds; held-out testing showed the word check alone holds
  about 60-80% of unseen risk questions, which is why teacher reading is the main protection.
  Access rules checked on the live page with a probe record (teachers see flags, children don't).
- 2026-11-29: New session from a handoff. Applied the approved reflect edits A–F to CLAUDE.md and
  the engineer and reviewer agents. Built the fonts into the page (builder), so it makes no outside
  requests; the full smoke test then failed in `accountAndVoice`, and the engineer traced it to an
  older race in the save throttle (a change during a save was written 80 ms later) and fixed it.
  Checked with a direct timing test (old page: saves 80 ms apart; fixed: 2000 ms) and a full smoke
  PASS. Published as artifact version 7 (same URL). Set up the `wonder-companion` cloud environment
  for research. Found that claude.ai is for adults, so the user chose teacher-led tablets now and a
  school-run version later. Drafted `docs/tablets-and-setup.md` (picture profiles, teacher and DSL
  PINs, a seven-step set-up screen, chosen sensitive topics, Childline approval, end-of-year
  deletion and keepsake copies); a reviewer checked it for gaps. Awaiting the user's approval.
- 2026-11-29 to 2026-12-01: **Teacher-led tablets build** (design `docs/tablets-and-setup.md`, plan
  `docs/superpowers/plans/2026-11-29-teacher-led-tablets.md`), built as Tasks 1-8 plus a final fix wave.
  - Task 1: tablets and the school's records (one tablet per child, all signed in with a teacher's
    account, one admin-only storage rule). Task 2: once-a-year set-up and the teacher PIN. Task 3:
    school-chosen sensitive topics. Task 4: the new Home, the peeking characters and the library.
    Task 5: the avatar maker and the avatar as hero with Pip as sidekick (`[HERO]` in stored text).
    Task 6: subject shelves, the child's own topics and topic-name screening. Task 7: the teacher's
    tablet (inbox, AI fact check, Approve and Undo). Task 8: the year-end sweep and keepsake copies.
  - Final fix wave: names masked for the AI (this tablet's child `[HERO]`, others "my friend",
    ignoring accents and apostrophe style), cancelled checks filed for a teacher, no child Delete,
    "Given to the child" refuses while approved books have not reached the shelf, bounded first
    waits, no PIN in the test hook, a late shelf read, and the top-of-page capabilities comment.
  - How it was checked: each task by the engineer, then the reviewer (all but Tasks 1 and 3 needed one
    or two fix rounds), then the orchestrator's own full smoke runs (the screening counts stayed the
    same throughout) and the fonts check. The orchestrator also ran fresh held-out screening checks
    kept outside the repo: 57 questions (the ticked-topics prompt came out identical and none-ticked
    kept every harm check) and 28 topic names (each routed exactly like the same words as a question).
    Those checks found the six phrases the local word check lets through (see known-issues).
  - Mockup: the library shelf fix in the design canvas is Version 8 (checked, all 7 boards pass).
  - The smoke test now runs its parts in 3 worker processes (about 4-6 minutes, was about 10); a
    failure in any worker fails the run. `SMOKE_JOBS=1` runs one after another.
  - Not yet published. This version needs the `downloads` capability.

## Repository
- GitHub: https://github.com/cuongsimon-glitch/wonder-companion (public since 2026-11-27), `main` pushed
  2026-11-27. Push new commits with `git push`.

## Next
1. Publish this version (the orchestrator, with the user's go-ahead), listing the capabilities
   including `downloads`.
2. Live checks inside Claude: a live AI book, the AI fact check, read-aloud, voice typing, real
   downloads of a keepsake copy, real teacher sign-in on a child's tablet, and the DSL trying real
   examples in "Try the safety check".
3. School decisions still open: the safety lead's (DSL's) name, a DPIA (privacy impact assessment)
   with retention periods, and confirmation from Anthropic that teacher-led use with children on
   claude.ai is allowed. The user was also asked whether a child should ever be able to delete a book
   (currently not).
4. Then write `docs/school-app-plan.md`: the school-run version on the Claude API.

## Suggested, not agreed
- "Wonder next": suggest follow-up questions from the book and the child's shelf.
- Teacher class view beyond the "What your class is curious about" panel (a dashboard of stories).

## Not yet tested
- Outside Claude nothing live can be tested: live story writing, the AI fact check, read-aloud,
  dictation, real downloads and real sign-in all ran only against stand-ins.
- A real tablet with a child: touch press-and-hold on the name, type sizes and words per page, and
  whether the peeking characters feel calm.
- The six phrases in known-issues on the live AI check.
