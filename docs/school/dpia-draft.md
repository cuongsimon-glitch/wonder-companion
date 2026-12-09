# Data Protection Impact Assessment (DPIA): Wonder Companion

**DRAFT — NOT LEGAL ADVICE — for the school's DPO, DSL and head teacher to review and complete.**

School: `[School name]`  
Assessment owner: `[Head teacher]`  
DPO: `[DPO name and contact]`  
DSL: `[DSL name and contact]`  
Draft date: 9 December 2026  
Version of the app described: Version 10.2 (prototype)

Anything marked `[review]` is a judgement call that the school must make. Nothing in this draft has been agreed by the school.

---

## Reviewer note

**Sources.** The web pages below were read on 9 December 2026. Every quote carries a tag in the form `[source, date]`. The app facts come from the project's own design notes and from the app's code (see "Evidence" at the end).

**What was not verified.**
- The ICO's edtech FAQ page was unavailable, so it is not used here.
- Anthropic's retention periods for training data were not verified.
- Anthropic's pages do not say whether the contents of an artifact's database, or an artifact's calls to the AI, count as "Inputs" (consumer terms) or "Customer Content" (business terms). We do not know.
- None of Anthropic's pages mention artifacts, artifact databases, or apps built in claude.ai being used by pupils.
- The app has not been tested live with the real AI, with real tablets and children, or with the Claude iPhone app's voices.
- The DUAA 2025 and the ICO's high-risk list are under review. Check the current text.

**The three things to do first.**
1. Do not let any pupil use the app yet. Today it runs on a personal claude.ai account, which Anthropic's terms do not allow for under-18s (section 5).
2. Ask Anthropic the questions in `question-for-anthropic.md` and keep the written answer.
3. Decide the child-screen wording about the AI and the teacher (section 6, risk 5). This needs the founder's decision.

---

## 1. Is a DPIA needed?

Yes. We recommend the school treats this as needed.

- The ICO "requires you to complete a DPIA" for listed kinds of processing. These include "Innovative technology" ("the novel application of existing technologies (including AI)") when combined with another criterion. They also include "Targeting of children/other vulnerable individuals" (including "offering online services directly to children") and "Risk of physical harm" where a breach could jeopardise safety. `[ICO, Examples of processing likely to result in high risk, read 2026-12-09]` The ICO page says its guidance is under review after the Data (Use and Access) Act. `[review]` whether each item applies. We think at least the first two do.
- The DfE says: "You must complete a DPIA when the processing of personal data is likely to result in a high risk". It should be done "as early as possible and ideally before any decisions are made". `[DfE, Data protection in schools: procuring edtech, updated 2026-11-25]`
- This app uses AI, children aged 4 to 11, free-text questions, and safeguarding alerts. A child's question can reveal health, religion, family life or sexual matters, which is special category data.

Conclusion: a DPIA is needed before any pupil uses the app. `[review]` DPO to confirm.

---

## 2. Describe the processing

### 2.1 Nature: what happens to the data

1. **Set-up (teacher, once a year).** The teacher enters first names, class, age band, the school's town or area, the DSL's name and contact, the sensitive-topic choices, the Childline choice, the school year's dates and a teacher PIN.
2. **A child asks a question** (typed, or spoken through voice typing). The app removes personal details (`scrub`), then runs a local word check and an AI check in two tiers (risk of harm; sensitive topic). It then asks the AI to write a picture book. The child's first name is replaced before anything goes to the AI.
3. **Every question reaches a teacher** as a safety alert, a book to check, or a question to read.
4. **The teacher checks and approves each book.** An AI assistant checks its facts. Only the teacher presses Approve (with Undo). Only then does the child see the book.
5. **Reading.** The page puts the child's first name into the book when it shows it. Read-aloud uses Claude's voice where offered, or the tablet's own on-device voice.
6. **Parents' evening reports.** The teacher can make a report for each child. The AI gets masked text only.
7. **Keepsake copies and deletion.** At the end of the school year a sweep deletes handled items. A child's books are deleted only after a keepsake copy (one `.html` file per child) has been given. A teacher can also use "Delete without a copy".
8. **Downloads.** Keepsake copies and saved reports go to the teacher's own device.

### 2.2 Scope: the data

