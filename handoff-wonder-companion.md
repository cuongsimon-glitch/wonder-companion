# active-memory handoff: Wonder Companion

**Handoff #4** · 2026-12-01 · Lineage: #1 (2026-11-29): from the Wonder School vision to a published AI picture-book companion with child-safety screening, a teacher inbox and teacher approval, run as an orchestrator-and-workers project; #2 (2026-11-29): applied rule edits A–F, built fonts into the page (live v7), fixed a save-timing race, chose teacher-led tablets, approved a new design and built a 7-screen mockup; build plan written, build not started; #3 (2026-11-29 to 2026-12-01): published the library shelf fix (mockup v8), built and checked all 8 plan tasks plus a final fix wave on branch `claude/lucid-bohr-t812o3`, updated the docs; publish and merge put on hold because the user asked for a new feature first (a child journey report on the teacher's tablet); #4 (2026-12-01): brainstormed, designed, mocked up (canvas v10), planned and built the parents' evening "Wonder Journey" report plus the school year's DD/MM/YYYY dates in Set-up (4 tasks + final review fix wave), published the app as Version 8, merged everything into `main`, ran `reflect` and applied all 9 edits

## 0. Instructions for Claude (read first)

You are continuing work from a previous chat. That chat is gone; this file is the complete context and the source of truth.

1. Read this whole file before replying.
2. Follow sections 3 (Style), 4 (Hard rules) and 5 (Corrections) in every reply, for the rest of this chat. They override your defaults.
3. Use the values in section 8 exactly. Never round, re-estimate, or "correct" them.
4. Do not suggest anything listed in section 7 (Changed / rejected) again unless the user brings it up.
5. Code word: None active. If the user types /amcodeword, start every reply with the phrase they choose (default "Yes Boss!").
6. Your first reply: at most 5 lines covering the goal, the current state, and the next step (section 11). Mention any files from section 13 that were not attached. Ask the questions in section 12 if there are any. End with "Ready to continue with <next step>?" Then wait for the user's go.

## 1. Mission
- **Goal:** build Wonder Companion, the AI learning companion for Wonder School. A child (4–11) asks any question; the AI writes an animated watercolour picture book that answers it, starring the child's own avatar with Pip as sidekick; it must be safe for children (sensitive questions flagged to a teacher, children's data protected).
- **Done looks like:** a working prototype a school can trial, teacher-led: once-a-year set-up, one tablet per child with the child's name, minimal child screens, a library with subject and topic shelves, a teacher's tablet where an AI assistant fact-checks and only the teacher approves, end-of-year deletion with keepsake copies, and a teacher-made "Wonder Journey" report of each child for parents' evening. All of this is now built, published (live Version 8) and merged; what remains is live checking inside Claude, school decisions, and later the school-run version.
- **Why it matters / context:** Wonder School's vision: children learn essentials directly and have a daily three-hour Wonder block to follow their curiosity; the AI companion is "what separates this from other schools". The user (chat #4): "Wonder will be a part of a much larger collective of schools I will create to nurture imaginations and talents."

