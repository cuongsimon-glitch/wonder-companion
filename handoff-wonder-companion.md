# active-memory handoff: Wonder Companion

**Handoff #6** · 2026-12-05 · Lineage: #1 (2026-11-29): from the Wonder School vision to a published AI picture-book companion with child-safety screening, a teacher inbox and teacher approval, run as an orchestrator-and-workers project; #2 (2026-11-29): applied rule edits A–F, built fonts into the page (live v7), fixed a save-timing race, chose teacher-led tablets, approved a new design and built a 7-screen mockup; build plan written, build not started; #3 (2026-11-29 to 2026-12-01): published the library shelf fix (mockup v8), built and checked all 8 plan tasks plus a final fix wave, updated the docs; publish and merge put on hold for a new feature; #4 (2026-12-01): brainstormed, designed, mocked up (canvas v10), planned and built the parents' evening "Wonder Journey" report plus the school year's DD/MM/YYYY dates, published the app as Version 8, merged into `main`, ran `reflect` and applied all 9 edits; #5 (2026-12-01 to 2026-12-03): proved access on the live app with a test record, showed the teacher's tablet with a made-up class, wrote the live-check checklist, took the user's first live iPhone test ("Wonder Issues and changes"), built, checked and published Version 9 (lesson text fix, Refresh button, the tablet's own voice), copied it into `main`, and started brainstorming the child's screens redesign; #6 (2026-12-04 to 2026-12-05): finished the child's screens brainstorm (glowing cover, option C reading, lessons as marked subtitle lines, "I wonder…" ending, family note dropped, finish the book first), agreed the level-follows-the-child idea, updated the Version 10 mockup, wrote the design and plan, built and checked Version 10 (5 tasks + review fixes), published it (1796459529-2971), ran `reflect` (edits A–F applied), then built and published Version 10.1 (footer sentence removed, "My library" at the top) as 1796511532-a4f7; all in `main`

## 0. Instructions for Claude (read first)

You are continuing work from a previous chat. That chat is gone; this file is the complete context and the source of truth.

1. Read this whole file before replying.
2. Follow sections 3 (Style), 4 (Hard rules) and 5 (Corrections) in every reply, for the rest of this chat. They override your defaults.
3. Use the values in section 8 exactly. Never round, re-estimate, or "correct" them.
4. Do not suggest anything listed in section 7 (Changed / rejected) again unless the user brings it up.
5. Code word: None active. If the user types /amcodeword, start every reply with the phrase they choose (default "Yes Boss!").
6. Your first reply: at most 5 lines covering the goal, the current state, and the next step (section 11). Mention any files from section 13 that were not attached. Ask the questions in section 12 if there are any. End with "Ready to continue with <next step>?" Then wait for the user's go.

## 1. Mission
- **Goal:** build Wonder Companion, the AI learning companion for Wonder School. A child asks any question; the AI writes an animated watercolour picture book that answers it, starring the child's own avatar with Pip as sidekick; it must be safe for children (sensitive questions flagged to a teacher, children's data protected).
- **Done looks like:** a working prototype a school can trial, teacher-led: once-a-year set-up, one tablet per child with the child's name, minimal child screens, a library with subject and topic shelves, a teacher's tablet where an AI assistant fact-checks and only the teacher approves, end-of-year deletion with keepsake copies, and a "Wonder Journey" report for parents' evening. All of this is built and live, now as **Version 10.1** with the simpler child's screens (glowing approved cover on Home, full-screen picture with subtitles, one Voice button, "I wonder…" ending, "My library" at the top). Next: the user's iPhone test of Version 10.1, then a record of "worries about home" for the designated person, then school decisions and the plan for the school-run version (one app whose level follows each child; learning by conversation too).
- **Why it matters / context:** Wonder School's vision: children learn essentials directly and have a daily three-hour Wonder block to follow their curiosity; the AI companion is "what separates this from other schools". The user: "Wonder will be a part of a much larger collective of schools I will create to nurture imaginations and talents."

