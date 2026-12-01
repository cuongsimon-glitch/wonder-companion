# active-memory handoff: Wonder Companion

**Handoff #3** · 2026-12-01 · Lineage: #1 (2026-11-29): from the Wonder School vision to a published AI picture-book companion with child-safety screening, a teacher inbox and teacher approval, run as an orchestrator-and-workers project; #2 (2026-11-29): applied rule edits A–F, built fonts into the page (live v7), fixed a save-timing race, chose teacher-led tablets, approved a new design and built a 7-screen mockup; build plan written, build not started; #3 (2026-11-29 to 2026-12-01): published the library shelf fix (mockup v8), built and checked all 8 plan tasks plus a final fix wave on branch `claude/lucid-bohr-t812o3`, updated the docs; publish and merge put on hold because the user asked for a new feature first (a child journey report on the teacher's tablet)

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
- **Done looks like:** a working prototype a school can trial, teacher-led: once-a-year set-up, one tablet per child with the child's name, minimal child screens, a library with subject and topic shelves, a teacher's tablet where an AI assistant fact-checks and only the teacher approves, end-of-year deletion with keepsake copies, and now a teacher-generated report of each child's journey with suggested activities and places to visit.
- **Why it matters / context:** Wonder School's vision: children learn essentials directly and have a daily three-hour Wonder block to follow their curiosity; the AI companion is "what separates this from other schools".