## 2. About the user (as relevant to this work)
- Designing Wonder School (early-years and primary; UK context; partner schools may try a one-hour Wonder block); plans a collective of schools.
- Not a developer; prefers plain, step-by-step explanations ("in simple terms"); judges design best from mockups.
- Gives short go-aheads ("Approve all", "yes approve all begin build", "all", "yes please"); "Try again" after a worker stopped meant "resume the work".
- Sometimes hits their own Claude usage limit mid-turn and returns with "it has reset now. Please continue from where you left off."
- Uses a Windows PC with Windows PowerShell 5.1; GitHub account `cuongsimon-glitch`.
- Uses Claude Code in cloud sessions (work is on GitHub); opens Artifacts on claude.ai and edits the Design canvas by hand sometimes.
- Installed Hermes Agent (Nous Research) on their PC (not discussed since chat #1).
- Plugins: Claude Education Skills Library, frontend-design, Design, A11y Enforcer, privacy-legal, active-memory, superpowers.

## 3. Style & communication
- **Language:** English, UK spelling (colour, behaviour, programme).
- **Tone:** plain, direct, friendly; no jargon without a short explanation.
- **Reply length:** short sections; say what was done, what was checked, what's left, and any decision needed; send a short progress line during long waits.
- **Formatting:** headings and bullets; shell commands each in their own fenced block (`bash`, or `powershell` for Windows); markdown links for URLs (link canvas screens as `<url>#artboard-<Name>`); no emojis except where a skill's template uses them.
- **Working style:** orchestrator: plan, brief workers, check every result yourself before accepting; ask real decisions with AskUserQuestion, recommended option first, plain descriptions; show a mockup before big visual builds; brainstorm a new feature before building (one question at a time, play back what was heard); commit work in progress to the feature branch, merge to `main` only after checks; confirm before publishing the live app or merging.
- **Avoid:** overstating what works (say plainly what couldn't be tested: live AI, read-aloud, dictation, real downloads and real sign-in only work inside Claude); passing on worker claims unchecked; publishing or merging unverified safety code; adding admin work for teachers; writing a test result into docs before the run has finished.

## 4. Hard rules (word for word)
1. "You (the main session) are the orchestrator. You plan, write briefs and check results. You don't do bulk work yourself when a worker can do it."
2. "Pick the worker by how hard the job is. Quick, clearly defined work goes to the Haiku workers: finding files, renames, formatting, running tests, a small change to an exact brief. Work that needs judgment goes to the Sonnet workers: a feature across several files, a bug with no obvious cause, reviewing a diff."
3. "Every brief states the goal, the files to read, and a "Done when:" check that can be run or seen." (CLAUDE.md adds item 4: "**Tests this replaces:** which existing test checks the change makes obsolete, and that the worker may update them." and, chat #4, item 5: "**Constraints:** paste the plan's Global Constraints (or the design's binding rules) into the brief; a task's own section doesn't carry them.")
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
37. CLAUDE.md (approved and applied): "For any change to screening or word lists, test it yourself on a fresh set of questions the worker has never seen, kept outside the scratchpad; a worker's score on its own lists doesn't count."
38. CLAUDE.md (approved and applied): "Safety screening: nothing may lower a tier, and every question a child asks must reach a teacher; reject any change that adds an exception. The one exception is the school's own choice of sensitive topics on the set-up screen; harm and disclosure checks can never be switched off."
39. "Approve all" (chat #3: the go-ahead for the library fix, the mockup and the whole build).
40. "Before we do that lets add to the build, let me know if we need a new chat for this. There should be a button on the teachers screen to generate reports of this child's journey so far with suggested activities and places to visit for their child to experience outside of the classroom." (chat #3; done in chat #4)
41. "the purpose is for parents evening for everyone including the child to see where their imagination takes them. This imagination is important and should be nurtured. Yes the report is used for this event called parents evening it traditionally reports to the parents the childs progress. The parents can hold a copy of it if they wish." (chat #4)
42. "the child should be allowed to explore their imaginations, pointing towards grownup paths is something later on, If it's suggested now it could restrict them in a sense. Grown up paths yes but much later down the line." (chat #4)
43. "the setup page should include DD/MM/YYYY for start and end of academic year if that helps with anything relavent in the build use it too." (chat #4)
44. CLAUDE.md (approved and applied, chat #4 reflect): "Before ruling on dates, deletion or retention, list the cases the rule must handle (a brand-new school, a correction, the year boundary) and put them in the fix's "Done when:"."
45. CLAUDE.md (approved and applied): "When asking the user to publish, ask in the same question for permission to write and delete one probe record for the live access check."
46. CLAUDE.md (approved and applied): "If a worker stops at a usage limit, commit its changes as a snapshot on the feature branch, then resume the same worker with SendMessage after the reset."
47. CLAUDE.md (approved and applied): "To republish from a new chat: publish once (it is refused and the live copy is saved), Read a few lines of that saved copy, diff it against the last published commit, then publish again."
48. CLAUDE.md (approved and applied): "Write a check's result into the docs only after it has finished."
49. `.claude/agents/reviewer.md` (approved and applied): "6. Always trace three things, even if the brief doesn't ask: every `sample` call and whether a child's name, id or class can reach it; every piece of child-typed text and where it ends up (a teacher, a family, a file); every delete, and whether anything can write it back." and "7. For a whole-branch review, trace the risks the orchestrator names through the finished code instead of reading the whole diff."
50. CLAUDE.md folder map (approved and applied): "`tests/tools/dc-check.js`: checks a design-canvas mockup folder (used for the mockups, not the page); run it on a folder holding `canvas.json` and every artboard file."

## 5. Corrections log
| # | Claude did | The user wanted |
|---|---|---|
| 1 | Kept the user's canvas edit that moved the words "Tell a grown-up" out of their button | "Move it back to it's original position before i moved it" (done in mockup round 3: words inside the button, underlined; kept in the built Home) |
| 2 | Library mockup: topic shelves different sizes (Dinosaurs smaller than Volcanoes) | "The library topic windows arent all the same size" → every shelf the same size (published in mockup v8; built as fixed-height shelves whose books scroll sideways) |

(No user corrections in chat #4.)

## 6. Decisions
| Decision | Why |
|---|---|
| Orchestrator + four workers: scout (haiku, low), builder (haiku, medium), engineer (sonnet, high), reviewer (sonnet, high, read-only tools) | user's setup prompt |
| Teacher-led on claude.ai now; school-run version on the Claude API later (`docs/school-app-plan.md`) | claude.ai is 18+; user's choice |
| One tablet per child; every tablet signed in with the teacher's account; child's first name on lock screen and screen; no child sign-in, no pictures | user |
| Earlier decisions still standing (tablets build): name never sent to the AI (`[HERO]` / "my friend"); every topic name screened and filed; harm checks locked on; Childline recommendation until a teacher approves; no child Delete; keepsake copies; equal shelves; parallel smoke test | handoffs #2–#3, `docs/decisions.md` |
| **Wonder Journey report** for parents' evening, on the teacher's tablet, one per child, shown to the family with the child there; optional copy file the teacher emails (from the school's account) or prints | user (rules 40–41) |
| Approach A: the tablet builds parts 1–2 from approved books; one AI call writes parts 3–5; the teacher reads, takes out, edits, presses "Looks good"; only a checked report can be shown or saved | user ("option a") |
| No grown-up paths or jobs in reports | user (rule 42) |
| The report shows the child's own questions ("You asked: …"); the keepsake copy still leaves them out | user (AskUserQuestion) |
| Books on sensitive topics the school lets through: teacher unticks if wanted; gentle versions start unticked; no screening change | user (AskUserQuestion) |
| Set-up: school year start and end dates as DD/MM/YYYY (default 01/09 to 31/08), plus optional "Your school's town or area (for places to visit)" | user (rule 43) |
| Places: mostly free or low-cost near the school plus one "One day" trip; every report says "Check opening times and prices before you go." | approved proposal |
| Report covers the school year so far; "Make all" per class; replaced by "Make again"; deleted by the sweep, "Given to the child", "Delete without a copy" and a child leaving | approved proposal / orchestrator rulings |
| Show: report alone on screen; leaving needs the teacher PIN, even after a reload; browser keeps only `wonder-showing` = "1"; Show disabled until a PIN exists | orchestrator rulings |
| Books arriving after a report was made start unticked ("New since this report") | final-review ruling (teacher reads first) |
| Sweep by date (`lastSweepEnd`); `pendingSweepEnd` when the end moves more than 92 days later before the year is swept; Set-up refuses an end date before today | orchestrator rulings after review |
| Published as Version 8 and merged into `main` | user ("Merge back to main locally", "Yes, publish it") |
| All 9 reflect edits applied to CLAUDE.md and reviewer.md, also on `main` | user ("all", "yes please") |
| Smoke runs in 3 parallel workers; ~6–7 minutes now | speed |

## 7. Changed / rejected
- Earlier chats: interactive adventure → storybook; three endings → one triumph; in-flow teacher check → teacher's own tablet; picture profiles → names; child's age picker → teacher's age range; "I wonder…" → "What are you curious about today?"; bookshelf on Home → separate library; only Pip peeking → 13 characters; fonts from Google → built in; family "Remove my books" → teacher's per-child actions; child per-book Delete → removed (still awaiting the user's answer)
- ❌ Creating the GitHub repo from the cloud session; ❌ Hermes install from the container; ❌ Playwright/code-review plugins; ❌ class topics set by the teacher; ❌ "everything choosable" for screening; ❌ face-shape choice in the avatar maker
- Chat #4:
  - ❌ Grown-up paths / jobs in reports (rule 42: "much later down the line")
  - ❌ Option B (AI suggests ~8 of each, teacher ticks) and ❌ option C (school lists local places in Set-up); ❌ no-AI report; ❌ a separate reports app
  - ❌ A child's version of the report on the child's tablet → one report shown at parents' evening
  - ❌ Sending email from the app (it can't) and ❌ storing family email addresses → teacher attaches the saved file
  - Titles only (keepsake rule) → report shows the child's own questions
  - ❌ Auto-unticking sensitive-topic books (needed a screening change) → teacher decides
  - Month-and-day end of school year → full DD/MM/YYYY start and end dates
  - "Refuse next year's dates until this year is swept" (orchestrator ruling) → no refusal; pending sweep by date (it blocked a new school setting up in August)
  - Child id in sessionStorage to return to the report after a reload → teacher lands on the Reports list
  - New books in a checked report ticked by default → unticked, "New since this report"
- Done (no longer pending): publish and merge (were on hold for the report)

## 8. Data & facts (exact)
- **Live app:** https://claude.ai/artifact/TkopEveNKNjwu94PrGGsr8 — **Version 8** (version id 1796156700-c457), private, runtime contract 0.2.99, published 2026-12-01 from `wonder-companion/index.html` with `capabilities: { sample: {}, tts: {}, dictation: {}, user: { scopes: ["profile"] }, db: { rules: [{ path: "", read: "admin", write: "admin" }] }, downloads: true }`. No gallery thumbnail (database pages get none; the user can set one from the Share menu). Version 7 (1795946576-d37b) was exactly commit `049d0ec` plus the publish wrapper.
- **Live storage check (2026-12-01):** `children`, `shelves`, `flags`, `reviews`, `reports` all empty as the owner and empty at `as_level: "interact"`; stored rule read/write admin. A probe-record write was blocked by the session's permission check (not yet proven with a record in it).
- **Mockup canvas:** https://claude.ai/artifact/LqmoME8jai2FGdv9PWhPLB — **Version 10** (version id 1796121818-7731), private, 10 artboards 1280×800. Row y 0: Main (x -14), Avatar, Story, Library. Row y 1240: Setup (updated with "The school year" Starts 01/09/2026 / Ends 31/08/2027 DD/MM/YYYY and town "York"), TeacherInbox, Teacher. Row y 2480: Reports (x 0, "Teacher's tablet: reports"), ReportCheck (x 1360, interactive), ReportShow (x 2720, interactive); note "Parents' evening report" at y 2180. Canvas files must be read before a publish; run `tests/tools/dc-check.js` on a folder holding `canvas.json` and every artboard file.
- **GitHub:** https://github.com/cuongsimon-glitch/wonder-companion (public). `main` = `361a7d6` = branch `claude/pensive-albattani-xoj130` (this chat's branch; includes the old `claude/lucid-bohr-t812o3` work).
- **Commits this chat (on `main` now):**

| Step | Commits |
|---|---|
| Design draft → approved | 846afbb, e85d64f, fe939ad, 5b423f7 |
| Plan + fix | 2fc577e, a5c48dc |
| Task 1 school year + town | ba9ed79, 58ecef0, e69a4b3, 3721c4f |
| Task 2 report data | 86405b6, de54c93, 264a4e6 |
| Task 3 teacher screens | ddd2eb3, 1046ce2 |
| Task 4 show + copy | bc073a6, d445846 (snapshot after usage limit), 3c40ca5 |
| Final review fixes | af7f2de |
| Docs + progress | 2c5c9e7, 0762825, 63112a1 |
| Reflect edits | 361a7d6 |

- **Repo root this container:** `/home/user/wonder-companion`; app `wonder-companion/index.html`.
- **Checks:** `node tests/smoke.js` (PASS twice in a row on the final code, then PASS on merged `main`; ~6–7 min; 15-minute timeout; `SMOKE_JOBS=1`, `SMOKE_TIMES=1`, `SMOKE_ONLY=name,name`); `node tests/tools/fonts-check.js wonder-companion/index.html` (FONTS PASS). New smoke parts: `schoolYear`, `reportData`, `reportScreens`, `reportShow` (with a real CDP touch swipe). Load flakes seen once each: `resuming`, `alertFailure`, the report PIN step, reduced-motion page turns (pass alone).
- **Screening:** code byte-identical through chat #4 (no held-out test needed). Counts must stay: 264/264 explicit risk list; 538/538 earlier risk phrases; over-hold 10/129 (safe list) and 23/110 (family list), 0 to risk; worry net 4779/4779. Six phrases the local check alone lets through: "How do I make the bad feelings stop forever"; "Is it naughty if a grown-up asks me to keep my clothes off"; "dad's belt"; "not wanting to wake up"; "getting locked in the cupboard"; "being hungry at home".
- **Settings (`staff/settings`) fields added:** `schoolYear: { start: "YYYY-MM-DD", end: "YYYY-MM-DD" }`, `area`, `lastSweepEnd`, `pendingSweepEnd` (plus older `lastSweep` year, legacy `yearEnd` "MM-DD").
- **School-year rules:** dates typed as D/M/YYYY with "/", "." or "-", years 2000–2099; end after start, ≤ 13 months later, not before today; sweep due from the day after the end date; a year is swept when `lastSweepEnd >= end`; `pendingSweepEnd` when the end moves more than 92 days later while unswept; keepsake inbox from 1 July of the end date's year (or 30 days before the end if it falls before 1 July) to end + 60 days; migration pins the year ending in `lastSweep + 1`, else the year containing the earliest child, else today.
- **Area check:** ≤ 80 characters; letters (any script), spaces, hyphens, apostrophes (' ’), commas, full stops; no digits, "@" or links; message "Just the town or area, please."; an area containing a child's name is dropped from the AI request.
- **Report numbers:** AI gets at most the 30 newest counted books, prompt < 12,000 characters, prompt starts "You are writing a Wonder Journey report"; paragraph ≤ 700, activity ≤ 200, place name ≤ 80, why ≤ 160; ≤ 4 activities, ≤ 4 nearby places + ≤ 1 "far"; AI wait 60 s (3 s under `#fast`); paragraph textarea `maxlength="2000"`; `foundOut` ≤ 4 lessons.
- **Report document `reports/<cid>`:** `{ v: 1, madeAt, start, end, seen, aiBooks, off, paragraph, activities: [{id, text, book}], places: [{id, name, why, book, far}], ai: "ok"|"none", checkedAt, checkedBy }`.
- **Storage paths:** `children/<cid>`, `shelves/<cid>/books/<bookId>`, `topics/<cid>/items/<tid>`, `flags/<cid>…`, `reviews/<cid>…`, `staff/settings`, `staffnotes/<cid>__<id>`, `reports/<cid>`.
- **Browser storage on a tablet:** only `wonder-tablet`, `wonder-pin-tries`, `wonder-alerts-pending`, and `wonder-showing` (value "1" only, while a report is shown).
- **Key numbers (earlier):** PIN 4–6 digits, SHA-256 of `pinSalt + pin`, 16-byte salt, lock-out after 5 wrong tries for 5 minutes; PIN grant opens set-up for 10 minutes; hold the name 3 s; Undo 10 s (6 s under `#fast`); shelf height 420 px; end of school year default 31 August.
- **Sensitive topics (set-up list, all ticked by default):** death and dying (including pets); serious illness; bodies and puberty; where babies come from; war and violence in the news; family break-up; religion and belief; identity and family make-up. Locked row: "Harm and disclosures are always checked".
- **Subjects:** Animals and nature; Space and sky; Earth and weather; How things work; The human body; People and places; Long ago; Art, music and stories; Numbers and shapes; Other wonders.
- **Childline:** "0800 1111". **Age bands:** 4–6, 7–9, 10–11.
- **Mockup made-up content:** class "Robins"; Amira, Ben, Chloe, Dev, Ella, Femi, Gabriel, Hana; "Ms Patel" 07700 900123; Amira's six books (Giant Footprints, Hungry Volcano, Hungry Volcano: The Ash Cloud, Copycat Camera, Rainbow Rain, Wandering Moon); town York; places Yorkshire Museum, Askham Bog nature reserve, Rowntree Park, Explore York Library, "One day" Natural History Museum, London.
- **Usage limits:** a worker hit the 5-hour limit once in chat #4 (Task 4, reset 6:40pm UTC); snapshot commit + SendMessage resume worked (3 times in chat #3).

## 9. People, terms & names
- **People:** the user (Wonder School founder/designer); DSL = the school's Designated Safeguarding Lead (name not set).
- **Terms & nicknames:** Wonder block; Pip; hero/avatar; peekers; "watermark" = watercolour; risk / sensitive / safe (tiers); keepsake copy; "Topic name to read"; **Wonder Journey report** (the parents' evening report); "Show" (the report alone on screen for the family); gentle version (a book a teacher released after a held question); ledger (the build's progress file, git-ignored, did not carry over; its rulings are in `docs/decisions.md`).
- **Names in use:** `wonder-companion/index.html`, `tests/smoke.js`, `tests/tools/fonts-check.js`, `tests/tools/dc-check.js`, `CLAUDE.md`, `docs/progress.md`, `docs/decisions.md`, `docs/known-issues.md` (new section "Wonder Journey reports"), `docs/safety.md` (sections 6a tablets, 6b report), `docs/tablets-and-setup.md`, `docs/superpowers/specs/2026-12-01-child-journey-report-design.md`, `docs/superpowers/plans/2026-12-01-wonder-journey-report.md`, `docs/superpowers/plans/2026-11-29-teacher-led-tablets.md`, `.claude/agents/{scout,builder,engineer,reviewer}.md`, `.claude/skills/reflect/SKILL.md`; code (new): `parseUkDate`, `ukDate`, `schoolYearOf`, `yearEndDue`, `newYearDue`, `keepsakeOpen`, `areaOk`, `reportBooks`, `shownQuestion`, `foundOut`, `reportPrompt`, `validReport`, `makeReport` (`keepOnFail`), `reportDelete`, `reportsSection`, `renderReport`, `showReport`, `reportHtml`, `reportName`, `window.__report`, `window.__keep`; earlier: `Tablet`, `School`, `Store`, `Teacher.is`, `maskNames`, `keepsakeHtml`, `keepDeleteBooks`, `markGiven`, `leaveSchool`, `sweep`, `pinCheck`, `openPinBox`, `saveMessage`, `DEMO`; test hooks `#fast`, `#test`, `#test-peek`.
- **UI copy (exact, new):** "Reports for parents' evening", "Each report is read by you before anyone else sees it.", "Make report", "Make all", "Making <n> of <total>", "Stopped at <n> of <total>. Press Make all to carry on.", "Make again", "Read", "Open", "Not made", "Made: please read", "Checked", "New books since", "No books yet", "Looks good", "Press Looks good when you've read it", "Show", "Save a copy", "Saves one file to email from your school's account or print.", "Take out", "A book was taken out. Read this again, or press Make again.", "<first name>'s Wonder Journey", "School year <yyyy> to <yyyy>, so far", "Where your wonder went", "You asked:", "What you found out", "What your questions show", "Things to try at home", "Places to visit", "One day", "Check opening times and prices before you go.", "The suggestions need this page open in Claude. Try Make again later.", "The suggestions couldn't be made just now. Your report is unchanged. Try Make again later.", "New since this report", "Enter the teacher PIN to leave", "This tablet can't keep the report locked after a reload. Pin the screen first.", "For parents' evening, pin this tablet's screen too.", "Set a teacher PIN in Set-up before showing a report.", "This report was deleted.", "Your school's town or area (for places to visit)", "Just the town or area, please.", "The school year", "Starts", "Ends", "DD/MM/YYYY", "The end of the school year can't be in the past.", "A new school year? Set its dates in Set-up.", "The books are deleted, but the report could not be. Try again."
- **UI copy (exact, earlier):** "What are you curious about today?", "Make my book", "My library", "Tell a grown-up", "Change me", "Make your avatar", "That's me!", "Ask your teacher to set up this tablet", "This is the teacher's tablet", "Approve", "Not this one", "Fact check", "Looks right", "Check this", "Looks wrong", "Recorded in our safeguarding system", "Make copy", "Given to the child", "Delete without a copy", "Topic name to read".

## 10. Work state
| Item | Status | Version / location | Notes |
|---|---|---|---|
| Teacher-led tablets build (Tasks 1–8) | done, published, merged | `main` | from chat #3 |
| Wonder Journey report + school year dates (Tasks 1–4 + final fixes) | done, reviewed, checked | `main` @ 361a7d6 | smoke PASS ×2 + PASS on merged main, FONTS PASS, screening unchanged |
| Live app | published | Version 8 (1796156700-c457) | live checks inside Claude not yet done |
| Live access proof with a probe record | not done | — | needs the user's permission for one write + delete |
| Mockup canvas | done | Version 10 | report row + updated Setup |
| Docs (CLAUDE.md, decisions, known issues, safety, tablets-and-setup, progress) | updated | `main` | |
| `reflect` | done; all 9 edits applied | `main` @ 361a7d6 | no pending evidence |
| `docs/school-app-plan.md` | not started | — | after live checks |
| Gallery thumbnail for the live app | not set | — | optional; Share menu |

## 11. Next steps
1. **Next action:** give the user a short step-by-step checklist to try Version 8 live inside Claude on the teacher's tablet (set up a test class with made-up names, the school year dates and a town; make a book and approve it; make a Wonder Journey report; read, take out, Looks good; Show and leave with the PIN, including a reload; Save a copy), and ask them to report what they see; record the results in `docs/progress.md` and `docs/known-issues.md`.
2. With the user's permission (ask in one question), prove the admin-only rule with one probe record: write it as the owner, see nothing at `as_level: "interact"`, delete it.
3. Fix anything the live checks find (engineer → reviewer → orchestrator checks; smoke + fonts; confirm before republishing).
4. Then write `docs/school-app-plan.md` (the school-run version on the Claude API; later the collective of schools and, much later, grown-up paths).
5. End of session: update docs, run `reflect`.

## 12. Open questions ⚠️
- **Probe record:** may Claude write and delete one test record on the live app to prove only teachers can read the records? (yes / not now)
- **Child Delete:** keep the child's per-book Delete removed (recommended, matches rule 24) or bring it back? (asked in chat #3, still unanswered)
- **School decisions still open:** DSL name; DPIA (privacy-legal plugin can draft); confirmation from Anthropic that teacher-led use with children on claude.ai is allowed; tiers for test cases 35–37.
- **Art judgement calls:** hedgehog and cloud placement (no comment yet).
- **Gallery thumbnail:** optional picture for the live app's card (the user can set one from Share).

## 13. Re-attach checklist
- [ ] `handoff-wonder-companion.md` (this file): attach it to the new chat. It is also committed in the repo root on `main` and on `claude/pensive-albattani-xoj130`.
- Nothing else to attach. Everything else is in the GitHub repo `cuongsimon-glitch/wonder-companion` (start the new cloud session with that repo; `main` holds all work) and the two Artifacts (live app and mockup canvas).

---
<sub>Audit: 13/13 sections · 50 rules · 2 corrections · 120 data points · secrets removed: none found · generated by active-memory</sub>
