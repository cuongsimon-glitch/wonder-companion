# active-memory handoff: Wonder Companion

**Handoff #6** · 2026-12-04 · Lineage: #1 (2026-11-29): from the Wonder School vision to a published AI picture-book companion with child-safety screening, a teacher inbox and teacher approval, run as an orchestrator-and-workers project; #2 (2026-11-29): applied rule edits A–F, built fonts into the page (live v7), fixed a save-timing race, chose teacher-led tablets, approved a new design and built a 7-screen mockup; build plan written, build not started; #3 (2026-11-29 to 2026-12-01): published the library shelf fix (mockup v8), built and checked all 8 plan tasks plus a final fix wave, updated the docs; publish and merge put on hold for a new feature; #4 (2026-12-01): brainstormed, designed, mocked up (canvas v10), planned and built the parents' evening "Wonder Journey" report plus the school year's DD/MM/YYYY dates, published the app as Version 8, merged into `main`, ran `reflect` and applied all 9 edits; #5 (2026-12-01 to 2026-12-03): proved access on the live app with a test record, showed the teacher's tablet with a made-up class, wrote the live-check checklist, took the user's first live iPhone test ("Wonder Issues and changes"), built, checked and published Version 9 (lesson text fix, Refresh button, the tablet's own voice), copied it into `main`, and started brainstorming the child's screens redesign; #6 (2026-12-03 to 2026-12-04): finished the Version 10 brainstorm (reading option C, lessons inside the sentences, family note dropped, approach 1), mocked it up on the canvas (the new book fills the entire screen), wrote and got approval for the design and a 7-task plan, built and checked Tasks 1 and 2, and built Task 3 (not yet reviewed; nothing merged or published)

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
- **Done looks like:** a working prototype a school can trial, teacher-led: once-a-year set-up, one tablet per child with the child's name, minimal child screens, a library with subject and topic shelves, a teacher's tablet where an AI assistant fact-checks and only the teacher approves, end-of-year deletion with keepsake copies, and a "Wonder Journey" report for parents' evening. All of this is built and live (Version 9). **Now: Version 10, the child's simpler screens** (the new approved book fills the screen; a full-screen picture with the words as subtitles; lessons inside the story; a warm real-world answer; a "What if…?" last page with "Ask another question" / "All done for now"; a goodbye). Then a record of "worries about home" for the designated person, then live checks, school decisions and later the school-run version.
- **Why it matters / context:** Wonder School's vision: children learn essentials directly and have a daily three-hour Wonder block to follow their curiosity; the AI companion is "what separates this from other schools". The user: "Wonder will be a part of a much larger collective of schools I will create to nurture imaginations and talents."

