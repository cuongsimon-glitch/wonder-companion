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

- 2026-12-01: **Wonder Journey report for parents' evening** (new chat from handoff #3; branch
  `claude/pensive-albattani-xoj130`, which carries the whole teacher-led tablets build).
  - Brainstormed with the user, design approved (draft 3, after a builder check and two answers), mockup
    approved (canvas Version 10: Reports, ReportCheck, ReportShow, updated Set-up), plan approved
    (`docs/superpowers/plans/2026-12-01-wonder-journey-report.md`).
  - Task 1: the school year's start and end dates (DD/MM/YYYY) and the town or area in Set-up; the sweep
    and keepsake window follow the dates (swept by date, a pending sweep when the end moves more than
    92 days later, migration of old settings). Two fix rounds after review.
  - Task 2: report data, one masked AI request per report, validation, `reports/<cid>`, deletion in the
    sweep, the keepsake actions and when a child leaves. Fix: the whole class list loads first.
  - Task 3: the Reports section (Make report, Make all) and the check screen (ticks, Take out, the
    paragraph, Looks good, Make again). Fix: a failed Make again keeps the teacher's report.
  - Task 4: Show on the evening (PIN to leave, survives a reload; only `wonder-showing` = "1" in the
    browser) and Save a copy. Fixes: no child id in browser storage; real touch swipe.
  - Final whole-branch review: two Important gaps fixed (books arriving after a report start unticked;
    topic names masked) plus six small fixes.
  - How it was checked: each task by the engineer, the reviewer and the orchestrator's own full smoke
    run, fonts check and screenshots; screening code unchanged throughout (no held-out screening test was
    needed). The final code (after the final review's fixes) passed the full smoke twice in a row,
    FONTS PASS, and the screening code is byte-identical.
  - Published 2026-12-01 as artifact Version 8 (version id 1796156700-c457, same URL, runtime contract
    0.2.99) with `downloads`. Live check: every collection empty and nothing visible at `as_level: "interact"`;
    the stored rule is read and write admin only. A probe-record write was blocked by the session's
    permission check, so the rule is not yet proven with a record in it.
  - Merged into `main` (fast-forward to 0762825) after a full smoke PASS and FONTS PASS on the merged result.

- 2026-12-04 to 2026-12-05: **Version 10, the child's screens** (branch `claude/clever-ritchie-rfoody`, final app
  commit `b93f6e2`). Design `docs/superpowers/specs/2026-12-04-version-10-child-screens-design.md`, plan
  `docs/superpowers/plans/2026-12-04-version-10-child-screens.md`, mockup canvas version 1796412234-86c6.
  - Built: lesson lines and "I wonder" questions in the book prompt (no "Pip is pretend"); full-screen reading
    with subtitles and one Voice on/off button; the "I wonder…" and "See you next time!" end screens (reflection
    and family note removed); the glowing cover on Home with the 30-second child check; the teacher's inbox
    showing new items by itself every 30 seconds; review fixes (dictation guard, finished at the last page,
    tapped question kept, focus-safe inbox, wonder questions in the teacher's check).
  - How it was checked: each task by the engineer and the orchestrator's own full smoke run, fonts check and
    screenshots; a whole-branch review by the reviewer, then fixes. Screening code byte-identical since the
    plan (no held-out screening test needed). Final orchestrator run on `b93f6e2`: full smoke PASS (exit 0),
    FONTS PASS.
  - Published 2026-12-05 as artifact Version 10 (version id 1796459529-2971, same URL, runtime contract 0.2.99,
    the same six capabilities and one admin-only rule). The live copy was first checked: it was Version 9.
  - Access check after publishing (user's permission): one record `probe/access-check-2026-12-05` written as
    the owner; the owner could read and list it; at `as_level: "interact"` a get found nothing and at `"view"` a
    list found nothing; at `"interact"` an update and a new write were both refused and the record was unchanged;
    then it was deleted and the collection is empty.
  - Copied into `main` (fast-forward) after the checks above.

- 2026-12-05: **Version 10.1**, two small changes the user asked for: the page footer sentence ("The facts are
  real, and a teacher checks them…") removed (`18cf781`), and "My library" moved to the top of Home beside
  "Tell a grown-up" as a solid teal button with its "n new" badge (`1ce7273`, new smoke part `libraryTop`; the
  glowing-cover screen still has no library button). Also fixed a stale wait in `subjectsTopics`. Orchestrator's
  full smoke PASS (exit 0) and FONTS PASS on `1ce7273`; screenshots looked at (tablet and phone, light and dark).
  Published 2026-12-05 as version id 1796511532-a4f7 (same URL, contract 0.2.99, same six capabilities and
  admin-only rule). Access check repeated with `probe/access-check-2026-12-05b`: owner could read and list it;
  `interact` get and `view` list found nothing; `interact` update and new write refused, record unchanged; then
  deleted, collection empty. Copied into `main`.
- Version ids at the end of 2026-12-05: live app `1796511532-a4f7` (Version 10.1); mockup canvas
  `1796479655-53ba` (it changed after this session's last canvas publish, `1796412234-86c6`, not by Claude;
  read the canvas files before the next canvas publish).
- 2026-12-08: **Version 10.2** (branch `claude/adoring-cori-s0mwyn`). From the user's iPhone test and two requests:
  - Set-up's "This tablet" names ("Who is this tablet for?") update at once when children are added or removed
    (user: a new child didn't show there until Set-up was reopened). Builder, `6417e24`.
  - Read-aloud: where Claude's voice isn't offered, the tablet's own voice prefers a downloaded "Premium", then
    "Enhanced" voice (on-device only, `en-GB` first). Builder, `3848ac4`. Real iPhone voices not tested yet.
  - A **Class** button on the teacher's inbox (Set-up · Class · Refresh) opens "Your class" alone: add children,
    change an age range, Books, Remove, and "Back to the inbox" (user asked for adding and removing children after
    set-up to be easier). A tablet waiting to be set up re-reads the class list every 30 seconds and when the screen
    comes back, only redrawing if the names changed and never while the PIN box is open or a pick is under way.
    Engineer, `60cecea`; reviewer: nothing must-fix, one minor fix applied (`bc459f1`); smoke part `classView`.
  - The page's search description added (`e45716e`), as the publishing guide asks.
  - Checked by the orchestrator: full smoke PASS (exit 0) on `bc459f1`, FONTS PASS and the `setupFlow`, `classView`,
    `deviceVoice` parts PASS on `e45716e`; class view screenshots looked at (1280 and 390, light and dark).
  - Published 2026-12-08 as version id 1796739535-88c1 (same URL, contract 0.2.99, same six capabilities and
    admin-only rule). Before publishing, the live version was the recorded `1796511532-a4f7`; its file differs from
    `1ce7273` only by a short head line the server adds. Access check with `probe/access-check-2026-12-08`: owner
    could read and list it; `interact` get and `view` list found nothing; `interact` update and new write refused,
    record unchanged; then deleted, collection empty. The live database held 21 documents before the check.
- Version ids at the end of 2026-12-08: live app `1796739535-88c1` (Version 10.2); mockup canvas not changed by this
  session (last seen `1796479655-53ba`).

## Repository
- GitHub: https://github.com/cuongsimon-glitch/wonder-companion (public since 2026-11-27), `main` pushed
  2026-11-27. Push new commits with `git push`.

- 2026-12-01: **Access proved on the live page with a test record** (new chat from handoff #4, user's
  permission). One record `probe/access-check-2026-12-01` written as the owner: the owner could read it;
  at `as_level: "interact"` and `"view"` a get and a list found nothing; at `"interact"` an update of it and
  a new write were both refused, and the record was unchanged afterwards; then it was deleted and the
  collection is empty. So only the teacher's account (the page's owner) can read or write the records.
  Also found: one old test book from 2026-11-27 ("why do i have to do chores?", made on version 5) in the
  owner's own private `data/users/` area. Version 8 does not read that area. Deleted with the user's OK the
  same day; that area is now empty too.
- 2026-12-01: The user confirmed that a child has no Delete button (the open question from 2026-11-29).
- 2026-12-01: **Teacher's tablet demo** (`tests/tools/teacher-demo.js`, engineer; run and screenshots
  checked by the orchestrator). It opens the local page as the teacher's tablet with a made-up class of 8
  (Robins) and stand-in storage. Every child shows in "What your class is curious about", in "Reports for
  parents' evening" and in Set-up's "Children in the school". The inbox opens by itself and lists every
  waiting item, oldest first: 1 safety alert, 5 books to check, 2 questions to read ("Teacher (8)"). A book
  that arrives while the inbox is open only changes the count; it appears after reopening (see known-issues).
- 2026-12-01: `docs/live-checks.md`: the step-by-step live checks for Version 8, for the user to run inside Claude.
- 2026-12-02: **First live test by the user** (iPhone, Claude app, dark mode; their notes "Wonder Issues and
  changes"). A live AI book was written and shown (a test child, a book about why cars go fast, three lessons).
  Found: (1) on every lesson and answer page the lesson text ran two or three letters per line; cause: the
  teacher's fact-check styles (`.fact`) also hit the child's lesson box, giving its text a 28 px column at
  every screen width (measured at 390 and 1280 px; the smoke test passed because it doesn't judge how text
  looks); (2) read-aloud said nothing: Claude's `tts` isn't offered in the Claude iPhone app (as expected from
  known-issues). The user also asked for: a Refresh button on the teacher's tablet; simpler child screens
  (full-screen picture, words as subtitles, lessons inside the subtitles, a pulsing button to enter the story);
  no "What did you find out?"; no "Pip is pretend" lines, ending instead with imagination and a choice of
  another question or leaving the tablet; a record of worries about home with patterns, the designated
  person's judgement and a per-child page with comments; and, for later, three age ranges.
  Order agreed: Version 9 fixes now (design `docs/superpowers/specs/2026-12-02-version-9-fixes-design.md`,
  plan `docs/superpowers/plans/2026-12-02-version-9-fixes.md`), then the child's screens, then worries about home.
- 2026-12-02 to 2026-12-03: **Version 9** (branch `claude/hopeful-albattani-h86719`, app commit `c309684`).
  - Task 1: the lesson and answer text fills its box again (the teacher's fact-check styles now only apply
    inside `#factList`); smoke part `lessonBox` measures the text width at 390 and 1280 px.
  - Task 2: a "Refresh" button on the teacher's inbox, beside Set-up. The 2-minute check turns it into
    "Refresh (<n> new)"; pressing it redraws the lists in place, keeping the scroll position and unsaved notes;
    a failed read keeps what was shown and says so. Smoke part `inboxRefresh`.
  - Task 3: when Claude's voice isn't there (the Claude iPhone and iPad apps), read-aloud uses the tablet's own
    on-device voice (`speechSynthesis`, `localService` voices only, `en-GB` first); the first tap unlocks it on iOS.
    Smoke part `deviceVoice`. Not tested on a real iPhone (stand-ins only).
  - Checked: the engineer and reviewer for each task and a final whole-branch review with one fix round; the
    orchestrator's full smoke runs (3 runs: 2 PASS, 1 failed only on the known `resuming` flake, which passed
    alone 3 times), FONTS PASS, and the screening code and counts unchanged.
  - Published 2026-12-03 as artifact Version 9 (version id 1796257580-f888, same URL, runtime contract 0.2.99,
    the same six capabilities and one admin-only rule). The live copy was first checked: it was Version 8 exactly.
  - Access check after publishing (user's permission): one record `probe/access-check-2026-12-03` written as
    the owner; the owner could read it; at `as_level: "interact"` and `"view"` a get and a list found nothing; at
    `"interact"` an update and a new write were both refused and the record was unchanged; then it was deleted
    and the collection is empty.

## Next
1. The user tries Version 9 on the iPhone: lesson text in whole lines, "Read to me" with the phone's own
   voice, and Refresh on the teacher's tablet. Then the rest of `docs/live-checks.md`. (The inbox gap is now
   covered by Refresh.)
2. The user tries Version 10.2 on the iPhone: the glowing cover, subtitles, Voice on (with a downloaded
   Premium or Enhanced voice), "I wonder…", page-turn speed, the teacher's inbox showing new books by itself,
   the Class button, and a new child appearing straight away in "This tablet".
3. Worries about home: a record of worries a child mentions, patterns over time, the designated person
   resolves or escalates, and a page per child on the teacher's tablet with comments. Must keep every safety rule.
4. School decisions still open: the safety lead's (DSL's) name, a DPIA with retention periods, and
   confirmation from Anthropic that teacher-led use with children on claude.ai is allowed.
5. Then write `docs/school-app-plan.md`: the school-run version on the Claude API, with three age ranges
   (youngest: pure imagination, no facts, always positive; middle: lessons inside the story, this build;
   oldest: deeper lessons, AI simulations and challenges), and later the collective of schools.
   Agreed 2026-12-04: not three fixed apps by age but one app whose level follows each child as and when they
   are ready. The three ranges become steps on a dial (small steps in between allowed). Readiness comes from
   several signs (reads alone or turns Voice on, words tapped for help, depth of questions, returning to a
   topic). When the criteria are met the app suggests a move up and the teacher confirms every move. The level is
   never shown to the child or the family. A child can be at different levels for different interests (later).
   Also for this version (agreed 2026-12-08): a professional storyteller voice for read-aloud (a natural-sounding
   voice service run from the school's own server). Needs a DPIA and a contract with the voice company, and the
   child's name must not be sent to it.

6. **For future versions (user, 2026-12-05):** "the evolution of the app will be as dynamic as the person
   when giving lessons." Children will also be able to ask questions and have a conversation, which is another
   way to learn, alongside the picture books. Brainstorm with the school-run version (item 5), keeping every
   safety rule: every question and every conversation reaches a teacher.

## Suggested, not agreed
- "Wonder next": suggest follow-up questions from the book and the child's shelf.
- Teacher class view beyond the "What your class is curious about" panel (a dashboard of stories).

## Not yet tested
- Outside Claude nothing live can be tested: live story writing, the AI fact check, read-aloud,
  dictation, real downloads and real sign-in all ran only against stand-ins.
- A real tablet with a child: touch press-and-hold on the name, type sizes and words per page, and
  whether the peeking characters feel calm.
- The six phrases in known-issues on the live AI check.
