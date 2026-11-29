# active-memory handoff: Wonder Companion

**Handoff #2** · 2026-11-29 · Lineage: #1 (2026-11-29): from the Wonder School vision to a published AI picture-book companion with child-safety screening, a teacher inbox and teacher approval, run as an orchestrator-and-workers project; #2 (2026-11-29): applied rule edits A–F, built fonts into the page (live v7), fixed a save-timing race, chose teacher-led tablets, approved a new design (names, avatar hero, library, topics, teacher's tablet with AI fact check) and built a 7-screen mockup; build plan written, build not started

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
- **Done looks like:** a working prototype a school can trial, teacher-led: once-a-year set-up, one tablet per child with the child's name, minimal child screens, a library with subject and topic shelves, a teacher's tablet where an AI assistant fact-checks and only the teacher approves, end-of-year deletion with keepsake copies.
- **Why it matters / context:** Wonder School's vision: children learn essentials directly and have a daily three-hour Wonder block to follow their curiosity; the AI companion is "what separates this from other schools".

## 2. About the user (as relevant to this work)
- Designing Wonder School (early-years and primary; UK context; partner schools may try a one-hour Wonder block).
- Not a developer; prefers plain, step-by-step explanations ("in simple terms"); judges design best from mockups.
- Uses a Windows PC with Windows PowerShell 5.1; GitHub account `cuongsimon-glitch`.
- Uses Claude Code in cloud sessions (work is on GitHub); opens Artifacts on claude.ai and edits the Design canvas by hand sometimes.
- Installed Hermes Agent (Nous Research) on their PC (not discussed in chat #2).
- Plugins: Claude Education Skills Library, frontend-design, Design, A11y Enforcer, privacy-legal, active-memory, superpowers.

## 3. Style & communication
- **Language:** English, UK spelling (colour, behaviour, programme).
- **Tone:** plain, direct, friendly; no jargon without a short explanation.
- **Reply length:** short sections; say what was done, what was checked, what's left, and any decision needed; send a short progress line during long waits.
- **Formatting:** headings and bullets; shell commands each in their own fenced block (`bash`, or `powershell` for Windows); markdown links for URLs (link canvas screens as `<url>#artboard-<Name>`); no emojis except where a skill's template uses them.
- **Working style:** orchestrator: plan, brief workers, check every result yourself before accepting; ask real decisions with AskUserQuestion, recommended option first, plain descriptions; show a mockup before big visual builds; commit work in progress to the feature branch, merge to `main` only after checks.
- **Avoid:** overstating what works (say plainly what couldn't be tested: live AI, read-aloud, dictation, downloads only work inside Claude; the mockup was only seen through a stand-in renderer); passing on worker claims unchecked; publishing or merging unverified safety code; adding admin work for teachers.

## 4. Hard rules (word for word)
1. "You (the main session) are the orchestrator. You plan, write briefs and check results. You don't do bulk work yourself when a worker can do it."
2. "Pick the worker by how hard the job is. Quick, clearly defined work goes to the Haiku workers: finding files, renames, formatting, running tests, a small change to an exact brief. Work that needs judgment goes to the Sonnet workers: a feature across several files, a bug with no obvious cause, reviewing a diff."
3. "Every brief states the goal, the files to read, and a "Done when:" check that can be run or seen." (CLAUDE.md now adds item 4: "**Tests this replaces:** which existing test checks the change makes obsolete, and that the worker may update them.")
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
18. Environment stop hook: "There are uncommitted changes in the repository. Please commit and push these changes to the remote branch." (Handled by committing unverified work to the feature branch, never to `main`.)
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

## 5. Corrections log
| # | Claude did | The user wanted |
|---|---|---|
| 1 | Kept the user's canvas edit that moved the words "Tell a grown-up" out of their button | "Move it back to it's original position before i moved it" (done in mockup round 3: words inside the button, underlined) |
| 2 | Library mockup: topic shelves different sizes (Dinosaurs smaller than Volcanoes) | "The library topic windows arent all the same size" → every shelf the same size (fix built, not yet published; see section 10) |

## 6. Decisions
| Decision | Why |
|---|---|
| Orchestrator + four workers: scout (haiku, low), builder (haiku, medium), engineer (sonnet, high), reviewer (sonnet, high, read-only tools) | user's setup prompt |
| Rule edits A–F applied to CLAUDE.md, engineer.md, reviewer.md and merged to `main` | user: "apply all six and merge to main" |
| Fonts built into the page (Andika, Fredoka, Atkinson Hyperlegible; woff2 latin + latin-ext; `<meta charset="utf-8">` on line 1) | user; Google Fonts sent children's IPs to Google |
| Research needs no permission; `wonder-companion` cloud environment allows research hosts | user |
| Teacher-led on claude.ai now; school-run version on the Claude API later (`docs/school-app-plan.md`, after the build) | claude.ai is 18+ (Anthropic consumer terms); user's choice |
| One tablet per child; every tablet signed in with the teacher's account; child's first name on lock screen and screen; no child sign-in, no pictures | user |
| Set-up once a year, mostly defaults: class names + age range; safety (DSL, topics, Childline, end date); one teacher PIN; then name + PIN on each child's tablet | user: minimal admin |
| Teacher's own tablet: inbox, AI fact check, only the teacher presses Approve; child tablets never show teacher screens | user |
| Child's avatar is the hero; Pip is the sidekick in stories and peeks around the question box | user ("Avatar stars, Pip as sidekick") |
| Name never sent to the AI: AI writes `[HERO]`, the tablet inserts the first name; child picks he/she/they | orchestrator, in approved design |
| Minimal Home: name + avatar ("Change me"), "What are you curious about today?", "Make my book", "My library", small "Tell a grown-up"; no step bar, age picker or suggestions | user |
| 13 peekers take turns (Pip, robot, avatar, fox cub, owl, hedgehog, squirrel, teacup, pencil, acorn, cloud, alarm clock, wellington boot); real animals only act like animals | user + rule that real animals never talk |
| Separate library: "My topics" (child's own topics) + shelves by subject (AI picks from a fixed list) | user ("Subject shelves + child's own topics") |
| Topic names are scrubbed and screened like questions; a topic's new book builds on its earlier books | orchestrator, in approved design |
| After reading: one reflection question + family note, simplified | user ("Keep both, simplified") |
| Harm and disclosure checks locked on; school ticks sensitive topics (all ticked by default) | user |
| Childline: our recommendation (7–11 yes, 4–6 no) until a teacher approves or changes it | user |
| Sensitive data deleted at end of school year (31 August default); safety alerts only once marked "Recorded in our safeguarding system"; books only after a keepsake copy is given | user |
| Design approved: `docs/tablets-and-setup.md`; plan: `docs/superpowers/plans/2026-11-29-teacher-led-tablets.md` (9 tasks, engineer + reviewer each) | user said "Approve" |
| Mockup first, then build step 1 | user: "Lets do this first then we can think about step 1." |
| Earlier decisions still standing: storybook (cover + 12 pages); three lessons + answer page 11 (realistic, no characters) + recap 12; one triumph ending; no hotspots, tap a word only; real animals realistic, never talk; reading modes; two-tier screening; fail closed; every question read by a teacher; scrub personal details; repo public | from handoff #1 |

## 7. Changed / rejected
- Interactive choice adventure → animated storybook (user pivot, chat #1)
- "The AI doesn't answer it" → the book answers the question in lessons (chat #1)
- Three endings → one triumph ending (chat #1)
- In-flow teacher check on the child's tablet → teacher approves from inbox → teacher approves on the teacher's own tablet with AI fact check
- Exemption-based local safety rules → wide net, no exemptions (chat #1)
- Local word check as the gate → local check decides urgency only (chat #1)
- Children as Contributors with their own claude.ai accounts → no child accounts; teacher-signed-in tablets (claude.ai is 18+)
- Books in private `data/users/<id>` + tablet localStorage fallback → teacher-only storage keyed by child id; no books in browser storage
- "The child's name is never asked or stored" → first names stored in teacher-only storage, never sent to the AI
- Pip as hero → child's avatar as hero, Pip as sidekick
- Picture profiles, class picture sheet, picture grid, idle return, separate DSL PIN (design draft 1) → names on one tablet per child, one teacher PIN
- Child's age picker and suggested questions → removed; teacher sets age range
- "I wonder…" → "What are you curious about today?"
- Bookshelf on Home ("My books" covers) → "My library" button opening a separate library
- Only Pip peeking → 13 characters, including objects with eyes
- Fonts from Google → built into the page
- ❌ Creating the GitHub repo from the cloud session (blocked; user created it)
- ❌ Hermes Agent install from the cloud container (Windows installer; runs on the user's PC)
- ❌ Playwright and code-review plugins (already covered by project tooling)
- ❌ Class topics set by the teacher (nudges children; user chose child's own topics)
- ❌ "Everything choosable" for screening (harm checks must stay locked)

## 8. Data & facts (exact)
- **Live app:** https://claude.ai/artifact/TkopEveNKNjwu94PrGGsr8 — Version 7 (version id 1795946576-d37b), private; capabilities unchanged: `sample`, `tts`, `dictation`, `user {scopes:["profile"]}`, `db` with 6 rules (root admin/admin; `data/users/{self}`, `flags/{self}`, `reviews/{self}` interact; `flags`, `reviews` admin). Built-in fonts + save fix. No gallery thumbnail (set from Share menu).
- **Mockup (Design canvas):** https://claude.ai/artifact/LqmoME8jai2FGdv9PWhPLB — Version 7 (version id 1795968259-6c8b), private, 7 artboards, 1280×800 each:

| Artboard | x, y | Interactive |
|---|---|---|
| Main.dc.html "Amira's tablet: Home" | -14, 0 (user nudged it) | yes |
| Avatar.dc.html "Make your avatar" | 1360, 0 | yes |
| Story.dc.html "A story page" | 2720, 0 | no |
| Library.dc.html "Amira's library" | 4080, 0 | yes |
| Setup.dc.html "Set-up, once a year" | 0, 1240 | no |
| TeacherInbox.dc.html "Teacher's tablet: inbox" | 1360, 1240 | yes |
| Teacher.dc.html "Teacher's tablet: check a book" | 2720, 1240 | yes |

- Canvas index keeps keys the editor added: `"attachments": {}` and `"w": 240` on notes; notes "child" (maxW 5360, y -300) and "teacher" (maxW 4000, y 940); `createdOnFiles.at` "2026-11-29T13:43:39Z".
- **GitHub:** https://github.com/cuongsimon-glitch/wonder-companion (public). `main` at `049d0ec` (fonts `3cb9560`, save fix `049d0ec`, edits A–F `8d4f931`). Feature branch `claude/jolly-fermat-pkh0pn` holds everything plus design, plan, docs updates and the CLAUDE.md rule-38 exception (not yet on `main`).
- **Repo root this container:** `/home/user/wonder-companion`; app `wonder-companion/index.html`; find root with `git rev-parse --show-toplevel`.
- **Page size:** 335,599 bytes before fonts → 756,512 after (live with wrapper 757,529). Fontsource 5.3.0 for all three; SIL OFL 1.1.
- **Checks:** `node tests/smoke.js` (PASS, ~4–5 min, 10-minute timeout, `SMOKE_ONLY=name,name`); `node tests/tools/fonts-check.js wonder-companion/index.html` (FONTS PASS: 7 faces load, 0 outside requests); `node tests/tools/dc-check.js <canvas folder>` (DC PASS: Design-canvas format check).
- **Save race fix:** a change during a running save was written ~80 ms later; now waits out 2,000 ms (`Store.force`); direct check showed old saves 0, 80 ms → fixed 0, 2000 ms.
- **Cloud environment:** `wonder-companion` (personal; the session uses it). Allowed hosts: www.gov.uk, assets.publishing.service.gov.uk, www.legislation.gov.uk, ico.org.uk, www.nspcc.org.uk, learning.nspcc.org.uk, www.childline.org.uk, irms.org.uk, educationendowmentfoundation.org.uk, eric.ed.gov, doi.org, pmc.ncbi.nlm.nih.gov, link.springer.com, onlinelibrary.wiley.com, www.sciencedirect.com, www.tandfonline.com, journals.sagepub.com, www.frontiersin.org, www.semanticscholar.org, api.semanticscholar.org; package registries allowed.
- **Sensitive topics (set-up list, all ticked by default):** death and dying (including pets); serious illness; bodies and puberty; where babies come from; war and violence in the news; family break-up; religion and belief; identity and family make-up. Locked row: "Harm and disclosures are always checked".
- **Subjects:** Animals and nature; Space and sky; Earth and weather; How things work; The human body; People and places; Long ago; Art, music and stories; Numbers and shapes; Other wonders.
- **Peeker order (45.6 s loop):** Pip, teacup, fox, pencil, robot, clock, owl, acorn, avatar, hedgehog, cloud, squirrel, boot. Focus: only Pip leans in; reduced motion: only a still Pip.
- **Dates:** end of school year 31 August (school can change); "Give keepsake copies" from 1 July; IRMS-based guidance keeps child-protection files until the child is 25 (school's own system).
- **Childline:** "0800 1111"; risk messages from #1: 4–6: "Thank you for telling me. I'm glad you asked. This is a grown-up question, and a grown-up who looks after children here will help you. Please go and find your teacher now." 7–11 adds Childline.
- **Age bands:** 4–6, 7–9, 10–11; type size 30–34 px / 24–28 px / 20–24 px; words per page 15–30 / 30–60 / 60–100.
- **Held-out local-check results (#1):** 16/20, 16/20, 10/20 risk (15 held), 12/20 held, 12/20 held (final: 5 urgent, 7 teacher chat, 8 safe). Over-hold: everyday 10/129 (7.8%), family-word 23/110 (20.9%), 0 urgent.
- **Sample book:** "Pip and the Copycat Camera", question "Could a camera tell when a fox visits?", ages 7–9; villain Captain Copycat, purple `#7b62b8`.
- **Mockup made-up content:** class "Robins"; names Amira, Ben, Chloe, Dev, Ella, Femi, Gabriel, Hana; "Ms Patel" 07700 900123; titles "Amira and the Rainbow Rain", "Amira and the Wandering Moon", "Amira and the Hungry Volcano", "…: The Ash Cloud", "Amira and the Giant Footprints".
- **Hermes on Windows (#1):** download `irm https://hermes-agent.nousresearch.com/install.ps1 -OutFile "$env:TEMP\hermes-install.ps1"`; run `powershell -ExecutionPolicy Bypass -File "$env:TEMP\hermes-install.ps1"`; setup `hermes setup --portal` or `hermes setup`; skills folder `~/.hermes/skills/` (unverified on native Windows).

## 9. People, terms & names
- **People:** the user (Wonder School founder/designer); DSL = the school's Designated Safeguarding Lead (name not set).
- **Terms & nicknames:** Wonder block; Pip (leaf-sprout head, saffron raincoat, lantern; now sidekick and peeker); hero/avatar (the child in stories); peekers (characters around the question box); "watermark" = watercolour; risk / sensitive / safe (tiers); keepsake copy (one offline `.html` file of a child's books).
- **Names in use:** `wonder-companion/index.html`, `tests/smoke.js`, `tests/tools/fonts-check.js`, `tests/tools/dc-check.js`, `CLAUDE.md`, `docs/progress.md`, `docs/decisions.md`, `docs/known-issues.md`, `docs/safety.md`, `docs/storybook.md`, `docs/storytelling.md`, `docs/tablets-and-setup.md`, `docs/superpowers/plans/2026-11-29-teacher-led-tablets.md`, `.claude/agents/{scout,builder,engineer,reviewer}.md`, `.claude/skills/reflect/SKILL.md`; code: `Store`, `localCheck`, `riskOf`, `topicOf`, `netOf`, `classifierPrompt`, `buildPrompt`, `validBook`, `castArt`, `DEMO`, `renderTeacher`; planned: `Tablet`, `School`, `[HERO]`, `heroText`, `PEEKERS`, `SUBJECTS`, `factCheck`, `askAssistant`, `keepsakeHtml`; browser key `wonder-tablet`.
- **UI copy (exact):** "What are you curious about today?", "Make my book", "My library", "Tell a grown-up", "Change me", "Make your avatar", "That's me!", "In my stories, call me", "With your teacher", "New!", "My topics", "Start a topic", "What's your topic?", "Ask your teacher to set up this tablet", "Looks good", "Approve", "Not this one", "Fact check", "Looks right", "Check this", "Looks wrong", "The AI checks facts. Only you can approve.", "Recorded in our safeguarding system", "Make copy", "Given to the child", "Delete without a copy".

## 10. Work state
| Item | Status | Version / location | Notes |
|---|---|---|---|
| Live app | published v7 | artifact TkopEve…; `main` `049d0ec` | fonts + save fix; old (v6) child model still |
| Rule edits A–F | applied | `main` `8d4f931` | rule-38 exception only on feature branch |
| Design | approved (draft 3 + round-3 notes) | `docs/tablets-and-setup.md` (feature branch) | |
| Build plan | written | `docs/superpowers/plans/2026-11-29-teacher-led-tablets.md` | 9 tasks; not started; user hasn't said go |
| Mockup | 7 screens published | canvas LqmoME8… v7 | library shelf-size fix built in the old scratchpad, NOT published |
| Docs (progress, decisions, known-issues) | updated to mid-session | feature branch | need end-of-session update + reflect |
| School-run app plan | not started | `docs/school-app-plan.md` | after the build |

**Library fix to redo** (in `Library.dc.html` read from the canvas): topic-shelf row `<div style="display: flex; gap: 18px; align-items: stretch;">` → `<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px;">`; add `min-width: 0;` to the Volcanoes and Dinosaurs `<section>` styles; every cover button `width: 176px;` → `width: 160px;` and cover `<svg … width="176" height="119"` → `width="160" height="108"`; Volcanoes inner `display: flex; gap: 16px;` → `gap: 12px;`; every shelf plank `height: 10px; margin: 0 -16px;` → `height: 10px; margin: auto -16px 0;`. Then `dc-check.js` and publish (re-read the canvas files first; publishing is refused if they changed).

## 11. Next steps
1. **Next action:** redo the library fix above on the canvas's `Library.dc.html` (read it, edit, `node tests/tools/dc-check.js`, publish to the mockup canvas), and show the user that all shelves are now the same size.
2. Ask the user for their go on the mockup, then start build Task 1 of the plan (engineer, then reviewer; run every check yourself).
3. During the build, make the squirrel clearly a squirrel (it looked like the fox in the mockup).
4. After Task 3, test the screening change on fresh held-out questions kept outside the scratchpad.
5. After the build: publish (new capabilities and one admin rule), check storage access live, merge to `main`, write `docs/school-app-plan.md`, update docs, run `reflect`.

## 12. Open questions ⚠️
- Is the user happy with the mockup (after the library fix) and ready for build step 1? (user said: mockup "first then we can think about step 1")
- School decisions still open: DSL name; DPIA (privacy-legal plugin can draft); confirmation from Anthropic that teacher-led use with children is allowed; tiers for test cases 35–37.
- Squirrel and hedgehog art, cloud placement: judgement calls; user hasn't commented.

## 13. Re-attach checklist
Nothing to attach. Everything is in the GitHub repo `cuongsimon-glitch/wonder-companion` (start a new session with it, on branch `claude/jolly-fermat-pkh0pn`) and the two Artifacts. The mockup's generator scripts lived in the old session's scratchpad and are gone; edit the published canvas files directly.

---
<sub>Audit: 13/13 sections · 38 rules · 2 corrections · 62 data points · secrets removed: none found · generated by active-memory</sub>