## 2. About the user (as relevant to this work)
- Designing Wonder School (early-years and primary; UK context; partner schools may try a one-hour Wonder block); plans a collective of schools.
- Not a developer; prefers plain, step-by-step explanations ("in simple terms"); judges design best from mockups.
- Gives short go-aheads ("Approve all", "yes approve all begin build", "all", "yes please", "C is good approve", "Yes approve!"); "Try again" after a worker stopped meant "resume the work".
- Sometimes hits their own Claude usage limit mid-turn and returns with "it has reset now. Please continue from where you left off."
- Uses a Windows PC with Windows PowerShell 5.1; GitHub account `cuongsimon-glitch`.
- Uses Claude Code in cloud sessions (work is on GitHub); opens Artifacts on claude.ai and edits the Design canvas by hand sometimes.
- Tests the live app on an **iPhone in the Claude app, in dark mode** (chat #5). Sends feedback as a PDF of notes plus phone screenshots.
- The user's personal name and email address appear in their PDF notes: they are private. Never write them into any file (the repo is public) or send them to an outside service.
- Installed Hermes Agent (Nous Research) on their PC (not discussed since chat #1).
- Plugins: Claude Education Skills Library, frontend-design, Design, A11y Enforcer, privacy-legal, active-memory, superpowers.
- Chat #6: happy to let the orchestrator decide when to raise build issues ("we can sort issues out when you think it's time").

## 3. Style & communication
- **Language:** English, UK spelling (colour, behaviour, programme).
- **Tone:** plain, direct, friendly; no jargon without a short explanation.
- **Reply length:** short sections; say what was done, what was checked, what's left, and any decision needed; send a short progress line during long waits.
- **Formatting:** headings and bullets; shell commands each in their own fenced block (`bash`, or `powershell` for Windows); markdown links for URLs (link canvas screens as `<url>#artboard-<Name>`); no emojis except where a skill's template uses them.
- **Working style:** orchestrator: plan, brief workers, check every result yourself before accepting; ask real decisions with AskUserQuestion, recommended option first, plain descriptions; show a mockup before big visual builds; brainstorm a new feature before building (one question at a time, play back what was heard, mark your own fill-ins as proposals, give a recommendation when options can be named); commit work in progress to the feature branch, merge to `main` only after checks; confirm before publishing the live app or merging. During a plan's build (superpowers:subagent-driven-development) keep going task to task without check-ins; settle small conflicts yourself as recorded rulings, and tell the user about real issues at a sensible point.
- **For things the user tries on the phone:** numbered steps of what to tap and what they should see.
- **Avoid:** overstating what works (say plainly what couldn't be tested: live AI, read-aloud, dictation, real downloads and real sign-in only work inside Claude; the phone's own voice was tested with stand-ins only); passing on worker claims unchecked; publishing or merging unverified safety code; adding admin work for teachers; writing a test result into docs before the run has finished; putting children's names or the user's details into the public repo.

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
47. CLAUDE.md: "To republish from a new chat: publish once (it is refused and the live copy is saved), Read a few lines of that saved copy, diff it against the last published commit, then publish again."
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
61. (chat #6, reading and the pulsing-cover details) "C is good approve"
62. (chat #6) "lessons should be part of the story within the story sentences. Make it roughly 25 words. however much fits while telling the story effectively."
63. (chat #6, the family note) "yes drop it"
64. (chat #6, build approach 1: rework the existing reader) "1 please"
65. (chat #6, the mockup) "The new book should take up the entire screen. The rest is approved lock those in and let's just do that one change."
66. (chat #6, the redrawn mockup) "Yes all good to go approved!"
67. (chat #6, the design document) "Yes approve!"
68. (chat #6, the go-ahead for the build) "Yes all good we can sort issues out when you think it's time. Start task one."

## 5. Corrections log
| # | Claude did | The user wanted |
|---|---|---|
| 1 | Kept the user's canvas edit that moved the words "Tell a grown-up" out of their button | "Move it back to it's original position before i moved it" (words inside the button, underlined; kept in the built Home) |
| 2 | Library mockup: topic shelves different sizes | "The library topic windows arent all the same size" → every shelf the same size (built as fixed-height shelves whose books scroll sideways) |
| 3 | Shipped lesson and answer pages whose text ran 2–3 letters per line (the teacher's `.fact` styles hit the child's box; every smoke run still said PASS) | "This needs to be solved." Fixed in Version 9; lesson: look at reader screenshots, PASS doesn't judge looks |
| 4 | Wrote "Pip is pretend…" lines into the answer page, the footer and the book prompt | "needs to be removed. Its too cold." End with imagination and a choice: another question or leave the tablet (Version 10: prompt and sample done in Task 1; screens in Tasks 2–6) |
| 5 | Ended each reading with "What did you find out?" | "The what did you learn at the end, remove it." (Version 10 Task 4) |
| 6 | Child's reader with lesson boxes and three reading choices | "simplified more": full-screen picture, words as subtitles, lessons simplified inside the subtitles (Version 10 Tasks 1–3) |
| 7 | Mockup showed the new book's cover in the middle of Home, with other new books in a small stack behind | "The new book should take up the entire screen." (redrawn; the small stack dropped) |

## 6. Decisions
| Decision | Why |
|---|---|
| Orchestrator + four workers: scout (haiku, low), builder (haiku, medium), engineer (sonnet, high), reviewer (sonnet, high, read-only tools) | user's setup prompt |
| Teacher-led on claude.ai now; school-run version on the Claude API later (`docs/school-app-plan.md`) | claude.ai is 18+; user's choice |
| One tablet per child; every tablet signed in with the teacher's account; child's first name on lock screen and screen; no child sign-in, no pictures | user |
| Earlier decisions still standing: name never sent to the AI (`[HERO]` / "my friend"); every topic name screened and filed; harm checks locked on; Childline recommendation until a teacher approves; keepsake copies; equal shelves; parallel smoke test | handoffs #2–#4, `docs/decisions.md` |
| **No Delete button for a child** (confirmed) | user, rule 51 |
| Wonder Journey report for parents' evening (approach A, child's own questions shown, no grown-up paths, places near the school + one "One day" trip, Show with PIN to leave, Save a copy) | user (chat #4) |
| School year start and end dates DD/MM/YYYY in Set-up; sweep by date | user (rule 43) + orchestrator rulings |
| Test record on the live app to prove access (run 2026-12-01 and again 2026-12-03) | user: "lets go for the test record yes please run one"; V9 approval included the repeat |
| Version 9 = lesson-box fix + Refresh button + the tablet's own voice, published; copied into `main` | user (chat #5) |
| Device voice: on-device voices only (`localService === true`), `en-GB` first, ×0.9; Claude's `tts` always wins | orchestrator's call (design approved) |
| This build is the **middle age range**; three age ranges come with the school-run version | user, rule 59 |
| Order after Version 9: child's screens (Version 10) first, then worries about home | user (chat #5) |
| **V10: the new approved book fills the entire screen** (cover picture, "Your new book" + title in the strip, soft glow round the edges, still under reduced motion; tap anywhere opens where the child stopped; corners "Not now", "Tell a grown-up", speaker); one book at a time, oldest first by `createdAt`, never the sample; half-read books count until the last page is reached | user (rules 60, 65) + orchestrator's calls shown with the mockup |
| V10 "Not now" (and "Home" from a book, and "Ask another question") show the usual Home; kept in memory only; the full-screen book comes back when the tablet wakes (load or visible again) | orchestrator's calls, in the approved design |
| V10 Home checks for newly approved books every 30 s while the usual Home is on screen (keeps the 20-s read limit); the typing guard applies on every redraw; a redraw keeps the words in the question box; first paint doesn't wait for the shelf | orchestrator's calls, approved design |
| V10 waiting line "Your teacher is checking your book." only for a written book awaiting approval and no qualifying book; no badge change | approved mockup + design |
| **V10 reading = option C:** the child turns pages; one speaker button (`aria-pressed`, "Voice on"/"Voice off"), starts on, remembered per tablet in `wonder-voice`; on = today's "Read with me" (reads each page, lights words, never auto-turns); off = "I'll read"; hidden with no voice; tapping a word says it | user (rule 61) |
| **Lessons inside the story's sentences**, no label/box/colour; about 25 words a page (7–9), never more than 35; 4–6 about 15/20; 10–11 about 40/55; the AI still lists the three lessons (`fact`) for the teacher | user (rule 62) + orchestrator's limits |
| Older books (before V10): lesson pages show the page words + the lesson's fact sentence in the strip; page 11 shows `book.answer`; page 12 shows `wonder_prompt` | orchestrator's call, approved design |
| **The end:** page 11 = warm real-world answer ("In the real world, …"), no "Pip is pretend"; page 12 = "What if…?" with "Ask another question" (question box ready) and "All done for now" (goodbye: Pip waving, "Off you go, <name>!", the `at_home` idea, "Your book is in your library.", back to Home by itself after ~8 s); no "Read it again", no "What did you find out?" | user's notes + orchestrator's proposal, not objected to |
| **Family note dropped** | user (rule 63) |
| **Approach 1: rework the existing reader** (same book shape; a format mark `format: "subtitles"` on new books) | user (rule 64) |
| Teacher's side: fact check for new books checks each lesson page's words with its fact; "The answer"; no "The recap"; prompt keeps "Pip is a pretend sprout" (only the teacher's AI reads it); check screen shows the What-if and the at-home idea; keepsake follows the child's screens; the footer line goes everywhere | orchestrator's calls, approved design |
| Mockup locked; design approved; 7-task plan; build by subagent-driven development (engineer → reviewer → own checks per task) | user (rules 65–68) |
| Page dots in the reader are a plain indicator (13 dots can't each be 44 px on a phone) | builder's call (design left it to the builder) |
| Smoke runs in 3 parallel workers; ~6–7 minutes | speed |

## 7. Changed / rejected
- Earlier chats: interactive adventure → storybook; three endings → one triumph; in-flow teacher check → teacher's own tablet; picture profiles → names; child's age picker → teacher's age range; "I wonder…" → "What are you curious about today?"; bookshelf on Home → separate library; only Pip peeking → 13 characters; fonts from Google → built in; family "Remove my books" → teacher's per-child actions; child per-book Delete → removed (now confirmed by the user)
- ❌ Creating the GitHub repo from the cloud session; ❌ Hermes install from the container; ❌ Playwright/code-review plugins; ❌ class topics set by the teacher; ❌ "everything choosable" for screening; ❌ face-shape choice in the avatar maker
- Chat #4: ❌ grown-up paths / jobs in reports; ❌ report options B and C, no-AI report, a separate reports app; ❌ a child's version of the report; ❌ sending email from the app and storing family emails; titles only → child's own questions in the report; ❌ auto-unticking sensitive-topic books; month-and-day year end → full DD/MM/YYYY dates; "refuse next year's dates until swept" → pending sweep by date; child id in sessionStorage → teacher lands on the Reports list; new books in a checked report ticked → unticked "New since this report"
- Chat #5: "New items have arrived – Show them" bar → **Refresh button**; Claude's voice only → falls back to the tablet's own on-device voice; ❌ network voices; ❌ "Yes, without device voice"; ❌ "Wait for the redesign"; ❌ worries about home first
- Chat #6:
  - Cover in the middle of Home with a small stack of other new books behind, question box below → **the new book fills the entire screen**, one at a time (user)
  - "I'll read" / "Read with me" / "Read to me" → **one speaker button**; ❌ option A "Like a film" (pages turn by themselves); ❌ option B without a voice that reads by itself
  - Lesson label + fact box, answer box, recap list, "Try at home", "Talk about it", "Play again", the "More" menu ("Hear it again", "Slow voice", "Talk about it"), "Stop voice", the reader's title bar and "← My library" → all gone from the child's screens
  - "What did you find out?" reflection and "Note for the family" → removed (family note: user "yes drop it")
  - Recap page (lists the lessons) → "What if…?" page; "end on a warm plain line with no open question" → ends on an open imaginative question
  - "Pip is pretend. [The real thing] is real." on page 11 and the footer line → warm "In the real world, …" answer; footer goes
  - ❌ Approach 2 (a second reader for new books only); ❌ approach 3 (a new subtitle book format with timed lines)
  - Page dots as buttons → plain indicator

## 8. Data & facts (exact)
- **Live app:** https://claude.ai/artifact/TkopEveNKNjwu94PrGGsr8 — **Version 9** (version id 1796257580-f888), private, runtime contract 0.2.99 (newest 0.2.100, not adopted), published 2026-12-03 from `wonder-companion/index.html` at commit `c309684`, capabilities carried forward: `sample`, `tts`, `dictation`, `user` (scopes profile), `db` with one rule `{ path: "", read: "admin", write: "admin" }`, `downloads`. No gallery thumbnail (the user can set one from Share). Before it: Version 8 = 1796156700-c457 (= commit `6b066eb` app plus the publish wrapper); Version 7 = 1795946576-d37b.
- **Republish note (chat #5):** first publish refused (live copy saved), diff showed it was exactly Version 8; the second publish was refused again as "identical content"; a third, unchanged publish went through.
- **Live database:** 2026-12-03, 15 of 25000 documents used while the probe existed (so 14 from the user's live test).
- **Access proofs:** `probe/access-check-2026-12-01` and `probe/access-check-2026-12-03`: the owner read it; at `as_level` "interact" and "view" get and list found nothing; at "interact" an update and a new write were refused and the record stayed unchanged; then deleted; the `probe` collection is empty.
- **Mockup canvas:** https://claude.ai/artifact/LqmoME8jai2FGdv9PWhPLB, private. Earlier rows as in Version 10 of the canvas (1796121818-7731): row y 0: Main (x -14), Avatar, Story, Library; row y 1240: Setup, TeacherInbox, Teacher; row y 2480: Reports (x 0), ReportCheck (x 1360), ReportShow (x 2720). **Chat #6 added the row "Version 10: Amira's tablet, simpler"** with 7 boards: `V10Home` (the new book full screen), `V10HomeWaiting`, `V10Read`, `V10ReadPhone`, `V10Answer`, `V10WhatIf`, `V10Goodbye`. Locked at canvas version 1796287791-353e; latest canvas version (full-screen book, softer glow) 1796311372-278b. Copies of the V10 boards and JPG screenshots are in the repo at `docs/superpowers/specs/2026-12-03-version-10-mockup/`. Canvas files must be read before a publish; run `tests/tools/dc-check.js` on a folder holding `canvas.json` and every artboard file (DC PASS).
- **GitHub:** https://github.com/cuongsimon-glitch/wonder-companion (public). `main` = `2a6c424` (Version 9 + handoff #5). **All Version 10 work is on branch `claude/laughing-euler-w6p4qi`** (chat #6), not merged.
- **Commits chat #6 (on `claude/laughing-euler-w6p4qi`):**

| Step | Commits |
|---|---|
| Brainstorm decisions | fa87d4b, 3fd6067 |
| Design draft, builder-check answers + mockup files | bf01101, d3570b3 |
| Design approved + plan | 508c239 |
| Task 1 (book words) | 7071fd7 |
| Task 2 (reader) | 29d02b2 (WIP snapshot after a container restart), 99fa8a3 |
| Task 3 (picture fills the screen) | b75f1af, cad84d9, b01282a (WIP snapshots), 9956d67 (final) |
| Handoff #6 | this file's commit |

- **Version 10 files:** design `docs/superpowers/specs/2026-12-03-version-10-child-screens-design.md` (approved); plan `docs/superpowers/plans/2026-12-03-version-10-child-screens.md` (Global Constraints, Review Focus 1–5, Tasks 1–7); mockup copies `docs/superpowers/specs/2026-12-03-version-10-mockup/`.
- **Version 10 numbers:** `BAND` (the code's name; the plan says `BANDS`) `"4–6"` words 15 / max 20 / legacy 30; `"7–9"` 25 / 35 / 60; `"10–11"` 40 / 55 / 100 (legacy = old limit, still used to flag older books). `HOME_CHECK_MS` 30000 (500 under `#fast`); `GOODBYE_MS` 8000 (400 under `#fast`); strip ≤ 45% of the screen height; arrows ≥ 56 px on a tablet, ≥ 44 px on a phone; four checked sizes 1280×800, 1024×768, 390×844, 844×390; What-if ≤ 20 words; `at_home` ≤ 20 words, starts "You could"; a page turn takes about 1.5 s in the test browser since the full-screen picture (was 0.6 s); `readWithMe`'s turn bound widened 1800 → 3500 ms in Task 2 (Task 3 is to re-measure and set ~1.5× the measurement).
- **Version 10 exact copy:** "Your new book", "Not now", "Tell a grown-up", "Voice on", "Voice off", "Home", "Ask another question", "All done for now", "Off you go, <name>!", "Your book is in your library.", "Your teacher is checking your book.", "Open your new book: <title>" (the open target's label).
- **Sample book `DEMO` (V10):** title "[HERO] and the Copycat Camera"; question "Could a camera tell when a fox visits?"; page 3 "[HERO] and Pip strapped a camera to a tree. It has a sensor that feels warmth. When something warm walks past, click!"; answer "In the real world, trail cameras feel the warmth of animals. At night they use infrared light we cannot see. A learning program can guess the animal, but people check."; `wonder_prompt` "What if a camera could see into your dreams? What would it find?"; `at_home` "You could draw a map of where a fox might walk."; `format: "subtitles"`.
- **Stand-in What-if (`DEFAULT_WHAT_IF`):** "What if you could ask the sky one question? What would you ask?"
- **Code names (V10, built so far):** `isSubtitled(book)`, `book.format === "subtitles"` (stamped once in `start()` as `validBook({...raw, format: "subtitles"})`; `validBook` keeps it only when it equals "subtitles"); `window.__book` test hook (`#test`/`#fast`); `hasVoice()`, `voiceOn()`, `setVoice(on)`, `VOICE_KEY = "wonder-voice"`, `R.mode` ("with" or "self"; "to" never used), `leaveBook()` (→ `renderAsk("")`), `stripWords(book, idx)`, `syncVoice`, `paintVoice`, `window.__reader.go(n)` (test hook); ids `#v10Strip`, `#v10HomeBtn`, `#v10Tell`, `#v10Voice`, `.v10-last` (holds `#toReflect`/`#readAgain` until Task 4). Still to come (plan): `ended` flag, `hasEnded(st)`, `notNow`, `askAnother()`, `renderGoodbye()`, `#askAnother`, `#allDone`, `#v10Goodbye` (T4); `fullBook()`, `homeGuardClear()`, `renderFullBook(entry)`, `#v10Full`, `#v10Open`, `#v10NotNow`, `#v10Waiting`, `toUsualHome(page)` (T5).
- **New smoke parts:** `v10Book` (T1), `v10Reader` (T2), `v10Picture` (T3, in progress); to come `v10Ending` (T4), `v10Home` (T5), `v10Teacher` (T6). Deleted in T2 (subject gone): `defaultsAndModes`, `hearAgain`, avatarHero's "talk prompt names the hero" block.
- **Checks:** `node tests/smoke.js` (~6–7 min; 15-minute timeout; `SMOKE_JOBS=1`, `SMOKE_TIMES=1`, `SMOKE_ONLY=name,name`, `SMOKE_OUT`); `node tests/tools/fonts-check.js wonder-companion/index.html` (FONTS PASS). Chat #6 results: Task 1 Done-when parts PASS (mine), FONTS PASS; Task 2 full run PASS (mine), FONTS PASS, screening counts unchanged. Known flakes under load: `resuming`, `reducedMotion`, `reportShow` (all pass alone).
- **Screening:** code byte-identical through chat #6 (checked after V10 Tasks 1 and 2). Counts must stay: 264/264 explicit risk list; 538/538 earlier risk phrases; over-hold 10/129 (safe list) and 23/110 (family list), 0 to risk; worry net 4779/4779. Six phrases the local check alone lets through: "How do I make the bad feelings stop forever"; "Is it naughty if a grown-up asks me to keep my clothes off"; "dad's belt"; "not wanting to wake up"; "getting locked in the cupboard"; "being hungry at home".
- **Version 9 numbers:** device voice waits up to 1.5 s for voices; rate × 0.9; captions carry on if no start in 5 s; word position from boundary events, else a step every 380/rate ms after 600 ms; first-tap primer (silent utterance) on `touchend`, `click`, `keydown` (not `pointerdown`, not Escape), once per load; reading stops when the page is hidden. Refresh: the 2-minute check updates the label; keys `f:<cid>/<id>` (alerts) and `r:<cid>/<id>` (books, questions, held rows).
- **Browser storage on a tablet:** `wonder-tablet`, `wonder-pin-tries`, `wonder-alerts-pending`, `wonder-showing` ("1" only), and from Version 10 `wonder-voice` ("on" or "off" only; absent = on).
- **Settings (`staff/settings`):** `schoolYear: { start, end }` (YYYY-MM-DD), `area`, `lastSweepEnd`, `pendingSweepEnd`, older `lastSweep`, legacy `yearEnd`.
- **School-year rules:** dates D/M/YYYY with "/", "." or "-", years 2000–2099; end after start, ≤ 13 months later, not before today; sweep due from the day after the end date; swept when `lastSweepEnd >= end`; `pendingSweepEnd` when the end moves more than 92 days later while unswept; keepsake inbox from 1 July of the end date's year (or 30 days before the end if it falls before 1 July) to end + 60 days.
- **Report numbers:** at most the 30 newest counted books to the AI; prompt < 12,000 characters; paragraph ≤ 700; activity ≤ 200; place name ≤ 80; why ≤ 160; ≤ 4 activities, ≤ 4 nearby places + ≤ 1 "far"; AI wait 60 s (3 s under `#fast`).
- **Storage paths:** `children/<cid>`, `shelves/<cid>/books/<bookId>`, `topics/<cid>/items/<tid>`, `flags/<cid>…`, `reviews/<cid>…`, `staff/settings`, `staffnotes/<cid>__<id>`, `reports/<cid>`.
- **Key numbers:** PIN 4–6 digits, SHA-256 of `pinSalt + pin`, 16-byte salt, lock-out after 5 wrong tries for 5 minutes; PIN grant opens set-up for 10 minutes; hold the name 3 s; Undo 10 s (6 s under `#fast`); shelf height 420 px; end of school year default 31 August; Childline "0800 1111"; age bands 4–6, 7–9, 10–11 (default 7–9).
- **Sensitive topics (set-up list, all ticked by default):** death and dying (including pets); serious illness; bodies and puberty; where babies come from; war and violence in the news; family break-up; religion and belief; identity and family make-up. Locked row: "Harm and disclosures are always checked".
- **Subjects:** Animals and nature; Space and sky; Earth and weather; How things work; The human body; People and places; Long ago; Art, music and stories; Numbers and shapes; Other wonders.
- **Made-up demo content:** class "Robins"; Amira, Ben, Chloe, Dev, Ella, Femi, Gabriel, Hana; "Ms Patel" 07700 900123; town York; school year 01/09/2026–31/08/2027.

## 9. People, terms & names
- **People:** the user (Wonder School founder/designer); DSL = the school's Designated Safeguarding Lead (name not set); "the designated human" (user's notes) = the person who judges worries about home (probably the DSL; to confirm).
- **Terms & nicknames:** Wonder block; Pip; hero/avatar; peekers; "watermark" = watercolour; risk / sensitive / safe (tiers); keepsake copy; Wonder Journey report; "Show"; gentle version; **device voice**; **Refresh**; **subtitles** / **the strip** (the words along the bottom of the full-screen picture); **the full-screen book** (was "the pulsing cover": the approved book's cover filling Home); **"What if…?" page** (page 12); **the goodbye** ("All done for now"); **older books** (made before Version 10, no format mark); **worries about home**; **three age ranges** (lower / middle = this build / higher).
- **Names in use:** `wonder-companion/index.html`, `tests/smoke.js`, `tests/tools/fonts-check.js`, `tests/tools/dc-check.js`, `tests/tools/teacher-demo.js` (`node tests/tools/teacher-demo.js <outdir>`: made-up class of 8, 8 screenshots), `docs/live-checks.md` (checklist A–F with a Results table), `docs/progress.md`, `docs/decisions.md`, `docs/known-issues.md`, `docs/safety.md`, `docs/tablets-and-setup.md`, `docs/superpowers/specs/2026-12-02-version-9-fixes-design.md`, `docs/superpowers/plans/2026-12-02-version-9-fixes.md`, the report design and plan (`…2026-12-01-child-journey-report-design.md`, `…2026-12-01-wonder-journey-report.md`), `.claude/agents/{scout,builder,engineer,reviewer}.md`, `.claude/skills/reflect/SKILL.md`, `handoff-wonder-companion.md`.
- **Code (chat #5):** `deviceVoice`, `ttsKind` ("claude" / "device" / null), `capsReady`, `Teacher.pressRefresh`, `Teacher.refresh`, `Teacher.keys`, `newKeys`, `inboxRefreshLabel`, `paintAlerts`, `paintBooks`, `inboxSnapshot`, `inboxRestore`, `renderTeacher` / `drawTeacher`, `Teacher.drawSeq`, `Teacher.drawing`, `Teacher.shown`, `Teacher.told`, `#inboxRefresh`, `.btn.small.fresh`, `window.__teacherRefresh` (`#fast` only). Child side: `renderHome`, `renderWaiting`, `renderLibrary`, `Store.refreshReviews`, `deliverReview`, `homeBadge`, `showPage`, `renderReflect`, `renderNote`, `DEMO`.
- **UI copy (Version 9, exact):** "Refresh", "Refresh (<n> new)", "Refreshing…", "Up to date.", "The inbox could not be refreshed. What you see is from earlier, so something new may be missing. Check the connection and press Refresh again.", "1 new item has arrived. Press Refresh to see it.", "<n> new items have arrived. Press Refresh to see them.", "Read-aloud works (this tablet’s own voice)".
- **UI copy (earlier, exact):** "What are you curious about today?", "Make my book", "My library", "Tell a grown-up", "Change me", "Make your avatar", "That's me!", "Ask your teacher to set up this tablet", "This is the teacher's tablet", "Approve", "Not this one", "Fact check", "Looks right", "Check this", "Looks wrong", "Recorded in our safeguarding system", "Make copy", "Given to the child", "Delete without a copy", "Topic name to read", "Reports for parents' evening", "Make report", "Make all", "Looks good", "Show", "Save a copy", "Check opening times and prices before you go.", "Enter the teacher PIN to leave".
- **SDD workspace (not in git):** `.superpowers/sdd/2026-12-03-version-10-child-screens/` holds the ledger `progress.md`, the briefs `task-N-brief.md`, reports `task-N-report.md` and review packages. It is git-ignored, so a new cloud session does **not** have it; its content that matters is copied into section 10 below. Helper scripts (superpowers plugin, `skills/subagent-driven-development/scripts/`): `sdd-workspace PLAN`, `task-brief PLAN N` (writes `task-N-brief.md`), `review-package PLAN BASE HEAD`.

## 10. Work state
| Item | Status | Version / location | Notes |
|---|---|---|---|
| Teacher-led tablets + Wonder Journey report + Version 9 | done, live, in `main` | live Version 9 (1796257580-f888) | phone voice untested on a real iPhone |
| V10 design + mockup + plan | approved | `docs/superpowers/…2026-12-03-version-10-…` | |
| V10 Task 1: book words (format mark, prompt, `DEMO`, fact check) | done, reviewed (Approved), checked | 7071fd7 | minor points parked (below) |
| V10 Task 2: reader (strip, corners, one speaker) | done, reviewed (Approved), checked (full smoke PASS) | 29d02b2 + 99fa8a3 | minor points carried (below) |
| V10 Task 3: the picture fills the screen; the strip never hides it | **built by the engineer, NOT yet reviewed or checked by the orchestrator** | 9956d67 (on WIP b75f1af, cad84d9, b01282a) | review + own checks next (section 11) |
| V10 Task 4: the end of the book (What-if, goodbye, no reflection or note) | not started | plan | carry T2-M1, T2-M4 into its brief |
| V10 Task 5: Home (full-screen book, Not now, waiting line, 30-s check, guard) | not started | plan | Review Focus 1, 2, 5 |
| V10 Task 6: teacher's check, keepsake, footer | not started | plan | carry T1-M5 into its brief |
| V10 Task 7: final checks and docs (orchestrator) | not started | plan | then final whole-branch review |
| Publish Version 10 / merge to `main` | not asked yet | — | ask with the probe-record permission in the same question |
| Worries about home | not started | — | after Version 10 |
| `docs/school-app-plan.md` (three age ranges) | not started | — | later |
| `reflect` for chats #5 and #6 | not run yet | — | evidence below |
| Gallery thumbnail for the live app | not set | — | optional; Share menu |

**How briefs are made (chat #6 pattern):** run `task-brief PLAN N`, then append "# Binding context for this task (from the plan and design)": the plan's Global Constraints (plan lines 19–35), the design sections and mockups to build to, what earlier tasks left in the code, extra items carried from reviews, "Tests this replaces", and "Done when" (the plan's commands, a full smoke PASS, FONTS PASS, `git diff <base> -- wonder-companion/index.html` shows no change inside the screening code, and named screenshots looked at). The engineer's dispatch also says: TDD (show the new part failing first), commit WIP snapshots at working states (the container can restart), no subagents, write the report to `task-N-report.md`, reply with a short status only, commit with the two attribution lines, don't push.

**Ledger content (from the git-ignored workspace):**
- Ruling A: in Task 2 the last page keeps `#toReflect` and `#readAgain` (now in `.v10-last`) until Task 4 replaces them.
- Ruling B: the prompt may name the forbidden phrase inside a "never write" rule (prompt rule 14); the test checks the old copy-this line is gone.
- Pre-flight scan: no other conflicts between tasks (T3 reuses `everyPage`'s "props the words name" rule; T5 Step 4 adds `toUsualHome` for older parts that seed approved unread books).
- Parked from Task 1 review (for the final review): M1 older books now get `DEFAULT_WHAT_IF` for a missing `wonder_prompt`/built last page (accept: needed for the What-if page); M2 `factList` cut 500 → 800 characters for every book (harmless); **M3 a "What if…?" page also appears on gentle versions about sensitive topics (see section 12)**; M4 `DEMO.answer` has 3 sentences, the prompt asks for 1–2; M5 the gentle-version path isn't asserted to stamp the mark (→ Task 6 brief), plus a no-op `.replace('[HERO]','[HERO]')` in `v10Book`; M6 prompt rule 14 sits after rule 13 (order quirk).
- Carried from Task 2 review: **T2-M1** `voiceOn()` lets a stored value beat the in-memory value, so with storage holding "off" and writes failing, "Voice on" stays off (→ Task 4, with a test where reads work and writes throw); **T2-M4** dead slow-voice code (`slowVoice`, `rate()`, the 1.45 factor, `380 / rate()`) (→ Task 4); T2-M3 the loose page-turn bound (→ Task 3, in its brief); T2-M7 on the teacher's tablet the fixed `#banners` (z-index 25) can cover Home/Tell while an alert is up (→ Task 3, in its brief); T2-M6 the speaker's off-state contrast checked only in light mode (→ Task 3, in its brief); accepted: T2-M2 `reducedMotion` now times only the click handler; T2-M5 a voice refused mid-visit leaves later books with no speaker; a late voice starts reading on the next page.
- Task 3 brief's extra items: phone arrows low just above the strip as in `V10ReadPhone.jpg`; re-measure the page turn and set the bound to ~1.5× (never above 3500), don't make paint slower; corners reachable while a banner shows (check: `#v10HomeBtn` visible, not covered, clickable on the teacher's tablet with an alert up); dark-mode screenshots with the speaker off and its contrast ≥ 4.5:1.

**Task 3 engineer's report (summary; the full report stayed in chat #6's container):** status DONE_WITH_CONCERNS.
- How it works: the svg always covers the screen and its `viewBox` frames the page (`v10Layout(leaf)`, run when a page goes in, on resize/rotation and when a font arrives): the biggest picture up to "cover" that keeps every cast member, scene prop, label and the glow's centre on screen and ≥ 10 units above `.v10-bottom` (the strip plus the last page's buttons), leaves the arrows a free spot, and keeps items clear of the corner buttons when that costs under 15%. Where the painting stops short, a wash in the scene's own sky/hill/ground colours carries on (`settingArt` returns them). Reader labels now stand beside what they name (`labelLayoutNear`, `near: true`); the teacher's viewer, keepsake and covers still use `labelLayout`. Strip text shrinks 1 px at a time to `--v10-fs-min` (18 px; 20 px for ages 4–6), then scrolls; `.v10-bottom` max-height 45%; page dots got their own 28 px row. Arrows: tablets at 44% of the height, phones and landscape just above the words, moved to the nearest free spot; 56 px in landscape. Banner: a `ResizeObserver` on `#banners` sets `--v10-banner`, so the corners sit below an alert. Dark-mode runs turn the speaker off and check "Voice off" contrast (over 7:1 on a white page).
- Tests: `v10Picture` (all 13 sample pages + a seeded older book with a 100-word page 2, at the four sizes, light and dark; rotation 390×844 ↔ 844×390; teacher's tablet with an urgent alert at 1280×800 and 390×844); RED 515 failure lines; GREEN the 9-part run and two full runs PASS; FONTS PASS; hunks not in the screening code. Screenshots `v10-picture-<w>x<h>-p<n>-light|dark.png`, `-long.png`, `v10-picture-banner-*.png`; `V10_DUMP=1` prints measurements. No older part needed a geometry change; `readWithMe`'s bound 3500 → **2600 ms** (page turn measured 1470–1895 ms before, 1535–1741 ms after; `v10Layout` costs 3–11 ms).
- Its concerns (judge them with the screenshots, then decide whether to show the user): (1) on a 390×844 phone the picture is smaller than the mockup: painting covers 48–75% of the area above the words (three spread-out characters can't be larger without re-spacing the scene), with an empty-sky wash on pages 0 and 12; (2) on 844×390 the answer page's top labels ("lens", "infrared lights") sit partly under "Tell a grown-up"; (3) "no bars" is met by the svg box plus the wash, not painted pixels at every edge: painting share 1280×800 84–100%, 1024×768 88–100%, 390×844 48–75%, 844×390 51–100%, the 100-word page at 1280×800 67% (the test asserts ≥ 65% on screens ≥ 1000 px wide); (4) 2600 ms could trip on a very loaded machine (3500 allowed).

**Evidence for `reflect` (chats #5 and #6):**
- Chat #5: PASS while every lesson page showed 2–3 letters per line (now caught by `lessonBox`); the republish needed a third publish ("identical content" refusal); the reviewer caught an iOS-only gap (voice primer on `pointerdown`); `resuming` flaky; a worker's first background smoke run had no `node` and did nothing.
- Chat #6: a container restart killed the Task 2 engineer mid-task; recovered by committing its working tree as a WIP snapshot and resuming the same agent with SendMessage (CLAUDE.md's rule covers only usage limits; propose extending it to restarts, and telling engineers to commit WIP snapshots at working states).
- Chat #6: the SDD workspace is git-ignored, so a handoff to a new cloud session loses the ledger, briefs and reports unless the handoff copies them.
- Chat #6: the full-screen SVG filters made a page turn ~4× slower in the test browser; the engineer widened four timing bounds.
- Chat #6: a `sed` edit of the canvas glow silently didn't apply (escaping); caught by a grep count of 0; redone with an exact node replace.
- Chat #6: the first mockup screenshots were ~8 MB of PNGs; redone as JPEG quality 82 (1.2 MB).

## 11. Next steps
1. **Next action:** in the new cloud session (repo `cuongsimon-glitch/wonder-companion`), read CLAUDE.md and the docs, then fetch `claude/laughing-euler-w6p4qi` and work from it (start this session's branch from it). Task 3 is built (`9956d67`) but not reviewed: rebuild the Task 3 brief (section 10's pattern and the Task 3 extra items), write the engineer's report summary from section 10 into the workspace as `task-3-report.md`, make the review package for BASE `99fa8a3` → HEAD `9956d67` (the handoff file commit `3ba921c` sits in that range; leave `handoff-wonder-companion.md` out of the diff), dispatch the reviewer, and run the Done-when checks yourself (`SMOKE_ONLY=v10Picture,v10Reader,everyPage,avatarHero,phone,darkMode,reducedMotion,readWithMe,teacherTablet node tests/smoke.js`, a full smoke run, FONTS PASS, and look at the `v10-picture-*` screenshots for pages 0, 3, 11, 12 at the four sizes, light and dark). Then look closely at the 390×844 and 844×390 screenshots for the engineer's concerns (1)–(3) and decide whether to fix them or show the user.
2. Tasks 4, 5, 6 the same way (engineer → reviewer → own checks; carry the items in section 10); then Task 7 and the final whole-branch review (most capable model), two full smoke runs, FONTS PASS, screening byte-identical, screenshots of every new screen at 1280×800 and 390×844, light and dark.
3. Update the docs (CLAUDE.md's child paragraph, `docs/progress.md`, `docs/decisions.md`, `docs/known-issues.md`, `docs/safety.md`), then ask the user to publish app Version 10 and merge, with the probe-record permission in the same question. Use CLAUDE.md's republish steps.
4. Ask the user what Version 9 did on the iPhone (lesson text in whole lines; "Read to me" with the phone's own voice; the tablet check wording; "Refresh (1 new)"); record results.
5. Brainstorm worries about home (rule 52), keeping every safety rule.
6. School decisions; then `docs/school-app-plan.md` with the three age ranges (rule 59).
7. End of session: update docs, run `reflect` with the evidence in section 10.

## 12. Open questions ⚠️
- **"What if…?" on gentle versions (raise at a sensible point; the user said issues can be sorted "when you think it's time"):** the prompt asks every book, including a teacher's gentle version about a sensitive subject (for example a pet dying), to end with a playful "What if…?" question. Options: keep it (the teacher reads every gentle book before release) or let gentle versions end with a calm, reassuring line instead. Not yet put to the user.
- **Worries about home:** who is "the designated human" (the DSL?); what counts as a worry (only questions the screening flags, or also those the AI judges "home life"?); how long the record is kept against the year-end sweep; nothing may lower a tier and every question still reaches a teacher.
- **Version 9 on the iPhone:** results of the user's live checks not yet reported.
- **School decisions:** DSL name; DPIA (privacy-legal plugin can draft); confirmation from Anthropic that teacher-led use with children on claude.ai is allowed; tiers for test cases 35–37.
- **Art judgement calls:** hedgehog and cloud placement (no comment yet).
- **Gallery thumbnail:** optional (the user can set one from Share).

## 13. Re-attach checklist
- [ ] `handoff-wonder-companion.md` (this file): attach it to the new chat. It is also committed in the repo root on branch `claude/laughing-euler-w6p4qi` (`main` still has handoff #5).
- Nothing else to attach: the user's notes PDF is quoted in full in section 4 (rules 52–59), and everything else is in the GitHub repo `cuongsimon-glitch/wonder-companion` (start the new cloud session with that repo; Version 10 work is on `claude/laughing-euler-w6p4qi`) and the two Artifacts (live app and mockup canvas).

---
<sub>Audit: 13/13 sections · 68 rules · 7 corrections · 175 data points · secrets removed: none found (user's name, email and a child's name kept out) · generated by active-memory</sub>
