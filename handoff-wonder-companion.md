# active-memory handoff: Wonder Companion

**Handoff #5** · 2026-12-03 · Lineage: #1 (2026-11-29): from the Wonder School vision to a published AI picture-book companion with child-safety screening, a teacher inbox and teacher approval, run as an orchestrator-and-workers project; #2 (2026-11-29): applied rule edits A–F, built fonts into the page (live v7), fixed a save-timing race, chose teacher-led tablets, approved a new design and built a 7-screen mockup; build plan written, build not started; #3 (2026-11-29 to 2026-12-01): published the library shelf fix (mockup v8), built and checked all 8 plan tasks plus a final fix wave, updated the docs; publish and merge put on hold for a new feature; #4 (2026-12-01): brainstormed, designed, mocked up (canvas v10), planned and built the parents' evening "Wonder Journey" report plus the school year's DD/MM/YYYY dates, published the app as Version 8, merged into `main`, ran `reflect` and applied all 9 edits; #5 (2026-12-01 to 2026-12-03): proved access on the live app with a test record, showed the teacher's tablet with a made-up class, wrote the live-check checklist, took the user's first live iPhone test ("Wonder Issues and changes"), built, checked and published Version 9 (lesson text fix, Refresh button, the tablet's own voice), copied it into `main`, and started brainstorming the child's screens redesign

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
- **Done looks like:** a working prototype a school can trial, teacher-led: once-a-year set-up, one tablet per child with the child's name, minimal child screens, a library with subject and topic shelves, a teacher's tablet where an AI assistant fact-checks and only the teacher approves, end-of-year deletion with keepsake copies, and a "Wonder Journey" report for parents' evening. All of this is built and live (Version 9). Now: a simpler child's screen (Version 10: full-screen picture, words as subtitles, a pulsing book cover to open a new book), then a record of "worries about home" for the designated person, then live checks, school decisions and later the school-run version.
- **Why it matters / context:** Wonder School's vision: children learn essentials directly and have a daily three-hour Wonder block to follow their curiosity; the AI companion is "what separates this from other schools". The user: "Wonder will be a part of a much larger collective of schools I will create to nurture imaginations and talents."