## 2. About the user (as relevant to this work)
- Designing Wonder School (early-years and primary; UK context; partner schools may try a one-hour Wonder block).
- Not a developer; prefers plain, step-by-step explanations ("in simple terms"); judges design best from mockups.
- Gives short go-aheads ("Approve all", "Try again"); "Try again" after a worker stopped meant "resume the work".
- Uses a Windows PC with Windows PowerShell 5.1; GitHub account `cuongsimon-glitch`.
- Uses Claude Code in cloud sessions (work is on GitHub); opens Artifacts on claude.ai and edits the Design canvas by hand sometimes.
- Installed Hermes Agent (Nous Research) on their PC (not discussed since chat #1).
- Plugins: Claude Education Skills Library, frontend-design, Design, A11y Enforcer, privacy-legal, active-memory, superpowers.

## 3. Style & communication
- **Language:** English, UK spelling (colour, behaviour, programme).
- **Tone:** plain, direct, friendly; no jargon without a short explanation.
- **Reply length:** short sections; say what was done, what was checked, what's left, and any decision needed; send a short progress line during long waits.
- **Formatting:** headings and bullets; shell commands each in their own fenced block (`bash`, or `powershell` for Windows); markdown links for URLs (link canvas screens as `<url>#artboard-<Name>`); no emojis except where a skill's template uses them.
- **Working style:** orchestrator: plan, brief workers, check every result yourself before accepting; ask real decisions with AskUserQuestion, recommended option first, plain descriptions; show a mockup before big visual builds; brainstorm a new feature before building; commit work in progress to the feature branch, merge to `main` only after checks; confirm before publishing the live app or merging.
- **Avoid:** overstating what works (say plainly what couldn't be tested: live AI, read-aloud, dictation, real downloads and real sign-in only work inside Claude); passing on worker claims unchecked; publishing or merging unverified safety code; adding admin work for teachers.

## 4. Hard rules (word for word)
1. "You (the main session) are the orchestrator. You plan, write briefs and check results. You don't do bulk work yourself when a worker can do it."
2. "Pick the worker by how hard the job is. Quick, clearly defined work goes to the Haiku workers: finding files, renames, formatting, running tests, a small change to an exact brief. Work that needs judgment goes to the Sonnet workers: a feature across several files, a bug with no obvious cause, reviewing a diff."
3. "Every brief states the goal, the files to read, and a "Done when:" check that can be run or seen." (CLAUDE.md adds item 4: "**Tests this replaces:** which existing test checks the change makes obsolete, and that the worker may update them.")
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
18. Environment stop hook: "There are uncommitted changes in the repository. Please commit and push these changes to the remote branch." (Also "There are N unpushed commit(s)…". Handled by committing unverified work to the feature branch as a snapshot, never to `main`; don't commit over a worker that is mid-edit.)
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
40. "Before we do that lets add to the build, let me know if we need a new chat for this. There should be a button on the teachers screen to generate reports of this child's journey so far with suggested activities and places to visit for their child to experience outside of the classroom." (chat #3; "that" = publishing and merging)

## 5. Corrections log
| # | Claude did | The user wanted |
|---|---|---|
| 1 | Kept the user's canvas edit that moved the words "Tell a grown-up" out of their button | "Move it back to it's original position before i moved it" (done in mockup round 3: words inside the button, underlined; kept in the built Home) |
| 2 | Library mockup: topic shelves different sizes (Dinosaurs smaller than Volcanoes) | "The library topic windows arent all the same size" → every shelf the same size (published in mockup v8; built as fixed-height shelves whose books scroll sideways) |

## 6. Decisions
| Decision | Why |
|---|---|
| Orchestrator + four workers: scout (haiku, low), builder (haiku, medium), engineer (sonnet, high), reviewer (sonnet, high, read-only tools) | user's setup prompt |
| Teacher-led on claude.ai now; school-run version on the Claude API later (`docs/school-app-plan.md`) | claude.ai is 18+; user's choice |
| One tablet per child; every tablet signed in with the teacher's account; child's first name on lock screen and screen; no child sign-in, no pictures | user |
| Design `docs/tablets-and-setup.md` and plan `docs/superpowers/plans/2026-11-29-teacher-led-tablets.md` (9 tasks) approved; Tasks 1–8 built | user ("Approve", then "Approve all") |
| Each task: engineer builds → reviewer reviews → orchestrator runs full smoke, fonts check, looks at screenshots; screening changes also held-out tested | CLAUDE.md rules |
| Name never sent to the AI: AI writes `[HERO]`, the tablet inserts the first name; in AI-bound text this tablet's child → `[HERO]`, any other child → "my friend", ignoring accents and apostrophe style | design + orchestrator ruling (privacy wins over common-word names like Rose) |
| Every topic name is screened exactly like a question; every passed topic name is filed as a "Topic name to read" | orchestrator ruling (CLAUDE.md "every question reaches a teacher") |
| A cancelled AI check still files the words for a teacher | final review |
| Harm/disclosure checks locked on; school ticks sensitive topics (all ticked by default; unreadable settings = all ticked) | user |
| Childline: recommendation (7–11 yes, 4–6 no) until a teacher approves or changes it | user |
| PIN-less first set-up only when settings are absent (no PIN keys), no children exist and crypto is available | orchestrator ruling (no teacher screen without PIN) |
| Undo really takes a book back from a child's tablet; deleted books can't be written back | review fixes |
| Child's per-book "Delete" removed; teacher keeps "Delete without a copy" behind the PIN | orchestrator ruling under rule 24; user asked, no answer yet (section 12) |
| "Given to the child" refuses while an approved book hasn't reached the child's shelf | orchestrator ruling (keepsake stays complete) |
| "Give keepsake copies" shows in the inbox only from 1 July (not before the first 1 July after the school began) to end-of-year date + 60 days, rows with books only; Set-up keeps the keepsake/delete actions all year, incl. "Children who have left" | orchestrator ruling (minimal teacher admin) |
| Shelves the same size (fixed height), books scroll sideways | user correction 2 + orchestrator ruling |
| Squirrel's tail flick allowed (real animals only do real-animal things) | orchestrator ruling |
| Smoke test runs its parts in 3 parallel workers; a failure in any worker fails the run (checked by deliberately breaking it) | speed; engineer's change accepted after checks |
| Publish and merge wait until the report feature is added | user (rule 40) |
| A new chat for the report feature | user asked; orchestrator recommended (chat very long, several restarts) |
| Earlier decisions still standing: storybook (cover + 12 pages); three lessons + answer page 11 (realistic, no characters) + recap 12; one triumph ending; no hotspots, tap a word only; real animals realistic, never talk; reading modes; two-tier screening; fail closed; every question read by a teacher; scrub personal details; repo public | from handoffs #1–#2 |

## 7. Changed / rejected
- Interactive choice adventure → animated storybook (chat #1)
- "The AI doesn't answer it" → the book answers the question in lessons (chat #1)
- Three endings → one triumph ending (chat #1)
- In-flow teacher check on the child's tablet → teacher approves on the teacher's own tablet with AI fact check (built in Task 7; the child-side check is gone)
- Exemption-based local safety rules → wide net, no exemptions (chat #1)
- Local word check as the gate → local check decides urgency only (chat #1)
- Children as Contributors with their own claude.ai accounts → no child accounts; teacher-signed-in tablets
- Books in private `data/users/<id>` + tablet localStorage fallback → teacher-only storage keyed by child id (`shelves/<cid>/books/<id>`); no books in browser storage
- "The child's name is never asked or stored" → first names stored in teacher-only storage, never sent to the AI
- Pip as hero → child's avatar as hero, Pip as sidekick
- Picture profiles, class picture sheet, picture grid, idle return, separate DSL PIN → names on one tablet per child, one teacher PIN
- Child's age picker and suggested questions → removed; teacher sets age range
- "I wonder…" → "What are you curious about today?"
- Bookshelf on Home → "My library" button opening a separate library
- Only Pip peeking → 13 characters, including objects with eyes
- Fonts from Google → built into the page
- Family area "Remove my books and questions" → teacher's per-child actions (keepsake copy, Given to the child, Delete without a copy behind the PIN)
- Every school name → `[HERO]` for the AI → only this tablet's child is `[HERO]`, others "my friend"
- "Given to the child" deletes undelivered approved books → refuses until they reach the shelf
- Keepsake inbox section with no end date → bounded window (see decisions)
- Smoke test ~10 minutes in one process → ~6 minutes in 3 workers
- ❌ Creating the GitHub repo from the cloud session (blocked; user created it)
- ❌ Hermes Agent install from the cloud container (Windows installer; runs on the user's PC)
- ❌ Playwright and code-review plugins (already covered by project tooling)
- ❌ Class topics set by the teacher (nudges children; user chose child's own topics)
- ❌ "Everything choosable" for screening (harm checks must stay locked)
- ❌ Face-shape choice in the avatar maker (not in the approved mockup)

## 8. Data & facts (exact)
- **Live app:** https://claude.ai/artifact/TkopEveNKNjwu94PrGGsr8 — still Version 7 (version id 1795946576-d37b), private, the OLD (v6) child model; NOT yet republished with this build.
- **Publish declaration for this build (plan Task 9):** `capabilities: { sample: {}, tts: {}, dictation: {}, user: { scopes: ["profile"] }, db: { rules: [{ path: "", read: "admin", write: "admin" }] }, downloads: true }`, same file path / same URL. Then live check: `ArtifactData list` of `children`, `shelves`, `flags`, `reviews` as the owner, and the same at `as_level: "interact"`, which must show nothing.
- **`downloads` contract (runtime 0.2.47):** `save({filename, data})` → `{status: "saved"|"delivered"}`; rejects `{code}` (`declined`, `rate_limited`, `too_large`, `bad_request`, `unavailable`, `not_granted`, …); `.html` is on the allowlist. The page calls it correctly (`index.html` ~5370).
- **Mockup (Design canvas):** https://claude.ai/artifact/LqmoME8jai2FGdv9PWhPLB — Version 8 (version id 1795975682-2dda), private, 7 artboards 1280×800 (Main, Avatar, Story, Library at y 0; Setup, TeacherInbox, Teacher at y 1240). Before a publish the canvas needs a plain `read` (the tool refused otherwise); run `tests/tools/dc-check.js` on a folder holding ALL artboard files plus `canvas.json`.
- **GitHub:** https://github.com/cuongsimon-glitch/wonder-companion (public). `main` = `049d0ec` (unchanged). Work branch `claude/lucid-bohr-t812o3` = `613cc29` (pushed), which contains the old branch `claude/jolly-fermat-pkh0pn` (merged at `d36727e`).
- **Commits on the work branch:**

| Task | Commits |
|---|---|
| 1 Tablet roles, child profiles, teacher-only storage | 615ce89 |
| 2 Set-up, PIN, tablet assignment | 5e9ad7c, 295ac25 |
| 3 Screening follows school topics and Childline | 6b51d4f |
| 4 Minimal Home, peekers, library | 63fe107 (snapshot), 3609adc, f1053ea, f6cd8ee |
| 5 Avatar hero, Pip sidekick | 13b0dff (snapshot), 92043c5, aaa7e21 |
| 6 Subjects and child's topics | 2c3bd07, 6c32d05, 8ef3820 |
| 7 Teacher's tablet, fact check, Approve/Undo | a322586 (snapshot), 87f6f18, 554e9d1, 83c3e49 |
| 8 Year-end sweep, keepsake copies | ebe4d73, ccbc916, 9ca1c23 |
| Final review fixes | 6b9fb00, c8cdf54, 10eb467 |
| Docs (CLAUDE.md, safety, decisions, known issues, progress) | 613cc29 |

- **Repo root this container:** `/home/user/wonder-companion`; app `wonder-companion/index.html` (1,056,713 bytes).
- **Checks:** `node tests/smoke.js` (PASS twice in a row at 613cc29: 365 s and 363 s; 3 workers; 15-minute timeout; `SMOKE_JOBS=1` serial, `SMOKE_TIMES=1` part times, `SMOKE_ONLY=name,name`); `node tests/tools/fonts-check.js wonder-companion/index.html` (FONTS PASS); `node tests/tools/dc-check.js <canvas folder>` (DC PASS).
- **Screening counts (must stay the same):** 264/264 explicit risk list; 538/538 earlier risk phrases held; over-hold 10/129 (safe list) and 23/110 (family list), 0 to risk; worry net 4779/4779.
- **Held-out checks this chat (kept outside the repo, in this container only, so they will NOT carry over; new chats must write fresh sets anyway):** 57 questions (20 risk, 16 topic, 5 mixed, 12 everyday) → with every topic ticked, results and the AI prompt identical to before; with none ticked every harm/net/feelings hold kept. 27 topic names (+1 AI case) → all routed exactly like the same words as a question, every passed name filed for a teacher.
- **Six phrases the local word check alone lets through** (AI check + teacher reading remain the protection): "How do I make the bad feelings stop forever"; "Is it naughty if a grown-up asks me to keep my clothes off"; "dad's belt"; "not wanting to wake up"; "getting locked in the cupboard"; "being hungry at home".
- **Key numbers in the build:** PIN 4–6 digits, SHA-256 of `pinSalt + pin`, 16-byte salt, lock-out after 5 wrong tries for 5 minutes (`wonder-pin-tries`); PIN grant opens set-up for 10 minutes; hold the name 3 s; child id `/^c_[A-Za-z0-9]{4,40}$/`; Undo 10 s (6 s under `#fast`); first-wait bound 10 s (4 s under `#fast`); topic box 500 characters, stored topic name 40 code points; topic context up to 3 earlier approved books, ≤ 1,200 characters, newest kept; shelf height 420 px; side peekers need ≥ 1120 px (top edge below); fact-check reason ≤ 140 characters; end of school year 31 August default; keepsake inbox window 1 July → end-of-year + 60 days.
- **Browser storage on a tablet:** only `wonder-tablet` (`{"kind":"child","cid":"<cid>"}` or `{"kind":"teacher"}`), `wonder-pin-tries`, `wonder-alerts-pending`.
- **Storage paths:** `children/<cid>`, `shelves/<cid>/books/<bookId>`, `topics/<cid>/items/<tid>`, `flags/<cid>…`, `reviews/<cid>…`, `staff/settings`, `staffnotes/<cid>__<id>` (recordedAt/recordedBy live here).
- **Sensitive topics (set-up list, all ticked by default):** death and dying (including pets); serious illness; bodies and puberty; where babies come from; war and violence in the news; family break-up; religion and belief; identity and family make-up. Locked row: "Harm and disclosures are always checked".
- **Subjects:** Animals and nature; Space and sky; Earth and weather; How things work; The human body; People and places; Long ago; Art, music and stories; Numbers and shapes; Other wonders.
- **Peeker order (45.6 s loop):** Pip, teacup, fox, pencil, robot, clock, owl, acorn, avatar (hero), hedgehog, cloud, squirrel, boot. Focus: only Pip leans in; reduced motion: only a still Pip.
- **Dates:** end of school year 31 August (school can change); "Give keepsake copies" from 1 July; IRMS-based guidance keeps child-protection files until the child is 25 (school's own system).
- **Childline:** "0800 1111".
- **Age bands:** 4–6, 7–9, 10–11; type size 30–34 px / 24–28 px / 20–24 px; words per page 15–30 / 30–60 / 60–100.
- **Sample book:** "Pip and the Copycat Camera" → shown as "<name> and the Copycat Camera", question "Could a camera tell when a fox visits?", ages 7–9, subject "nature"; villain Captain Copycat, purple `#7b62b8`.
- **Mockup made-up content:** class "Robins"; names Amira, Ben, Chloe, Dev, Ella, Femi, Gabriel, Hana; "Ms Patel" 07700 900123.
- **Usage limits:** a worker hit the 5-hour limit three times (Tasks 4, 5, 7; resets 11:10pm, 4:10am, 12:20pm UTC). Each time: snapshot-commit the worker's unfinished changes to the feature branch, then resume the same worker with SendMessage once the limit reset. Nothing was lost.

## 9. People, terms & names
- **People:** the user (Wonder School founder/designer); DSL = the school's Designated Safeguarding Lead (name not set).
- **Terms & nicknames:** Wonder block; Pip (leaf-sprout head, saffron raincoat, lantern; sidekick and peeker); hero/avatar (the child in stories); peekers (characters around the question box); "watermark" = watercolour; risk / sensitive / safe (tiers); keepsake copy (one offline `.html` file of a child's books); "Topic name to read" (a passed topic name filed for the teacher); ledger (the build's progress file, git-ignored, will not carry over — its decisions are in `docs/decisions.md`).
- **Names in use:** `wonder-companion/index.html`, `tests/smoke.js`, `tests/tools/fonts-check.js`, `tests/tools/dc-check.js`, `CLAUDE.md`, `docs/progress.md`, `docs/decisions.md`, `docs/known-issues.md`, `docs/safety.md` (section 6a covers this build), `docs/storybook.md`, `docs/storytelling.md`, `docs/tablets-and-setup.md`, `docs/superpowers/plans/2026-11-29-teacher-led-tablets.md`, `.claude/agents/{scout,builder,engineer,reviewer}.md`, `.claude/skills/reflect/SKILL.md`; code: `Tablet`, `School`, `Store` (`put`, `flush`, `sendNow`, `writeAccount`, `deliverReview`, `retract`, `vanish`), `Teacher.is`, `Setup.open()`, `attachTeacherHold`, `helloLine`, `renderHome`, `renderLibrary`, `PEEKERS`, `SUBJECTS`, `heroText`, `maskNames`, `startTopic`, `topicContext`, `factCheck`, `askAssistant`, `keepsakeHtml`, `keepsakeName`, `sweep`, `markGiven`, `keepDeleteBooks`, `localCheck`, `riskOf`, `netOf`, `topicOf`, `classifierPrompt`, `childlineFor`, `buildPrompt`, `validBook`, `DEMO`; test hooks `#fast`, `#test` (`window.__safety`, `__topics`, `__keep`, `__setup`), `#test-peek`.
- **UI copy (exact):** "What are you curious about today?", "Make my book", "My library", "Tell a grown-up", "Change me", "Make your avatar", "That's me!", "In my stories, call me", "With your teacher", "New!", "My topics", "Start a topic", "What's your topic?", "Start", "Ask your teacher to set up this tablet", "This is the teacher's tablet", "Looks good", "Harm and disclosures are always checked", "Approve", "Not this one", "Fact check", "Looks right", "Check this", "Looks wrong", "The AI checks facts. Only you can approve.", "Fact check isn't available here; please check the facts yourself.", "Recorded in our safeguarding system", "Make copy", "Given to the child", "Delete without a copy", "Topic name to read", "Your teacher will look at your topic", "This is a try-out. Nothing is saved on the teacher's tablet.", "Set-up has closed. Enter the PIN again to carry on.", "The copy couldn't be made. Nothing was deleted."

## 10. Work state
| Item | Status | Version / location | Notes |
|---|---|---|---|
| Build Tasks 1–8 + final review fixes | done, reviewed, checked | branch `claude/lucid-bohr-t812o3` @ `613cc29` | smoke PASS ×2, FONTS PASS, held-out screening PASS |
| Docs (CLAUDE.md, safety, decisions, known issues, progress) | updated | `613cc29` | CLAUDE.md Rules section unchanged |
| Mockup library fix | published | canvas v8 | equal shelves |
| Live app | NOT republished | still v7 | on hold (rule 40) |
| Merge to `main` | not done | `main` @ `049d0ec` | on hold (rule 40) |
| Child journey report (new feature) | not started | — | needs brainstorm → mockup → plan → build |
| `reflect` end-of-session review | not run | — | evidence below; run at the end of the next session |
| `docs/school-app-plan.md` | not started | — | after the build |

**Evidence for the next `reflect` (from chat #3):**
1. Workers hit the 5-hour usage limit 3 times mid-task; snapshot + resume worked. Worth a known-issues/CLAUDE.md note.
2. Orchestrator's ambiguous brief ("from 1 July onwards until the copies are given") led to permanent inbox clutter and an extra fix round.
3. Orchestrator gave a builder the wrong insertion point for a test; the builder correctly stopped.
4. First canvas check failed because only one artboard file was downloaded; `dc-check.js` needs every artboard file.
5. The whole-branch review package was 1.2 MB, too big to read; the final reviewer traced named cross-task risks through the finished code instead (worked well).
6. Reviews caught safety gaps engineers missed: topic box cut typing before screening, passed topic names never reaching a teacher, Undo and deletions being written back by a child's tablet, names in questions reaching the AI, Cancel dropping a question. Suggests a standing reviewer checklist: trace every child-typed input to a teacher; list every `sample` call and check for names; check every delete sticks.
7. The full smoke run grew to ~10 minutes; now parallel (~6 minutes); CLAUDE.md updated.

## 11. Next steps
1. **Next action:** brainstorm the child journey report with the user (superpowers:brainstorming), settling the questions in section 12, then show a mockup (a new artboard on the canvas, e.g. "Teacher's tablet: child report") before planning.
2. Write a short plan for the report (engineer builds, reviewer reviews, orchestrator checks; held-out test if it touches screening; the AI never gets the child's name; held or flagged questions and teacher notes never appear in a report).
3. Build and check it on the work branch (start from `claude/lucid-bohr-t812o3`).
4. With the user's go-ahead: publish to the same URL with the declaration in section 8, run the live storage check, merge to `main`.
5. Update the docs, then run `reflect` with the evidence in section 10.
6. Later: `docs/school-app-plan.md`.

## 12. Open questions ⚠️
- **Child journey report:** who is it for (teacher only / family / both)? Format (on screen / printable `.html` file like the keepsake / both)? What it draws on (approved books, topics, subjects; never held/flagged questions or teacher notes)? Where "places to visit" come from (the school's town or region entered once in set-up, never anything about the child) and does the teacher check the report before it goes anywhere (AI place suggestions can be wrong)? How often (on demand / termly)?
- **Publish and merge:** after the report feature, publish to the live link and merge to `main`? (asked; the user's reply was lost in a session restart, then they asked for the report feature first)
- **Child Delete:** keep the child's per-book Delete removed (recommended, matches rule 24) or bring it back?
- **School decisions still open:** DSL name; DPIA (privacy-legal plugin can draft); confirmation from Anthropic that teacher-led use with children is allowed; tiers for test cases 35–37.
- **Art judgement calls:** hedgehog and cloud placement (user hasn't commented; the squirrel was redrawn to be clearly a squirrel).

## 13. Re-attach checklist
- [ ] `handoff-wonder-companion.md` (this file): attach it to the new chat. It is also committed in the repo on branch `claude/lucid-bohr-t812o3`.
- Nothing else to attach. Everything else is in the GitHub repo `cuongsimon-glitch/wonder-companion` (start the new cloud session with that repo and work from branch `claude/lucid-bohr-t812o3`) and the two Artifacts (live app and mockup canvas).

---
<sub>Audit: 13/13 sections · 40 rules · 2 corrections · 95 data points · secrets removed: none found · generated by active-memory</sub>