| Item | Where kept | Who sees it | Sent to the AI? | Kept how long |
|---|---|---|---|---|
| Child profile: first name, class, age band (4–6, 7–9, 10–11), avatar choices, pronoun, status | App database (`children/…`), held by Anthropic | Teachers on the teacher's account. Every tablet is signed in with that account | No. The name is never sent. Age band and pronoun are sent so the book fits | **Not deleted.** Gap: never deleted, even after a child leaves |
| Approved books (hero stored as `[HERO]`), lessons, "I wonder" questions, subject and topic, reading progress | App database (`shelves/…`) | The child on their tablet; teachers | Book text goes to the AI for the teacher's fact check, with the child's name masked | Until a keepsake copy is marked "Given to the child", or "Delete without a copy" |
| Books waiting for the teacher, and questions to read (the child's question, up to 500 characters, after scrubbing) | App database (`reviews/…`) | Teachers | The question goes to the AI (masked) for the safety check and for writing the book | Deleted at the year-end sweep once handled |
| Safety alerts: tier, category, reason, the scrubbed question | App database (`flags/…`) | Teachers. The app does not notify the DSL itself: urgent alerts show the DSL's name and contact in the teacher's inbox, and the teacher tells the DSL | The question goes to the AI check (masked) | Until handled **and** marked "Recorded in our safeguarding system"; then the sweep deletes it. Open or unrecorded alerts stay |
| Topic names the child made | App database (`topics/…`) | Teachers | Yes, masked, for the safety check | With the books |
| Teacher notes on alerts: who handled it, when | App database (`staffnotes/…`) | Teachers | No | Deleted with the alert at the sweep |
| Parents' evening report text | App database (`reports/…`) | Teachers; the family when shown or saved | Masked book data: at most 30 books, plus the school's town or area | Every report is deleted at the year-end sweep |
| School settings: DSL name and contact, PIN (stored as a salted hash), town or area, topic choices, Childline choice, year dates | App database (`staff/settings`) | Teachers | Town or area goes to the AI for reports | While the school uses the app |
| On the tablet's browser: which child or teacher the tablet is for; PIN tries; an unsent alert's tier, category, time and child id (never the words); a "report on screen" flag | The tablet | Whoever holds the tablet | No | Until cleared |
| Voice: words on screen sent to Anthropic's voice service where Claude's voice is offered; speech sent to Anthropic for voice typing | Not stored by the page | Anthropic's service | Not the model, but to Anthropic's voice and speech services | The page stores no recording. Anthropic's retention is `[review]` unknown |
| Keepsake copies and saved reports (`.html`; the file name includes the child's first name) | The teacher's device | The teacher, then the family | No | The school's own rules for the teacher's device `[review]` |

**What is not collected:** photos, surnames, addresses, a child account, analytics, adverts, or any tracking. Fonts are built in and the page makes no other outside requests.

**What the app removes before text goes to the AI.** `scrub` takes out emails, links, handles, dates of birth, postcodes, phone numbers, street addresses, "I live at…", school names, introduced or titled names and relatives' names. `maskNames` turns this child's name into `[HERO]` and every other child's name into "my friend". The AI never receives a child's name, id or class. This is a strength, but it is not perfect (see risks).

### 2.3 Context

- Children aged 4 to 11, in a primary school's daily "Wonder" block, where they follow their own questions.
- Teacher-led. There is one tablet per child plus the teacher's own. The teacher chooses a PIN, which keeps set-up away from children.
- Trial size: `[number of children and classes — review]`.
- Children have no accounts and do not sign in.
- The AI model is Claude, reached through the page's `sample` capability.
- Concerns: children are vulnerable data subjects; they cannot easily judge what they type; a signed-in tablet is held by children (see risk 1).

### 2.4 Purposes

1. Let children follow their own questions through short, accurate picture books.
2. Give a teacher sight of every question a child asks.
3. Safeguard children: spot disclosures and worrying questions and put them in front of a teacher at once, who involves the DSL under the school's procedure.
4. Give families a Wonder Journey report and a keepsake copy.

---

## 3. Consultation (to do)

| Who | What to ask | Owner | Done |
|---|---|---|---|
| DPO | Advice on this DPIA, the lawful basis, the contract route and retention | `[owner]` | `[ ]` |
| DSL | How alerts are received, recorded and copied to the school's own child-protection records; the gaps in the local check | `[owner]` | `[ ]` |
| Teaching staff | Is the workload fair? Do they understand the inbox and approving every book? | `[owner]` | `[ ]` |
| Head teacher and governors | Risk appetite; sign-off | `[owner]` | `[ ]` |
| Parents and carers | Privacy notice (`privacy-notice-families.md`); questions and objections | `[owner]` | `[ ]` |
| Children, in an age-appropriate way | Do they understand what the helper is and who reads their questions? | `[owner]` | `[ ]` |
| Anthropic | Written answers (`question-for-anthropic.md`) | `[owner]` | `[ ]` |

---

## 4. Necessity and proportionality

### 4.1 Lawful basis `[review]`

- **State-funded school:** Article 6(1)(e) UK GDPR, public task. `[review]`
- **Independent school:** legitimate interests, which may include the new "recognised legitimate interests" basis for safeguarding added by the Data (Use and Access) Act 2025. `[Data (Use and Access) Act 2025, Royal Assent 2025-06-19; ICO says its data-protection provisions are in force from 2026-06-19]` `[review]` how this applies to a school.
- Which one applies to `[School name]`? `[review]`

### 4.2 Special category data `[review]`

Questions can reveal health, religion, family life or sexual matters. For the safeguarding alerts, the likely condition is Article 9(2)(g) (substantial public interest) with DPA 2018 Schedule 1, Part 2, paragraph 18 (safeguarding of children). The DfE product safety standards cite that paragraph for safeguarding processing. `[DfE, Generative AI: product safety standards, updated 2026-01-19]` An appropriate policy document is likely to be needed. `[review]`

### 4.3 Data minimisation: what the app already does well

- First names only. No photos, no surname, no address, no child account.
- The child's name never reaches the AI. Other children's names are masked too.
- Personal details are scrubbed from every question and topic name before the AI sees it.
- A teacher reads every question, and approves every book before a child sees it.
- On the Claude iPhone and iPad apps and in Safari, read-aloud uses the tablet's own on-device voice, so no words leave the tablet.
- No analytics, no adverts, no tracking, no outside requests. Fonts are built in.
- Year-end deletion, and a keepsake copy before books are deleted.

These are real strengths. They are design intentions that were tested with stand-ins only. They have not been tested with the live AI or with children.

### 4.4 Agreement with families `[review]`

The DfE says pupils and parents should understand that their data is processed with AI. It says it is "recommended that personal data is not used in generative AI tools", and if strictly necessary schools should "seek agreement to use data in an AI tool". `[DfE, Generative AI in education, updated 2025-08-12]` The school must decide between asking for **consent**, or giving **notice with a right to object**. `[review]` A draft notice is in `privacy-notice-families.md`.

### 4.5 Transfers outside the UK

The app's data is held in the artifact's database, run by Anthropic. Anthropic's consumer policy says data goes "to our servers in the US", and that transfers use UK adequacy decisions and standard contractual clauses "and their approved equivalent for the UK". `[Anthropic, Consumer Privacy Policy, effective 2026-09-10, read 2026-12-09]` The DfE says transfers outside the UK need "adequate safeguards". `[DfE, procuring edtech, 2026-11-25]` Whether artifact data can stay in the UK or EU is not stated (a question for Anthropic). `[review]`

---

## 5. The route matters

The most important finding in this draft. **How** the school reaches Claude decides who controls the data, whether training can happen, and whether children may use it at all.

### Route 1: a personal claude.ai account (today's prototype)

Every tablet is signed in with the teacher's own claude.ai account. **We think this is not acceptable for pupils.**

- Consumer terms: "You must be at least 18 years old or the minimum age required to consent to use the Services in your location, whichever is higher." "You may not share your Account login information … You also may not make your Account available to anyone else." "You are responsible for all activity occurring under your Account." `[Anthropic, Consumer Terms, effective 2025-10-08, read 2026-12-09]`
- Anthropic is the controller for UK users ("Anthropic Ireland, Limited"). It says: "We may use your Inputs and Outputs to train and improve Anthropic AI models, unless you opt out through your account settings". Opting out does not cover chats flagged for safety review. It also says "we do not knowingly collect … any information from children under the age of 18". `[Anthropic, Consumer Privacy Policy, effective 2026-09-10, read 2026-12-09]`
- The DfE says schools should "comply with age restrictions set by AI tools". `[DfE, Generative AI in education, 2025-08-12]`
- The Usage Policy prohibits "services that route requests through consumer subscriptions". `[Anthropic, Usage Policy, effective 2026-12-08, read 2026-12-09]` Whether an artifact used by pupils on a teacher's consumer account falls under this is not stated. `[review]`

### Route 2: a school business account (Claude Team or Enterprise)

- The Commercial Terms say "Anthropic may not train models on Customer Content from Services", and the customer owns the outputs. UK customers contract with Anthropic Ireland. `[Anthropic, Commercial Terms, effective 2025-06-17, read 2026-12-09]`
- The Data Processing Addendum says "Customer is the controller and Anthropic is Customer's processor". It has a UK Addendum for transfers, a subprocessor list (15 days to object), breach notice within 48 hours, and deletion within 30 days of termination. `[Anthropic, Data Processing Addendum, effective 2025-02-24, read 2026-12-09]`
- **But:** no Anthropic page says pupils may use an artifact under such an account. The Commercial Terms say "Services under these Terms are not for consumer use" and state no age terms. The minors guideline names products that "incorporate our API(s)". `[Anthropic, Commercial Terms, 2025-06-17; Anthropic, minors guideline, support article 9307344, 2026-03-16]`
- This route needs Anthropic's **written confirmation** that it is allowed.

### Route 3: a school-run version on the Claude API (already planned)

- Commercial terms and the DPA apply. The minors guideline applies directly. It lists safeguards: age verification, content moderation and filtering, monitoring and reporting, educational resources, and a child-safety system prompt Anthropic may provide. It says "Organizations must disclose to their users that they are interacting with an AI system rather than a human", and that child-privacy laws must be followed. `[Anthropic, minors guideline, support article 9307344, 2026-03-16]`
- It means more build work, and the school or a provider must host it.
- Note: "Claude for Teachers" is "free for verified US K-12 educators" and "not for students. It's an educator-only offering." It does not fit a UK school. `[Anthropic, Claude for Teachers, read 2026-12-09]`

### Recommendation `[review]`

- **No pupil use** until Route 2 is confirmed in writing by Anthropic, or Route 3 is built.
- Until then, test only with made-up names and made-up questions, by adults.
- Even on Route 2 or 3, the school should still complete the rest of this DPIA.

---

## 6. Risks

Likelihood and severity are our first guesses. `[review]` The DPO and DSL should re-score them.

| # | Risk | Likelihood | Severity | Mitigation | Status | Owner |
|---|---|---|---|---|---|---|
| 1 | **A signed-in child tablet gives access to the teacher's whole claude.ai account.** Every tablet is signed in with the teacher's account. The PIN is a gate in the page, not a lock on the data. A lost tablet, or a curious older child opening claude.ai on it, could reach the teacher's chats and every child's records. | Medium | High | Screen pinning; device passcode and auto-lock; never leave the claude.ai home page open; a dedicated school account, not a personal one; school device management; a Route 2 or 3 design with real per-user access | **Gap** | `[owner]` |
| 2 | **A child's first name goes to Anthropic's voice service, and the child's speech goes to Anthropic via voice typing.** Where Claude's voice is offered, the words on screen include the child's first name. | Medium (depends on device) | Medium | On the Claude iPhone and iPad apps and in Safari, the tablet's on-device voice is used and nothing leaves the tablet. Option: turn Claude's voice and voice typing off for pupils, or accept the risk in this DPIA. The page stores no recording. | **Gap** `[review]` | `[owner]` |
| 3 | **A child's profile is never deleted, even after the child leaves.** First name, class, age band and avatar stay for ever. | High (certain once a child leaves) | Low–medium | App change: delete the profiles of children who have left at the year-end sweep. Manual deletion until then. | **Gap** | `[owner]` |
| 4 | **Six worrying phrasings pass the local word check, so they rely on the AI check (not yet tested live).** Examples are about feelings of wanting it all to stop, being asked to keep clothes off, a parent's belt, being locked in a cupboard, and being hungry at home. If the AI check fails, these still reach a teacher, but not as urgent. | Low–medium | High | A teacher reads every question. Tighten the local word check (app change, tested on fresh questions). The DSL tests real examples in the teacher-only "Try the safety check" panel. On fresh unseen risk questions the local check held roughly 60–80%, so it misses some by design. | **Partly / Gap** | `[DSL]` |
| 5 | **Children are not told that an AI makes the books, or that a teacher reads every question.** A footer saying "a teacher checks them" was removed in Version 10.1 to keep the screen clean. Anthropic's rules say users of consumer-facing chatbots must be told they are talking to an AI, and the DfE says "children told if monitored". The app's "For families" page does say stories are checked by a teacher, but a child may never see it. | High | Medium | Add an age-appropriate line on the child's screen. **This needs the founder's decision**, because the footer was removed for a cleaner screen. Teachers also read the wording aloud (`privacy-notice-families.md`). | **Gap** `[review]` | `[Head teacher]` |
| 6 | **AI-written content is wrong or upsetting.** A book could state a wrong fact or include something unsuitable. | Medium | Medium | A teacher reads and approves every book. An AI assistant checks the facts (it never approves). Not yet tested with the live AI. | **Done** (design), **not tested live** | `[Teacher]` |
| 7 | **Special-category and safeguarding information sits in children's questions.** A child may type about illness, family or worries. The scrubbed question is kept in alerts and in the teacher's inbox. | Medium | High | Scrub before the AI sees it; the DSL decides; alerts are deleted once recorded in the school's own system; access only through the teacher's account. Appropriate policy document `[review]`. | **Partly** | `[DSL]` |
| 8 | **Data is held in the US.** The database is held by Anthropic. Where exactly is not stated for artifacts. | Certain | Medium | Route 2 or 3 with the DPA and UK Addendum; ask Anthropic about UK or EU storage; record the transfer in this DPIA. | **Gap** `[review]` | `[DPO]` |
| 9 | **Alerts that nobody sees in time.** An alert shows only when someone opens the teacher's inbox, and the app does not notify the DSL. If an alert cannot be saved, the tablet keeps it (without the words, at most 20) and sends it later. | Low–medium | High | The child's message tells them to find a grown-up now; every screen has a "Tell a grown-up" button; the school's own procedure covers the rest. Someone named checks the inbox at set times during the Wonder block `[review]`. | **Partly** | `[DSL]` |

Other risks the DPO may want to add: the PIN is only four to six digits; set-up on the teacher's own tablet opens without the PIN; no real device or child testing; a parent's right of access to alerts that are also child-protection records.

---

## 7. Measures and conditions before any pupil use

Tick each one before pupils use the app.

1. `[ ]` Choose Route 2 or Route 3, and get Anthropic's **written confirmation** for the route. Owner: `[Head teacher]`
2. `[ ]` Use a **dedicated school account**, not a teacher's personal one. Owner: `[IT lead]`
3. `[ ]` Set tablet passcodes, auto-lock, screen pinning and school device management. Never leave the claude.ai home page open on a child's tablet. Owner: `[IT lead]`
4. `[ ]` Decide about Claude's voice and voice typing: off for pupils, or accepted in this DPIA. `[review]` Owner: `[DPO]`
5. `[ ]` **App change:** delete the profiles of children who have left, at the year-end sweep. Owner: `[developer]`
6. `[ ]` **App change:** tighten the local safety check for the six phrasings, tested on fresh questions. Owner: `[developer / DSL]`
7. `[ ]` **Founder's decision:** add a short, age-appropriate line on the child's screen saying a computer helper (AI) makes the books and a teacher reads every question. Owner: `[founder]`
8. `[ ]` Finish and send the parents' privacy notice and agreement. Owner: `[DPO]`
9. `[ ]` Write the DSL procedure: who checks the inbox and when; how an alert is copied to the school's own child-protection records; then deleted from the app. Owner: `[DSL]`
10. `[ ]` Set up a complaints route (the DfE standards and the DUAA 2025 expect organisations to handle data-protection complaints and tell people the outcome `[review]`). Owner: `[DPO]`
11. `[ ]` Put the DPIA review into the annual filtering and monitoring review (KCSIE 2026 paragraph 175). Owner: `[DSL]`
12. `[ ]` Test with a small group first, with adults watching, and with children's feedback on the screens (the DfE standards expect testing with children). Owner: `[Head teacher]`
13. `[ ]` Write a contract or data processing agreement covering security, subprocessors, deletion or return, breach notification and staff access. `[DfE, procuring edtech, 2026-11-25]` Owner: `[DPO]`
14. `[ ]` If any personal account is used for adult-only testing before then, opt out of model training in its settings. Owner: `[IT lead]`

---

## 8. DfE generative AI product safety standards: first check

`[DfE, Generative AI: product safety standards, updated 2026-01-19]` The status column is our honest first view. `[review]` The DPO and DSL should decide each one.

| Standard | Status | Evidence from the app |
|---|---|---|
| Stated purpose | Partly | The purpose is written in the project's documents (picture books that answer a child's own question, ages 4–11), but not yet in a statement the school can give to staff and families. |
| Educational use cases | Partly | A teacher-led Wonder block. Not yet used in a classroom. |
| Filtering | Partly | Local word check plus AI check; the teacher reads every question. Six phrasings pass the local check alone. |
| Monitoring and reporting | Partly | Every question reaches a teacher; urgent alerts name the DSL, but the app does not notify the DSL itself. Whether prompts and replies are logged as the standard expects has not been checked. Children are not told they are monitored (risk 5). |
| Security | Partly | The PIN is a gate, not a lock (risk 1). Data is held in Anthropic's database. No outside requests. |
| Privacy and data protection | Partly | Name masking, scrubbing, deletion. A DPIA is this document. No training on personal data without a lawful basis: depends on the route (section 5). Profiles never deleted. |
| Intellectual property | `[review]` | Whether children's questions count as "learners' work" for training depends on the route. Route 2 says no training on Customer Content. |
| Design and testing (with children) | **Not yet** | Not tested with children. |
| Governance (risk assessment, complaints) | **Not yet** | This draft is the start. A complaints route is not set up. |
| Cognitive development (avoid final answers by default) | `[review]` | A book answers the question with a try-fail-succeed story and lessons. It does give an answer. Whether this is acceptable is for the teacher. |
| Emotional and social development (avoid anthropomorphising; characters implying personhood only if time-limited and justified) | `[review]` | "Pip" is a story character, not the AI speaking as a person. Real animals never talk; Pip and objects do. The school must decide whether this is justified. |
| Mental health (detect distress, escalate) | Partly | The safety check detects distress phrases and raises alerts. The check is imperfect. |
| Manipulation | Met (by design) `[review]` | No adverts, no rewards or streaks, no tracking. A new approved book glows on the child's Home screen until it is read. |

KCSIE 2026 paragraphs 167–168 point to the DfE policy paper for generative AI. Paragraph 175 sets out the filtering and monitoring standards: assign roles, review at least annually, block harmful content without unreasonably affecting learning, and have effective monitoring. `[KCSIE 2026, in force from 2026-09-01]` The standards say "AI tools must allow for monitoring and supervision". `[DfE, procuring edtech, 2026-11-25]`

---

## 9. Sign-off

| Role | Name | Advice or decision | Date |
|---|---|---|---|
| DPO advice | `[DPO name]` | | |
| DSL view | `[DSL name]` | | |
| Head teacher decision | `[Head teacher]` | | |
| Residual risks accepted? | | | |
| Review date | | | |

---

## Evidence

App facts. Line numbers are in `wonder-companion/index.html` (checked 2026-12-09, Version 10.2). Facts without a line come from `docs/safety.md`, `docs/tablets-and-setup.md`, `docs/known-issues.md` and the founder's notes, and were not re-checked in the code.

- `index.html:2593` `scrub`: removes personal details.
- `index.html:5128` `maskNames`: names become `[HERO]` or "my friend".
- `index.html:2895` and `4219`: the safety check and the book prompt send masked text.
- `index.html:2971, 2989`: a question is kept up to 500 characters.
- `index.html:5857`: reports use at most the 30 newest books.
- `index.html:3030, 3039`: the tablet's own voice uses `speechSynthesis`, on-device (`localService`) voices only.
- `index.html:137, 2940, 6294`: browser storage on the tablet (`wonder-tablet`, the unsent-alert queue of at most 20 items, `wonder-showing`).
- `index.html:4924, 6514`: the inbox reads the DSL's name and contact to show on urgent alerts; nothing in the page sends the DSL a message.
- `index.html:4911`: teacher notes are in an admin-only path.
- `index.html:4623`: the Childline wording, shown to ages 7–11 by default.
- `index.html:4685–4694`: the in-app "For families" page says stories are checked by a teacher and that questions are scrubbed. It also says "We never ask for your child's name", which is not quite right, because the teacher enters first names; and that "a teacher and the school's safeguarding lead will be told", but the app only tells the teacher (urgent alerts name the DSL). Fix the wording.
- `index.html:5637`: the year-end sweep.
- `docs/known-issues.md`: the six phrasings, the PIN not being a lock, profiles of children who have left staying listed, and the untested items (live AI, real devices, real voices).
- `docs/decisions.md` (2026-12-05): the footer sentence was removed at the founder's request.
- Not tested: live AI, real devices with children, the Claude iPhone app's voices, real downloads and real sign-in.