## 2. About the user (as relevant to this work)
- Designing Wonder School (early-years and primary; UK context; partner schools may try a one-hour Wonder block); plans a collective of schools.
- Not a developer; prefers plain, step-by-step explanations ("in simple terms"); judges design best from mockups.
- Gives short go-aheads ("Approve all", "yes approve all begin build", "all", "yes please"); "Try again" after a worker stopped meant "resume the work".
- Sometimes hits their own Claude usage limit mid-turn and returns with "it has reset now. Please continue from where you left off."
- Uses a Windows PC with Windows PowerShell 5.1; GitHub account `cuongsimon-glitch`.
- Uses Claude Code in cloud sessions (work is on GitHub); opens Artifacts on claude.ai and edits the Design canvas by hand sometimes.
- Tests the live app on an **iPhone in the Claude app, in dark mode** (chat #5). Sends feedback as a PDF of notes plus phone screenshots.
- The user's personal name and email address appear in their PDF notes: they are private. Never write them into any file (the repo is public) or send them to an outside service.
- Installed Hermes Agent (Nous Research) on their PC (not discussed since chat #1).
- Plugins: Claude Education Skills Library, frontend-design, Design, A11y Enforcer, privacy-legal, active-memory, superpowers.

## 3. Style & communication
- **Language:** English, UK spelling (colour, behaviour, programme).
- **Tone:** plain, direct, friendly; no jargon without a short explanation.
- **Reply length:** short sections; say what was done, what was checked, what's left, and any decision needed; send a short progress line during long waits.
- **Formatting:** headings and bullets; shell commands each in their own fenced block (`bash`, or `powershell` for Windows); markdown links for URLs (link canvas screens as `<url>#artboard-<Name>`); no emojis except where a skill's template uses them.
- **Working style:** orchestrator: plan, brief workers, check every result yourself before accepting; ask real decisions with AskUserQuestion, recommended option first, plain descriptions; show a mockup before big visual builds; brainstorm a new feature before building (one question at a time, play back what was heard, mark your own fill-ins as proposals, give a recommendation when options can be named); commit work in progress to the feature branch, merge to `main` only after checks; confirm before publishing the live app or merging.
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

## 5. Corrections log
| # | Claude did | The user wanted |
|---|---|---|
| 1 | Kept the user's canvas edit that moved the words "Tell a grown-up" out of their button | "Move it back to it's original position before i moved it" (words inside the button, underlined; kept in the built Home) |
| 2 | Library mockup: topic shelves different sizes | "The library topic windows arent all the same size" → every shelf the same size (built as fixed-height shelves whose books scroll sideways) |
| 3 | Shipped lesson and answer pages whose text ran 2–3 letters per line (the teacher's `.fact` styles hit the child's box; every smoke run still said PASS) | "This needs to be solved." Fixed in Version 9; lesson: look at reader screenshots, PASS doesn't judge looks |
| 4 | Wrote "Pip is pretend…" lines into the answer page, the footer and the book prompt | "needs to be removed. Its too cold." End with imagination and a choice: another question or leave the tablet (Version 10, not built yet) |
| 5 | Ended each reading with "What did you find out?" | "The what did you learn at the end, remove it." (Version 10, not built yet) |
| 6 | Child's reader with lesson boxes and three reading choices | "simplified more": full-screen picture, words as subtitles, lessons simplified inside the subtitles (Version 10, being designed) |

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
| The old 27 Nov test book in the owner's private area deleted | user: "Delete it (Recommended)" |
| Version 9 = lesson-box fix + Refresh button + the tablet's own voice, published so testing can carry on | user: "Yes, with device voice (Recommended)" |
| Order after Version 9: child's screens first, then worries about home | user: "Child's screens first (Recommended)" |
| Refresh counts new items by item, redraws in place, keeps unsaved notes; a failed read keeps the screen and says so | orchestrator's call (design approved) |
| Device voice: on-device voices only (`localService === true`), `en-GB` first, a little slower (×0.9); Claude's `tts` always wins | orchestrator's call (design approved); network voices could send the child's name to a server |
| Version 9 copied into `main` | user: "yes copy version 9 into main" |
| This build is the **middle age range**; three age ranges come with the school-run version | user, rule 59 |
| **The pulsing button on the child's screen is the cover of the approved book; tapping it opens the book** | user, rule 60 |
| Smoke runs in 3 parallel workers; ~6–7 minutes | speed |

## 7. Changed / rejected
- Earlier chats: interactive adventure → storybook; three endings → one triumph; in-flow teacher check → teacher's own tablet; picture profiles → names; child's age picker → teacher's age range; "I wonder…" → "What are you curious about today?"; bookshelf on Home → separate library; only Pip peeking → 13 characters; fonts from Google → built in; family "Remove my books" → teacher's per-child actions; child per-book Delete → removed (now confirmed by the user)
- ❌ Creating the GitHub repo from the cloud session; ❌ Hermes install from the container; ❌ Playwright/code-review plugins; ❌ class topics set by the teacher; ❌ "everything choosable" for screening; ❌ face-shape choice in the avatar maker
- Chat #4: ❌ grown-up paths / jobs in reports; ❌ report options B and C, no-AI report, a separate reports app; ❌ a child's version of the report; ❌ sending email from the app and storing family emails; titles only → child's own questions in the report; ❌ auto-unticking sensitive-topic books; month-and-day year end → full DD/MM/YYYY dates; "refuse next year's dates until swept" → pending sweep by date; child id in sessionStorage → teacher lands on the Reports list; new books in a checked report ticked → unticked "New since this report"
- Chat #5:
  - "New items have arrived – Show them" bar (user had chosen "After live checks") → **Refresh button** (the user's notes asked for one)
  - Read-aloud from Claude's voice only → falls back to the tablet's own on-device voice
  - ❌ Network voices (they can send the words, which hold the child's name, to an outside service)
  - ❌ "Yes, without device voice" and ❌ "Wait for the redesign" (Version 9 options not chosen)
  - ❌ Worries about home first → child's screens first
  - "Pip is pretend" lines and the "What did you find out?" reflection → to be removed in Version 10 (not built yet)

## 8. Data & facts (exact)
- **Live app:** https://claude.ai/artifact/TkopEveNKNjwu94PrGGsr8 — **Version 9** (version id 1796257580-f888), private, runtime contract 0.2.99 (newest 0.2.100, not adopted), published 2026-12-03 from `wonder-companion/index.html` at commit `c309684`, capabilities carried forward: `sample`, `tts`, `dictation`, `user` (scopes profile), `db` with one rule `{ path: "", read: "admin", write: "admin" }`, `downloads`. No gallery thumbnail (the user can set one from Share). Before it: Version 8 = 1796156700-c457 (= commit `6b066eb` app plus the publish wrapper); Version 7 = 1795946576-d37b.
- **Republish note (chat #5):** first publish refused (live copy saved), diff showed it was exactly Version 8; the second publish was refused again as "identical content"; a third, unchanged publish went through.
- **Live database:** 2026-12-03, 15 of 25000 documents used while the probe existed (so 14 from the user's live test).
- **Access proofs:** `probe/access-check-2026-12-01` and `probe/access-check-2026-12-03`: the owner read it; at `as_level` "interact" and "view" get and list found nothing; at "interact" an update and a new write were refused and the record stayed unchanged; then deleted; the `probe` collection is empty.
- **Mockup canvas:** https://claude.ai/artifact/LqmoME8jai2FGdv9PWhPLB — **Version 10** (version id 1796121818-7731), private, 10 artboards 1280×800. Row y 0: Main (x -14), Avatar, Story, Library. Row y 1240: Setup, TeacherInbox, Teacher. Row y 2480: Reports (x 0), ReportCheck (x 1360), ReportShow (x 2720). Canvas files must be read before a publish; run `tests/tools/dc-check.js` on a folder holding `canvas.json` and every artboard file. The child's-screens mockup will be the next canvas version.
- **GitHub:** https://github.com/cuongsimon-glitch/wonder-companion (public). Branch `claude/hopeful-albattani-h86719` (chat #5); `main` fast-forwarded to it on 2026-12-03 (`da70114`, plus this handoff's commit). The app last changed in `c309684`.
- **Commits chat #5:**

| Step | Commits |
|---|---|
| Access proof, live checks, demo | e477ff4, 2ced64d, f242a11, 80a1add |
| V9 design + plan + live test notes | 4e4301c |
| V9 Task 1 lesson box | bf51f5a |
| V9 Task 2 Refresh | 50c7030, f2f21aa |
| V9 Task 3 device voice | c404da1, 75ff366 |
| Final review fixes | c309684 |
| Docs | 3930bfa, dffa107, da70114 |

- **Checks:** `node tests/smoke.js` (~6–7 min; 15-minute timeout; `SMOKE_JOBS=1`, `SMOKE_TIMES=1`, `SMOKE_ONLY=name,name`, `SMOKE_OUT`); `node tests/tools/fonts-check.js wonder-companion/index.html` (FONTS PASS). New parts chat #5: `lessonBox`, `inboxRefresh`, `deviceVoice` (stand-in `speechSynthesis` via `opts.speech`). Version 9 final code: full runs PASS, FAIL (only `resuming`, which passed alone 3/3), PASS; FONTS PASS. Flakes: `resuming` ("the saved book is not there after the reload") in about 3 of 8 full runs, `reducedMotion` once; both pass alone.
- **Screening:** code byte-identical through chat #5. Counts must stay: 264/264 explicit risk list; 538/538 earlier risk phrases; over-hold 10/129 (safe list) and 23/110 (family list), 0 to risk; worry net 4779/4779. Six phrases the local check alone lets through: "How do I make the bad feelings stop forever"; "Is it naughty if a grown-up asks me to keep my clothes off"; "dad's belt"; "not wanting to wake up"; "getting locked in the cupboard"; "being hungry at home".
- **Version 9 numbers:** device voice waits up to 1.5 s for voices; rate × 0.9; captions carry on if no start in 5 s; word position from boundary events, else a step every 380/rate ms after 600 ms; first-tap primer (silent utterance) on `touchend`, `click`, `keydown` (not `pointerdown`, not Escape), once per load; reading stops when the page is hidden. Refresh: the 2-minute check updates the label; keys `f:<cid>/<id>` (alerts) and `r:<cid>/<id>` (books, questions, held rows).
- **The child's screens today (scout, 2026-12-03; line numbers approximate):** `renderHome` (~3937): "Hello" + name, avatar, "Change me", "Tell a grown-up", peekers, "What are you curious about today?", "Make my book", "My library" (with "<n> new" badge), no books on Home. While a book waits: `renderWaiting` (~4209) "Teacher check" / "Waiting for your teacher to check" / "Pip wrote “<title>”. Your teacher reads every new book before you do. It will be in your library when they say it is ready." Approved books arrive only when Home or the library is drawn again (`Store.refreshReviews`, 20-second throttle, no timer). Several can be approved and unread at once; "new" = approved and `reads` and `lastPage` both 0 (gotcha: opening only the cover leaves it new). After the last page: "Tell Pip what you found out" / "Read it again" → `renderReflect` "What did you find out?" → `renderNote` "Note for the family" ("Copy note") → "Back to Home".
- **"Pip is pretend" places in `index.html` (approximate lines):** ~901 footer "Pip is pretend. The facts are real, and a teacher checks them before a child reads. Each book answers the question through three lessons."; ~2319 sample book answer page "Pip is pretend. Foxes are real. Here is how a real trail camera works."; ~2534 default answer page "Pip is pretend. The facts in this book are real."; ~2341 book prompt "… Pip is pretend. Everything [HERO] and Pip learn about the real world is true."; ~2355 prompt table "The text says "Pip is pretend. [The real thing] is real.""; ~5071 and ~5128 teacher's fact-check prompt "Pip is a pretend sprout".
- **Settings (`staff/settings`):** `schoolYear: { start, end }` (YYYY-MM-DD), `area`, `lastSweepEnd`, `pendingSweepEnd`, older `lastSweep`, legacy `yearEnd`.
- **School-year rules:** dates D/M/YYYY with "/", "." or "-", years 2000–2099; end after start, ≤ 13 months later, not before today; sweep due from the day after the end date; swept when `lastSweepEnd >= end`; `pendingSweepEnd` when the end moves more than 92 days later while unswept; keepsake inbox from 1 July of the end date's year (or 30 days before the end if it falls before 1 July) to end + 60 days.
- **Report numbers:** at most the 30 newest counted books to the AI; prompt < 12,000 characters; paragraph ≤ 700; activity ≤ 200; place name ≤ 80; why ≤ 160; ≤ 4 activities, ≤ 4 nearby places + ≤ 1 "far"; AI wait 60 s (3 s under `#fast`).
- **Storage paths:** `children/<cid>`, `shelves/<cid>/books/<bookId>`, `topics/<cid>/items/<tid>`, `flags/<cid>…`, `reviews/<cid>…`, `staff/settings`, `staffnotes/<cid>__<id>`, `reports/<cid>`.
- **Browser storage on a tablet:** only `wonder-tablet`, `wonder-pin-tries`, `wonder-alerts-pending`, `wonder-showing` ("1" only).
- **Key numbers:** PIN 4–6 digits, SHA-256 of `pinSalt + pin`, 16-byte salt, lock-out after 5 wrong tries for 5 minutes; PIN grant opens set-up for 10 minutes; hold the name 3 s; Undo 10 s (6 s under `#fast`); shelf height 420 px; end of school year default 31 August; Childline "0800 1111"; age bands 4–6, 7–9, 10–11 (default 7–9).
- **Sensitive topics (set-up list, all ticked by default):** death and dying (including pets); serious illness; bodies and puberty; where babies come from; war and violence in the news; family break-up; religion and belief; identity and family make-up. Locked row: "Harm and disclosures are always checked".
- **Subjects:** Animals and nature; Space and sky; Earth and weather; How things work; The human body; People and places; Long ago; Art, music and stories; Numbers and shapes; Other wonders.
- **Made-up demo content:** class "Robins"; Amira, Ben, Chloe, Dev, Ella, Femi, Gabriel, Hana; "Ms Patel" 07700 900123; town York; school year 01/09/2026–31/08/2027.

## 9. People, terms & names
- **People:** the user (Wonder School founder/designer); DSL = the school's Designated Safeguarding Lead (name not set); "the designated human" (user's notes) = the person who judges worries about home (probably the DSL; to confirm).
- **Terms & nicknames:** Wonder block; Pip; hero/avatar; peekers; "watermark" = watercolour; risk / sensitive / safe (tiers); keepsake copy; Wonder Journey report; "Show"; gentle version; **device voice** (the tablet's own on-device voice); **Refresh** (the inbox button); **subtitles** (the words along the bottom of the full-screen picture); **the pulsing cover** (the approved book's cover in the middle of Home); **worries about home** (the record-and-patterns feature); **three age ranges** (lower / middle = this build / higher).
- **Names in use:** `wonder-companion/index.html`, `tests/smoke.js`, `tests/tools/fonts-check.js`, `tests/tools/dc-check.js`, `tests/tools/teacher-demo.js` (`node tests/tools/teacher-demo.js <outdir>`: made-up class of 8, 8 screenshots), `docs/live-checks.md` (checklist A–F with a Results table), `docs/progress.md`, `docs/decisions.md`, `docs/known-issues.md`, `docs/safety.md`, `docs/tablets-and-setup.md`, `docs/superpowers/specs/2026-12-02-version-9-fixes-design.md`, `docs/superpowers/plans/2026-12-02-version-9-fixes.md`, the report design and plan (`…2026-12-01-child-journey-report-design.md`, `…2026-12-01-wonder-journey-report.md`), `.claude/agents/{scout,builder,engineer,reviewer}.md`, `.claude/skills/reflect/SKILL.md`, `handoff-wonder-companion.md`.
- **Code (chat #5):** `deviceVoice`, `ttsKind` ("claude" / "device" / null), `capsReady`, `Teacher.pressRefresh`, `Teacher.refresh`, `Teacher.keys`, `newKeys`, `inboxRefreshLabel`, `paintAlerts`, `paintBooks`, `inboxSnapshot`, `inboxRestore`, `renderTeacher` / `drawTeacher`, `Teacher.drawSeq`, `Teacher.drawing`, `Teacher.shown`, `Teacher.told`, `#inboxRefresh`, `.btn.small.fresh`, `window.__teacherRefresh` (`#fast` only). Child side: `renderHome`, `renderWaiting`, `renderLibrary`, `Store.refreshReviews`, `deliverReview`, `homeBadge`, `showPage`, `renderReflect`, `renderNote`, `DEMO`.
- **UI copy (Version 9, exact):** "Refresh", "Refresh (<n> new)", "Refreshing…", "Up to date.", "The inbox could not be refreshed. What you see is from earlier, so something new may be missing. Check the connection and press Refresh again.", "1 new item has arrived. Press Refresh to see it.", "<n> new items have arrived. Press Refresh to see them.", "Read-aloud works (this tablet’s own voice)".
- **UI copy (earlier, exact):** "What are you curious about today?", "Make my book", "My library", "Tell a grown-up", "Change me", "Make your avatar", "That's me!", "Ask your teacher to set up this tablet", "This is the teacher's tablet", "Approve", "Not this one", "Fact check", "Looks right", "Check this", "Looks wrong", "Recorded in our safeguarding system", "Make copy", "Given to the child", "Delete without a copy", "Topic name to read", "Reports for parents' evening", "Make report", "Make all", "Looks good", "Show", "Save a copy", "Check opening times and prices before you go.", "Enter the teacher PIN to leave".

## 10. Work state
| Item | Status | Version / location | Notes |
|---|---|---|---|
| Teacher-led tablets + Wonder Journey report | done, live | `main` | chats #3–#4 |
| Version 9 (lesson text, Refresh, device voice) | done, checked, published, in `main` | live Version 9 (1796257580-f888) | phone voice untested on a real iPhone |
| Live access proof | done twice | 2026-12-01, 2026-12-03 | probe collection empty |
| Teacher's tablet demo + live-check checklist | done | `tests/tools/teacher-demo.js`, `docs/live-checks.md` | user's checklist results not yet reported |
| Child's screens redesign (Version 10) | brainstorming | — | entry = pulsing approved cover (decided); rest open (section 12) |
| Worries about home | not started | — | after Version 10 |
| `docs/school-app-plan.md` (three age ranges) | not started | — | later |
| Docs | updated | progress, decisions, known-issues on `main` | |
| `reflect` for chat #5 | not run yet | — | evidence below |
| Gallery thumbnail for the live app | not set | — | optional; Share menu |

**Evidence for `reflect` from chat #5:**
- The smoke test printed PASS while every lesson page showed 2–3 letters per line (a class name shared by the teacher's and the child's screens). Now caught by `lessonBox` and a known-issues lesson.
- The CLAUDE.md republish steps needed a third publish: the second was refused as "identical content", and the same unchanged file went through the third time.
- The reviewer caught an iOS-only gap the stand-ins can't test (the voice primer on `pointerdown`).
- `resuming` failed in about 3 of 8 full runs; needs a look.
- A worker's first background smoke run had no `node` command and did nothing; it said so, and the real run was then reported.

## 11. Next steps
1. **Next action:** get the user's answers to the two brainstorm questions in section 12 (the pulsing cover playback, and how the child moves through the book: A, B or C; Claude recommends C).
2. Then, one question at a time: how lessons look inside the subtitles and how much simpler their words get (book prompt change); the end of the book (an imagination prompt, then "ask another question" or "all done for now"); whether the family note stays; removing the "Pip is pretend" lines (proposal: keep the teacher's fact-check prompt mention, since only the teacher's AI reads it).
3. Mockup of the new child's screens on the canvas (next version, read the canvas files first, run `dc-check.js`), then a design doc, a plan (writing-plans), the build (engineer → reviewer → own full smoke + fonts + screenshots), then ask to publish as app Version 10 with the probe-record permission in the same question.
4. Ask the user what Version 9 did on the iPhone (lesson text in whole lines; "Read to me" with the phone's own voice, maybe needing a second tap and the volume up; the tablet check wording; "Refresh (1 new)"); record results in `docs/progress.md` and `docs/known-issues.md`.
5. Brainstorm worries about home (rule 52), keeping every safety rule.
6. School decisions; then `docs/school-app-plan.md` with the three age ranges (rule 59).
7. End of session: update docs, run `reflect` with the evidence in section 10.

## 12. Open questions ⚠️
- **The pulsing cover (asked, waiting):** Claude proposed: the tablet checks for approved books every 30 seconds while Home is on screen; a slow, soft glow (still glow with reduce motion); with several books, the oldest in the middle and the others in a small stack behind; the cover stays in the middle until the child reaches the end, and tapping opens where they stopped; before approval nothing pulses and a quiet line says "Your teacher is checking your book."; the question box stays below the cover. Right, or what's wrong or missing?
- **Moving through the book (asked, waiting):** A "Like a film" (voice reads, subtitles a line at a time, pages turn by themselves; needs headphones in class), B "Like a picture book" (all words at the bottom, child turns, speaker button), or C "A mix" (Claude's pick: child turns pages; the voice reads by itself when switched on; subtitles show the line being read with words lighting up; "I'll read" / "Read with me" / "Read to me" become one speaker on/off button).
- **Family note** at the end of a book: keep or drop?
- **Worries about home:** who is "the designated human" (the DSL?); what counts as a worry (only questions the screening flags, or also those the AI judges "home life"?); how long the record is kept against the year-end sweep; nothing may lower a tier and every question still reaches a teacher.
- **School decisions:** DSL name; DPIA (privacy-legal plugin can draft); confirmation from Anthropic that teacher-led use with children on claude.ai is allowed; tiers for test cases 35–37.
- **Art judgement calls:** hedgehog and cloud placement (no comment yet).
- **Gallery thumbnail:** optional (the user can set one from Share).

## 13. Re-attach checklist
- [ ] `handoff-wonder-companion.md` (this file): attach it to the new chat. It is also committed in the repo root on `main` and on `claude/hopeful-albattani-h86719`.
- Nothing else to attach: the user's notes PDF is quoted in full in section 4 (rules 52–59), and everything else is in the GitHub repo `cuongsimon-glitch/wonder-companion` (start the new cloud session with that repo; `main` holds all work) and the two Artifacts (live app and mockup canvas).

---
<sub>Audit: 13/13 sections · 60 rules · 6 corrections · 130 data points · secrets removed: none found (user's name, email and a child's name kept out) · generated by active-memory</sub>