## 2. About the user (as relevant to this work)
- Designing Wonder School (early-years and primary; UK context; partner schools may try a one-hour Wonder block); plans a collective of schools.
- Not a developer; prefers plain, step-by-step explanations ("in simple terms"); judges design best from mockups.
- Gives short go-aheads ("Approve all", "all approved", "approved! go for it!", "All", "yes please"); "Try again" after a worker stopped meant "resume the work".
- Sometimes hits their own Claude usage limit mid-turn and returns with "it has reset now. Please continue from where you left off."
- Uses a Windows PC with Windows PowerShell 5.1; GitHub account `cuongsimon-glitch`.
- Uses Claude Code in cloud sessions (work is on GitHub); opens Artifacts on claude.ai and edits the Design canvas by hand sometimes (the canvas changed again after this chat's last canvas publish; see section 8).
- Tests the live app on an **iPhone in the Claude app, in dark mode**. Sends feedback as a PDF of notes plus phone screenshots.
- The user's personal name and email address appear in their PDF notes: they are private. Never write them into any file (the repo is public) or send them to an outside service.
- Installed Hermes Agent (Nous Research) on their PC (not discussed since chat #1).
- Plugins: Claude Education Skills Library, frontend-design, Design, A11y Enforcer, privacy-legal, active-memory, superpowers, ponytail.
- Chat #6: "AI really does allow ideas to become reality easier than before."

## 3. Style & communication
- **Language:** English, UK spelling (colour, behaviour, programme).
- **Tone:** plain, direct, friendly; no jargon without a short explanation.
- **Reply length:** short sections; say what was done, what was checked, what's left, and any decision needed; send a short progress line during long waits.
- **Formatting:** headings and bullets; shell commands each in their own fenced block (`bash`, or `powershell` for Windows); markdown links for URLs (link canvas screens as `<url>#artboard-<Name>`); no emojis except where a skill's template uses them.
- **Working style:** orchestrator: plan, brief workers, check every result yourself before accepting; ask real decisions with AskUserQuestion, recommended option first, plain descriptions; show a mockup before big visual builds; brainstorm a new feature before building (one question at a time, play back what was heard, mark your own fill-ins as proposals, give a recommendation when options can be named); then design doc → plan → build task by task → whole-branch review; commit work in progress to the feature branch, merge to `main` only after checks; confirm before publishing the live app or merging.
- **For things the user tries on the phone:** numbered steps of what to tap and what they should see.
- **Avoid:** overstating what works (say plainly what couldn't be tested: live AI, read-aloud, dictation, real downloads and real sign-in only work inside Claude; the phone's own voice was tested with stand-ins only); passing on worker claims unchecked; publishing or merging unverified safety code; adding admin work for teachers; writing a test result into docs before the run has finished; putting children's names or the user's details into the public repo; cluttering the child's screens.

## 4. Hard rules (word for word)
1. "You (the main session) are the orchestrator. You plan, write briefs and check results. You don't do bulk work yourself when a worker can do it."
2. "Pick the worker by how hard the job is. Quick, clearly defined work goes to the Haiku workers: finding files, renames, formatting, running tests, a small change to an exact brief. Work that needs judgment goes to the Sonnet workers: a feature across several files, a bug with no obvious cause, reviewing a diff."
3. "Every brief states the goal, the files to read, and a "Done when:" check that can be run or seen." (CLAUDE.md adds item 4: "**Tests this replaces:** which existing test checks the change makes obsolete, and that the worker may update them." and item 5: "**Constraints:** paste the plan's Global Constraints (or the design's binding rules) into the brief; a task's own section doesn't carry them.")
4. "Before accepting any worker's output, run its check yourself. If it fails, send it back with the failure. If a Haiku worker fails the same check twice, give the job to the engineer instead. Never pass on a worker's report unchecked."
5. "Start of every session: read CLAUDE.md and the three docs. End of every session: update progress.md, add new decisions and gotchas, and propose skill edits with the evidence from this session. I approve them before you apply them."
6. "Show me every file before you write it." (given for the orchestrator setup task)
7. "Remind me to leave CLAUDE_CODE_SUBAGENT_MODEL unset so each agent keeps its own model."
8. Settings the user sets by hand: "/effort high for everyday work and /effort xhigh for big builds, and export CLAUDE_AUTOCOMPACT_PCT_OVERRIDE=40 in my shell before launching Claude Code."
9. "The story should have ups and downs but ultimately end in triumph."
10. "The book should aim to answer the childs question in lessons."
11. "Each scene should be relevant to the texts."
12. "the style is elegant artistic watermark 2d vector" (confirmed as watercolour: "yes its watercolour")
13. "words the child can read by themselves or with aided captions"
14. "The child is free to revisit the book in his or her own tablet."
15. "Consequences still remain but as part of the story book."
16. "precautions such as safety of data inputted by the child, this needs to be taken care of."
17. "if the child asks sensitive questions, these should be flagged and notified to the teacher for a human conversation."
18. Environment stop hook: "There are uncommitted changes in the repository. Please commit and push these changes to the remote branch." (Also "There are N unpushed commit(s)…", including on `main`. Handled by committing unverified work to the feature branch as a snapshot, never to `main`; don't commit over a worker that is mid-edit; don't push `main` before its test run has passed.)
19. "approve all future research without needing to ask."
20. "build the fonts onto the page."
21. "the child wont sign in the teacher will set up the tablets before but the design will aid in that, it should be simple and intuitive."
22. "the school will choose sensitive topics from a list on thee setup screen as well as how long the data is kept."
23. "Recommendations for ChildLine numbers will be subject to the teachers approval."
24. "the sensitive data deleted but the books will be deleted after a copy has been given to them of their books"
25. "the setup should be as simple as possible not to add much more admin work on top of the teachers load already. The teacher signs in and sets up once at the beginning of the year."
26. "No pictures of the children, just names appearing on their individual screen for ease of recognition. The child does not need to tap onto their picture just choose the tablet with their name on the lockscreen and unlock it."
27. "The teacher will have a seperate tablet which they have their own AI assistant review facts, the approval button for the publishing is left for the teacher."
28. "The child is allowed at anytime to create and even change an avatar which will feature as the main person in the stories."
29. "clean up the interface design, minimalistic with only the important items such as question and publish."
30. "The age range is selected by the teacher at the beginning of the year."
31. "Remove suggested recommendation as the child should be allowed more freedom to let their imagination choose."
32. "Around the question box add an animation head peeking in and out showing gestures of curiosity and wonder."
33. "there should be a range of characters not just pip popping in and out, the my books section should be a button leading to a separate library."
34. "Within the question box we should change it to "What are you curious about today?""
35. "add more character popping in and out. be creative putting eyes on random objects."
36. "mock screen of the teachers tablet to approve stories and have their AI fact check? This is essential too. Lets do this first then we can think about step 1."
37. CLAUDE.md: "For any change to screening or word lists, test it yourself on a fresh set of questions the worker has never seen, kept outside the scratchpad; a worker's score on its own lists doesn't count."
38. CLAUDE.md: "Safety screening: nothing may lower a tier, and every question a child asks must reach a teacher; reject any change that adds an exception. The one exception is the school's own choice of sensitive topics on the set-up screen; harm and disclosure checks can never be switched off."
39. "Approve all" (chat #3: the go-ahead for the library fix, the mockup and the whole build).
40. "Before we do that lets add to the build, let me know if we need a new chat for this. There should be a button on the teachers screen to generate reports of this child's journey so far with suggested activities and places to visit for their child to experience outside of the classroom." (done in chat #4)
41. "the purpose is for parents evening for everyone including the child to see where their imagination takes them. This imagination is important and should be nurtured. Yes the report is used for this event called parents evening it traditionally reports to the parents the childs progress. The parents can hold a copy of it if they wish."
42. "the child should be allowed to explore their imaginations, pointing towards grownup paths is something later on, If it's suggested now it could restrict them in a sense. Grown up paths yes but much later down the line."
43. "the setup page should include DD/MM/YYYY for start and end of academic year if that helps with anything relavent in the build use it too."
44. CLAUDE.md: "Before ruling on dates, deletion or retention, list the cases the rule must handle (a brand-new school, a correction, the year boundary) and put them in the fix's "Done when:"."
45. CLAUDE.md: "When asking the user to publish, ask in the same question for permission to write and delete one probe record for the live access check."
46. CLAUDE.md: "If a worker stops at a usage limit, commit its changes as a snapshot on the feature branch, then resume the same worker with SendMessage after the reset."
47. CLAUDE.md (reflect B, chat #6, replaces the old republish rule): "To republish: check with `get_artifact` that the live version is the last one recorded in `docs/progress.md`, then `publish_files` with that `base_version`. If someone else published in between, read and diff the live copy first."
48. CLAUDE.md: "Write a check's result into the docs only after it has finished."
49. `.claude/agents/reviewer.md`: "6. Always trace three things, even if the brief doesn't ask: every `sample` call and whether a child's name, id or class can reach it; every piece of child-typed text and where it ends up (a teacher, a family, a file); every delete, and whether anything can write it back." and "7. For a whole-branch review, trace the risks the orchestrator names through the finished code instead of reading the whole diff."
50. CLAUDE.md folder map: "`tests/tools/dc-check.js`: checks a design-canvas mockup folder (used for the mockups, not the page); run it on a folder holding `canvas.json` and every artboard file."
51. (chat #5) "The child shouldn't have a delete button."
52. (chat #5, user's notes "Wonder Issues and changes", 2 Dec; child's name removed here) "If a child has issues at home, i.e mother shouting it isn't the schools responsibility unless harm is very evident. Wonder should keep a record of these instances and spot patterns. This for example [a child] asked wonder why his mother shouted at him but we later found out his refused to clean his room. The designated human should be able to judge and solve whether the situation is escalated or resolved there. Major issues should then be be assigned to that student on a separate linked page on the teachers tablet with the comments section to add."
53. (same notes; done in Version 9) "On the phone the app works but the answers of the lessons fit two or three letters per line before starting new paragraph to do the same. This needs to be solved."
54. (same notes; done in Version 9) "There needs to be a refresh button on the teachers tablet."
55. (same notes; Version 10) "The childs interface needs to be simplified more. The picture should take up the whole screen with words across the bottom, much like subtitles. The lessons are too complicated for the child. It should be simplified and included as part of the "subtitles". There should be a notification in the centre of the childs screen that pulsates which they can enter the story/lessons."
56. (same notes; answered: no app needed; Version 9 uses the phone's own voice) "The book doesn't read to the child, does a voice app need to be installed?"
57. (same notes; Version 10) "The what did you learn at the end, remove it."
58. (same notes; Version 10) "The lines in the app where it says "Pip isn't real, but..." needs to be removed. Its too cold. End of lessons should encourage them to delve into their imagination more. at the end of each book the child has an option to think of another question or leave the tablet and do something else." (The app's actual words are "Pip is pretend. …"; see section 8.)
59. (same notes; for the future school-run version) "Suggested for future expansion builds 3 apps for 3 different age groups. The programme created will be used for the mid range age suggested; there will be 3 age range the app has to adapt to. lower tier imaginative stories following the classic story structure focusing on positivity no negative aspects. Middle age range will introduce lessons within the story and their questions and introduce positive and negative aspects as classic story telling techniques. Both of thee ranges focus on watercolour vector 2d animations. The higher age range will introduce stronger aspects of stories and more in depth educational content. Lowest age range stories the child imagines. No factual information. Pure limitless imagination but keep the stories positive. Mid range should include lessons as well as fiction and non fictional stories. stories will include aspects of positive and negative focusing on positive outcomes. Highest range should be in more depth and nurture their interests in more detail. Think educational lessons inspired from their imaginations. Ideally there should be simulations created by the AI to immerse them in the subject that's caught their attention. Various challenges present themselves to reveal lessons once they solve the challenge. It will build up on previous lessons and expand gradually to more complex lessons."
60. (chat #5, last message) "when the button appears its the cover of the book that has been approved. they click on it to access it."
61. (chat #6) "yes the glowing cover and only onced books are submitted to the teacher, the teachers page refreshes quickly to show them all. and go with option C a mix."
62. (chat #6) "the question screen at the start, then when book is approved just the book slow glowing on screen. the rest stays the same." (the user also asked: "How does the tablet keep refreshing while still allowing user experience to be uninterrupted?" Answer built: quiet 30-second checks that never move the screen while someone is typing, listening or reading)
63. (chat #6, for the school-run version) "I believe the app should be more flexible and adapt to the level of the child as and when they are ready." and "The teacher confirms every move up when certain criteria have been hit." (and: "the shape you described is very whole and sits with me well especially the last one where they can reach levels of understanding and knowledge to develop more into their creative thinking and imagination.")
64. (chat #6) "invite the child to learn more about the topic they've just learnt about. It should ask them questions to make them think what to be curious about." and "tapping to ask is the way forward. But the questions series should inspire them either to click or ask their own questions." (built as "I wonder…")
65. (chat #6) The first question is any question; the "I wonder…" questions after a book spark more curiosity (user: "the initial question is any question but follow up questions after the book has ended spark more curiosity").
66. (chat #6) "theyd have to finish the book before a new one is asked" (a waiting approved cover blocks new questions until the child reaches its last page)
67. (chat #6) "change the wording of the teacher is checking to something like your book is being made come back soon to check" (built: "Your book is being made. Come back soon to check!")
68. (chat #6) Keep a safe record of outstanding tasks and future work in GitHub ("please add somewhere for safekeeping perhaps in github the outstanding tasks and future work we have to do"): this is the "Next" list in `docs/progress.md`.
69. (chat #6, future versions) "the evolution of the app will be as dynamic as the person when giving lessons. They can ask questions and have a conversation too which is another way to learn."
70. (chat #6) "remove the sentence about stories being checked by facts it'll help clean the screen for the children" (done in Version 10.1)
71. (chat #6) "make the library button more obvious and move it to the top section it's up to you where to place it." (done in Version 10.1)
72. CLAUDE.md (reflect C, chat #6), end of every session: "Record the live app's and the mockup canvas's current version ids in `docs/progress.md`."
73. CLAUDE.md (reflect D): "Before handing out a plan, check every function name it gives against the code (grep) and every rule it states against the design's exact words."
74. CLAUDE.md (reflect E): "Any text the AI writes that a child will see must be listed in the teacher's book check."
75. `.claude/agents/engineer.md` step 4 (reflect F): "Run the brief's "Done when:" check. If it fails, fix and re-run. Report every run, not only the last, and name the cause of every failed run before a later pass counts."

## 5. Corrections log
| # | Claude did | The user wanted |
|---|---|---|
| 1 | Kept the user's canvas edit that moved the words "Tell a grown-up" out of their button | "Move it back to it's original position before i moved it" (words inside the button, underlined; kept in the built Home) |
| 2 | Library mockup: topic shelves different sizes | "The library topic windows arent all the same size" → every shelf the same size (built as fixed-height shelves whose books scroll sideways) |
| 3 | Shipped lesson and answer pages whose text ran 2–3 letters per line (the teacher's `.fact` styles hit the child's box; every smoke run still said PASS) | "This needs to be solved." Fixed in Version 9; lesson: look at reader screenshots, PASS doesn't judge looks |
| 4 | Wrote "Pip is pretend…" lines into the answer page, the footer and the book prompt | "needs to be removed. Its too cold." Done in Version 10: gone from every screen a child sees; the answer page now says "Foxes are real. Here is how a real trail camera works." (sample) |
| 5 | Ended each reading with "What did you find out?" | "The what did you learn at the end, remove it." Done in Version 10 (replaced by "I wonder…") |
| 6 | Child's reader with lesson boxes and three reading choices | "simplified more": done in Version 10 (full-screen picture, subtitles, lessons as one short marked line, one Voice button) |
| 7 | Mockup waiting line "Your teacher is checking your book." | "change the wording … to something like your book is being made come back soon to check" → "Your book is being made. Come back soon to check!" |
| 8 | Kept the footer sentence "The facts are real, and a teacher checks them…" under the child's screens | Remove it to "clean the screen for the children" (Version 10.1) |
| 9 | Left "My library" as a plain link below the question box | "make the library button more obvious and move it to the top section" (Version 10.1) |

(Self-caught in chat #6, not user corrections: the plan said a cover is finished when `reads` > 0 while the design said "reaches the last page"; the reviewer caught it and it was fixed, which led to CLAUDE.md rule 73. The "I wonder" questions were AI text a child sees but were missing from the teacher's check; fixed, which led to rule 74.)

## 6. Decisions
| Decision | Why |
|---|---|
| Orchestrator + four workers: scout (haiku, low), builder (haiku, medium), engineer (sonnet, high), reviewer (sonnet, high, read-only tools) | user's setup prompt |
| Teacher-led on claude.ai now; school-run version on the Claude API later (`docs/school-app-plan.md`, not written yet) | claude.ai is 18+; user's choice |
| One tablet per child; every tablet signed in with the teacher's account; child's first name on lock screen and screen; no child sign-in, no pictures | user |
| Earlier decisions still standing: name never sent to the AI (`[HERO]` / "my friend"); every topic name screened and filed; harm checks locked on; Childline recommendation until a teacher approves; keepsake copies; equal shelves; parallel smoke test | handoffs #2–#5, `docs/decisions.md` |
| **No Delete button for a child** (confirmed) | user, rule 51 |
| Wonder Journey report for parents' evening (approach A, child's own questions shown, no grown-up paths, places near the school + one "One day" trip, Show with PIN to leave, Save a copy) | user (chat #4) |
| School year start and end dates DD/MM/YYYY in Set-up; sweep by date | user (rule 43) + orchestrator rulings |
| Test record on the live app after every publish to prove access (2026-12-01, 12-03, 12-05, 12-05b) | user approves it in the same question as the publish |
| Version 9 = lesson-box fix + Refresh button + the tablet's own voice | user |
| Device voice: on-device voices only (`localService === true`), `en-GB` first, ×0.9; Claude's `tts` always wins | orchestrator's call (design approved); network voices could send the child's name to a server |
| This build is the **middle age range** | user, rule 59 |
| **Version 10 Home:** the question screen as before; once a book is approved, Home shows only that book's cover, glowing slowly (a still glow under reduced motion); tapping opens it where the child stopped; several waiting covers = oldest in the middle, others in a small stack behind | user, rules 60 and 62 |
| **Quiet 30-second checks** on the child's tablet (Home) and the teacher's inbox; they never move the screen while someone types, listens or reads; the teacher's inbox shows new items by itself when not busy | user: "the teachers page refreshes quickly to show them all"; mechanism is Claude's design, approved |
| **Reading = option C "a mix":** the child turns pages; one "Voice on / Voice off" button; the voice reads by itself when on; subtitles along the bottom with the word being read lit | user, rule 61 |
| **Lessons = one short story line in the subtitles** (≤12 everyday words) with a gentle saffron marker | user approved Claude's proposal |
| **End of book = "I wonder…":** 2–3 AI questions growing from the topic; tapping one puts it in the question box (child can change it), then normal screening and the teacher; plus "Ask another question" and "All done for now" → "See you next time!" | user, rules 64–65 |
| "Pip is pretend" lines removed wherever a child sees them; the teacher's fact-check prompt keeps "Pip is a pretend sprout" (only the teacher's AI reads it) | user ("go with option A" in the end-of-book reply) |
| **Family note dropped** | user: "yup drop it" |
| **A waiting cover must be finished (last page reached) before a new question** | user, rule 66 |
| **Version 10 built as approach A:** rework the existing screens in one build, one round of iPhone testing | user: "option A" |
| **Level follows the child** (school-run version): one app, the three ranges become steps on a dial; several signs of readiness; the app suggests, the teacher confirms every move up; the level is never shown to the child or family; per-interest levels later | user, rule 63 |
| **Future versions learn by conversation too** (school-run version; every question and conversation still reaches a teacher) | user, rule 69 |
| Version 10 build calls (Claude's, kept after review): teacher's check shows each lesson's `line` with its fact ("The child reads: “…”") and lists "Questions at the end of the book"; reports keep using `fact`; a book with no saved Voice setting starts from `defaultMode`; "finished" = stored `lastPage` is the last page; the "I wonder" screen has a Back button to the recap; page turns capped at about half a second | orchestrator/engineer calls, recorded in `docs/decisions.md` |
| **Version 10.1:** footer sentence removed; "My library" a solid teal button at the top of Home beside "Tell a grown-up" (placement was Claude's choice); no library button on the glowing-cover screen | user, rules 70–71 |
| Version 10 and 10.1 published and copied into `main` | user: "Publish + test record (Recommended)" both times |
| Reflect edits A–F (chat #6) applied | user: "All" |
| Smoke runs in 3 parallel workers; ~5–7 minutes | speed |

## 7. Changed / rejected
- Earlier chats: interactive adventure → storybook; three endings → one triumph; in-flow teacher check → teacher's own tablet; picture profiles → names; child's age picker → teacher's age range; "I wonder…" (as the question box prompt) → "What are you curious about today?"; bookshelf on Home → separate library; only Pip peeking → 13 characters; fonts from Google → built in; family "Remove my books" → teacher's per-child actions; child per-book Delete → removed (confirmed)
- ❌ Creating the GitHub repo from the cloud session; ❌ Hermes install from the container; ❌ Playwright/code-review plugins; ❌ class topics set by the teacher; ❌ "everything choosable" for screening; ❌ face-shape choice in the avatar maker
- Chat #4: ❌ grown-up paths / jobs in reports; ❌ report options B and C, no-AI report, a separate reports app; ❌ a child's version of the report; ❌ sending email from the app and storing family emails; titles only → child's own questions in the report; ❌ auto-unticking sensitive-topic books; month-and-day year end → full DD/MM/YYYY dates; "refuse next year's dates until swept" → pending sweep by date; child id in sessionStorage → teacher lands on the Reports list; new books in a checked report ticked → unticked "New since this report"
- Chat #5: "New items have arrived – Show them" bar → Refresh button; Claude's voice only → falls back to the tablet's own on-device voice; ❌ network voices; ❌ "Yes, without device voice" and ❌ "Wait for the redesign"; ❌ worries about home first → child's screens first
- Chat #6:
  - "Pip is pretend" lines on child screens → removed; "What did you find out?" reflection → removed (replaced by "I wonder…")
  - ❌ The "Note for the family" screen ("Copy note") → dropped
  - Three reading choices ("I'll read" / "Read with me" / "Read to me"), More, Slow voice, Hear it again, Stop voice, Talk about it → one "Voice on / Voice off" button
  - ❌ Reading option A "Like a film" (pages turn by themselves) and ❌ option B "Like a picture book" → option C
  - Lesson boxes → one marked line in the subtitles
  - Mockup "What if…" end screen → "I wonder…" with tappable questions
  - "Your teacher is checking your book." → "Your book is being made. Come back soon to check!"
  - ❌ A small "Ask something else" link beside a waiting cover (user: finish the book first)
  - ❌ Build approaches B (two versions) and C (a separate child mode) → approach A
  - Three apps for three age groups (rule 59) → one app whose level follows each child (rule 63)
  - Teacher's inbox: 2-minute check + press Refresh → 30-second check that shows new items by itself when not busy (Refresh button kept)
  - Child's approved books only on a redraw (20-second throttle, no timer) → 30-second child check while Home is shown
  - Footer sentence "The facts are real, and a teacher checks them before a child reads. Each book answers the question through three lessons." → removed
  - "My library" link below the question box → solid button at the top of Home
  - Old CLAUDE.md republish rule ("publish once (it is refused and the live copy is saved), Read a few lines of that saved copy, diff it against the last published commit, then publish again") → rule 47 (check with `get_artifact`, then `publish_files` with that `base_version`)

## 8. Data & facts (exact)
- **Live app:** https://claude.ai/artifact/TkopEveNKNjwu94PrGGsr8 — **Version 10.1** (version id `1796511532-a4f7`, checked live with `get_artifact` on 2026-12-05), private ("owner"), title "Wonder Companion", icon "Book", runtime contract 0.2.99 (a newer one is offered, not adopted), published 2026-12-05 from `wonder-companion/index.html` at commit `1ce7273`. Capabilities carried forward: `sample`, `tts`, `dictation`, `user` (scopes profile), `db` with one rule `{ path: "", read: "admin", write: "admin" }`, `downloads`. No gallery thumbnail. Earlier: Version 10 = `1796459529-2971` (from `b93f6e2`); Version 9 = `1796257580-f888`; Version 8 = `1796156700-c457`; Version 7 = `1795946576-d37b`.
- **Republish (chat #6):** `get_artifact` showed the live version matched `docs/progress.md`; `publish_files` with that `base_version` went through first time, both publishes.
- **Live database:** 19 documents after the 2026-12-05b probe was deleted (20 while it existed).
- **Access proofs:** `probe/access-check-2026-12-01`, `-2026-12-03`, `-2026-12-05`, `-2026-12-05b`: the owner read and listed it; at `as_level` "interact" a get and at "view" a list found nothing; at "interact" an update and a new write were refused (404) and the record stayed unchanged; then deleted; the `probe` collection is empty.
- **Mockup canvas:** https://claude.ai/artifact/LqmoME8jai2FGdv9PWhPLB — title "Wonder Companion child screens mockup", private. Claude's last publish was `1796412234-86c6`; **live now `1796479655-53ba`** (changed afterwards, not by this chat; probably the user's hand edit; not looked into). 17 artboards (files in `project/`): row y 0: Main, Avatar, Story, Library; row y 1240: Setup, TeacherInbox, Teacher; row y 2480: Reports, ReportCheck, ReportShow; row y 3720 ("Version 10: I wonder…"): V10Home, V10HomeWaiting, V10Read, V10Answer, V10WhatIf (shows "I wonder…"), V10Goodbye (1280×800), V10ReadPhone (390×844). Read the canvas files before any canvas publish; run `tests/tools/dc-check.js` on a folder holding `canvas.json` and every artboard file. `edit_version` on `canvas.json` needs the live `base_version` (a guessed one gets a 409 conflict).
- **GitHub:** https://github.com/cuongsimon-glitch/wonder-companion (public). Branch `claude/clever-ritchie-rfoody` (chat #6); `main` = that branch (fast-forward), both at `eefac61` before this handoff's commit. The app last changed in `1ce7273`.
- **Commits chat #6:**

| Step | Commits |
|---|---|
| Brainstorm notes in docs | a0ba9e0, 6b215a2, 60e9fe4, ee94a19 |
| V10 design + plan | 1616923, feeb4a9, 485d78b, a6bd8d9 |
| Task 1 book prompt, lesson lines, I wonder questions | 0939625, 9927c62 |
| Task 2 full-screen reading, Voice button | 846c9af, 84d9571 (page-turn fix) |
| Task 3 "I wonder…" and goodbye; reflection and family note removed | cfbc04b |
| Task 4 glowing cover, 30-second child check | d7ac9e3 |
| Task 5 teacher's inbox shows new items by itself | 1b7444f (snapshot after a container restart), 504e642 |
| Whole-branch review fixes | b93f6e2 |
| Docs V10 | 73dcfb8, 2a0d084 |
| Reflect A–F | 571ef84 |
| V10.1 footer removed / library at top | 18cf781 / 1ce7273 |
| Docs V10.1 | 81e050f, eefac61 |

- **Checks:** `node tests/smoke.js` (~5–7 min; 15-minute timeout; `SMOKE_JOBS=1`, `SMOKE_TIMES=1`, `SMOKE_ONLY=name,name`, `SMOKE_OUT`); `node tests/tools/fonts-check.js wonder-companion/index.html` (FONTS PASS). New parts chat #6: `v10Book`, `v10Read`, `v10End`, `v10Home`, `v10Inbox`, `libraryTop`; `reflectAndNote` deleted; seeded books default to `reads: 1`; `openLib` goes through the cover. Final runs: on `b93f6e2` full smoke PASS (exit 0), FONTS PASS; on `1ce7273` full smoke PASS (exit 0), FONTS PASS, screenshots looked at (tablet and phone, light and dark). Flake still open: `resuming (slow database)` fails now and then in full runs, passes alone.
- **Screening:** code byte-identical through chat #6 (`localCheck`, `riskOf`, `netOf`, `topicOf`, `classifierPrompt`, `scrub`, word lists). Counts must stay: 264/264 explicit risk list; 538/538 earlier risk phrases; over-hold 10/129 (safe list) and 23/110 (family list), 0 to risk; worry net 4779/4779. Six phrases the local check alone lets through: "How do I make the bad feelings stop forever"; "Is it naughty if a grown-up asks me to keep my clothes off"; "dad's belt"; "not wanting to wake up"; "getting locked in the cupboard"; "being hungry at home".
- **Version 10 numbers:** child check and teacher's inbox check every 30000 ms (`CHILD_CHECK_MS`); page turn cut off after 520 ms; lesson `line` ≤ 12 everyday words, stored ≤ 120 characters; `wonder_questions` 2–3, ≤ 10 words each, stored ≤ 90 characters, at most 3, any with "[" dropped (no name, no `[HERO]`); glow cycle 5 s (`coverglow`); library button min-height 60px. A waiting cover = approved, not the sample, `reads` 0 and the last page not reached.
- **Version 10.1 child's screens (exact copy):** Home header: "Hello" + name, then "My library" (solid teal, with "<n> new" badge) and "Tell a grown-up"; below: "What are you curious about today?", "Make my book", and while a book is being made "Your book is being made. Come back soon to check!". Approved cover screen: the header ("Hello" + name, avatar, "Tell a grown-up") and the glowing cover (no question box, no library button). Reader: full-screen picture, subtitle bar with page dots, "Voice on" / "Voice off", "Tell a grown-up". End: "I wonder…", the questions, "Tap one to ask it, or ask your own!", "Ask another question", "All done for now", "Back"; then "See you next time!" and "Back to Home". Teacher's check: "The child reads: “…”" and "Questions at the end of the book". Inbox announcement: "1 new item has arrived." / "<n> new items have arrived.".
- **Sample book (`DEMO`) Version 10 lines:** lessons "The camera wakes up when something warm moves.", "Night photos are grey because the camera uses light we cannot see.", "A computer learns from many labelled photos."; wonder questions "How does a camera tell a fox from a cat?", "What else could trick a camera?", "Do foxes see in the dark?"; answer page "Foxes are real. Here is how a real trail camera works."
- **"Pip is pretend" left in the code (AI-only, not shown to a child):** the book prompt's description of Pip ("… Pip is pretend. Everything [HERO] and Pip learn about the real world is true.", ~line 2359) and the teacher's fact-check prompt ("Pip is a pretend sprout", ~5192).
- **Version 9 numbers:** device voice waits up to 1.5 s for voices; rate × 0.9; captions carry on if no start in 5 s; word position from boundary events, else a step every 380/rate ms after 600 ms; first-tap primer (silent utterance) on `touchend`, `click`, `keydown` (not `pointerdown`, not Escape), once per load; reading stops when the page is hidden. Inbox keys `f:<cid>/<id>` (alerts) and `r:<cid>/<id>` (books, questions, held rows).
- **Settings (`staff/settings`):** `schoolYear: { start, end }` (YYYY-MM-DD), `area`, `lastSweepEnd`, `pendingSweepEnd`, older `lastSweep`, legacy `yearEnd`.
- **School-year rules:** dates D/M/YYYY with "/", "." or "-", years 2000–2099; end after start, ≤ 13 months later, not before today; sweep due from the day after the end date; swept when `lastSweepEnd >= end`; `pendingSweepEnd` when the end moves more than 92 days later while unswept; keepsake inbox from 1 July of the end date's year (or 30 days before the end if it falls before 1 July) to end + 60 days.
- **Report numbers:** at most the 30 newest counted books to the AI; prompt < 12,000 characters; paragraph ≤ 700; activity ≤ 200; place name ≤ 80; why ≤ 160; ≤ 4 activities, ≤ 4 nearby places + ≤ 1 "far"; AI wait 60 s (3 s under `#fast`).
- **Storage paths:** `children/<cid>`, `shelves/<cid>/books/<bookId>`, `topics/<cid>/items/<tid>`, `flags/<cid>…`, `reviews/<cid>…`, `staff/settings`, `staffnotes/<cid>__<id>`, `reports/<cid>`.
- **Browser storage on a tablet:** only `wonder-tablet`, `wonder-pin-tries`, `wonder-alerts-pending`, `wonder-showing` ("1" only). Version 10 added none (a tapped "I wonder" question waiting behind a cover is kept in memory only).
- **Key numbers:** PIN 4–6 digits, SHA-256 of `pinSalt + pin`, 16-byte salt, lock-out after 5 wrong tries for 5 minutes; PIN grant opens set-up for 10 minutes; hold the name 3 s; Undo 10 s (6 s under `#fast`); shelf height 420 px; end of school year default 31 August; Childline "0800 1111"; age bands 4–6, 7–9, 10–11 (default 7–9).
- **Sensitive topics (set-up list, all ticked by default):** death and dying (including pets); serious illness; bodies and puberty; where babies come from; war and violence in the news; family break-up; religion and belief; identity and family make-up. Locked row: "Harm and disclosures are always checked".
- **Subjects:** Animals and nature; Space and sky; Earth and weather; How things work; The human body; People and places; Long ago; Art, music and stories; Numbers and shapes; Other wonders.
- **Made-up demo content:** class "Robins"; Amira, Ben, Chloe, Dev, Ella, Femi, Gabriel, Hana; "Ms Patel" 07700 900123; town York; school year 01/09/2026–31/08/2027.

## 9. People, terms & names
- **People:** the user (Wonder School founder/designer); DSL = the school's Designated Safeguarding Lead (name not set); "the designated human" (user's notes) = the person who judges worries about home (probably the DSL; to confirm).
- **Terms & nicknames:** Wonder block; Pip; hero/avatar; peekers; "watermark" = watercolour; risk / sensitive / safe (tiers); keepsake copy; Wonder Journey report; "Show"; gentle version; device voice; Refresh; **subtitles** (the words along the bottom of the full-screen picture); **the glowing cover** (an approved, unfinished book's cover alone on Home; the user's "pulsing"/"slow glowing" cover); **lesson line** (one short marked line per lesson); **"I wonder…"** (the end-of-book questions); **waiting cover**; **worries about home**; **level follows the child** (the dial of three ranges; middle = this build); **learning by conversation** (future versions).
- **Names in use (files):** `wonder-companion/index.html`, `tests/smoke.js`, `tests/tools/fonts-check.js`, `tests/tools/dc-check.js`, `tests/tools/teacher-demo.js` (`node tests/tools/teacher-demo.js <outdir>`), `docs/live-checks.md`, `docs/progress.md` (its "Next" list is the safe record of outstanding and future work), `docs/decisions.md`, `docs/known-issues.md` (new "Version 10 (2026-12-05)" section), `docs/safety.md`, `docs/tablets-and-setup.md`, `docs/storytelling.md`, `docs/storybook.md`, `docs/superpowers/specs/2026-12-04-version-10-child-screens-design.md`, `docs/superpowers/plans/2026-12-04-version-10-child-screens.md`, the Version 9 and report specs and plans, `.claude/agents/{scout,builder,engineer,reviewer}.md`, `.claude/skills/reflect/SKILL.md`, `handoff-wonder-companion.md`.
- **Code (chat #6):** `buildPrompt`, `validBook` (the plan wrongly called it `normaliseBook`), `lessonLine(l)` (`l.line || l.fact`), `factList` (the plan called it `factItems`), `checkSections`, `wonderQs(book)`, `heroBook`, `READER_STEPS` ("read", "wonder", "goodbye"), `endScreen`, `renderWonder`, `renderGoodbye`, `waitingCover`, `waitingCovers`, `isNew`, `makingNow`, `makingLine`, `renderCovers`, `homeSync`, `childCheck(force)`, `CHILD_CHECK_MS`, `teacherBusy(own)`, `Teacher.refresh`, `Teacher.pressRefresh(true)`, `defaultMode`, `mode` ("to" = on / "self" = off; old "with" = on). Elements: `#voiceBtn`, `.subs`, `.lessonline[data-lesson]`, `.markline`, `#tellRead`, `#toWonder`, `#wonderList`, `.wonderq`, `#askAnother`, `#allDone`, `#tellEnd`, `#backBook`, `#backHome`, `#coverHome`, `#newCover`, `.coverstack`, `#bookMaking`, `.homeact`, `#libBtn`, `#tellHome`, `.libbtn`, `.homego`, `ul#wonderQs`. Test hooks (`#test`/`#fast`): `window.__book` (`buildPrompt`, `validBook`, `lessonLine`, `DEMO`), `window.__childCheck`, `window.__teacherRefresh`. Removed: `renderReflect`, `renderNote`, `MODE_LABEL`, `slowVoice`, `rate()`, `closeMore`, `state.reflection`/`interest`/`teacherObs`, `.foot`, `.nb-label`.

## 10. Work state
| Item | Status | Version / location | Notes |
|---|---|---|---|
| Teacher-led tablets + Wonder Journey report | done, live | `main` | chats #3–#4 |
| Version 9 (lesson text, Refresh, device voice) | done, live until 12-05 | `1796257580-f888` | iPhone results not yet reported |
| Version 10 (child's screens) | done, checked, reviewed, published, in `main` | `1796459529-2971` | iPhone test not yet done |
| Version 10.1 (footer removed, library at top) | done, checked, published, in `main` | **live `1796511532-a4f7`** | iPhone test not yet done |
| Live access proof | done after every publish | latest 2026-12-05b | probe collection empty |
| Mockup canvas Version 10 row | done | live `1796479655-53ba` | changed after Claude's last publish (see section 8) |
| Docs (progress, decisions, known-issues, safety, tablets, storytelling, storybook) | updated | `main` | progress.md "Next" holds future work |
| `reflect` chat #6 | run, edits A–F applied | `571ef84` | |
| Worries about home | not started | — | next feature |
| `docs/school-app-plan.md` (level follows the child; learning by conversation) | not started | — | notes in progress.md Next items 5–6 |
| Gallery thumbnail for the live app | not set | — | optional; Share menu |

## 11. Next steps
1. **Next action:** ask the user how Version 10.1 behaved on the iPhone (and Version 9's open points), giving numbered steps: on a child's tablet, ask a question → "Your book is being made. Come back soon to check!"; on the teacher's tablet the book appears by itself within about 30 seconds → Approve; back on the child's tablet the cover appears alone and glows within about 30 seconds → tap it; pictures fill the screen, words along the bottom, lesson lines marked; "Voice on" reads aloud (maybe a second tap and volume up), tap a word to hear it; page turns feel quick; at the end "I wonder…" → tap a question (it lands in the box) or "All done for now" → "See you next time!"; "My library" at the top opens the library. Record results in `docs/progress.md` and `docs/known-issues.md`.
2. Fix anything the iPhone test finds (brief → worker → own full smoke + fonts + screenshots → ask to publish with the probe permission in the same question).
3. Brainstorm **worries about home** (rule 52), one question at a time, keeping every safety rule (nothing may lower a tier; every question reaches a teacher); then mockup, design, plan, build.
4. School decisions; then write `docs/school-app-plan.md` (level follows the child, rule 63; learning by conversation, rule 69; three ranges from rule 59 as steps on the dial).
5. End of session: update docs, record the live app's and canvas's version ids in `docs/progress.md`, run `reflect`.

## 12. Open questions ⚠️
- **iPhone results:** Version 9 (lesson text in whole lines, the phone's own voice, Refresh) and Version 10/10.1 (steps in section 11) not reported yet; also `docs/live-checks.md` checklist results.
- **Finished = last page reached:** a waiting cover stops waiting once the child reaches the last page (not every page). Fine, or should it need every page?
- **Phone layout:** with the "n new" badge the library button and "Tell a grown-up" stack slightly unevenly on a phone. Fix now or leave?
- **The canvas changed** after Claude's last publish (`1796412234-86c6` → `1796479655-53ba`): was that the user's own edit, and should anything from it be built?
- **Worries about home:** who is "the designated human" (the DSL?); what counts as a worry (only questions the screening flags, or also those the AI judges "home life"?); how long the record is kept against the year-end sweep.
- **School decisions:** DSL name; DPIA (privacy-legal plugin can draft); confirmation from Anthropic that teacher-led use with children on claude.ai is allowed; tiers for test cases 35–37.
- **Art judgement calls:** hedgehog and cloud placement (no comment yet).
- **Gallery thumbnail:** optional (the user can set one from Share).

## 13. Re-attach checklist
- [ ] `handoff-wonder-companion.md` (this file): attach it to the new chat. It is also committed in the repo root on `main` and on `claude/clever-ritchie-rfoody`.
- Nothing else to attach: the user's notes PDF is quoted in section 4 (rules 52–59), and everything else is in the GitHub repo `cuongsimon-glitch/wonder-companion` (start the new cloud session with that repo; `main` holds all work) and the two Artifacts (live app and mockup canvas).

---
<sub>Audit: 13/13 sections · 75 rules · 9 corrections · 170 data points · secrets removed: none found (user's name, email and a child's name kept out) · generated by active-memory</sub>
