# Design: teacher-led tablets, once-a-year set-up, avatars and keepsake copies

Status: approved by the user on 2026-11-29 after two mockup rounds, with the changes in draft 3
(a range of peeking characters, a separate library, subject shelves and the child's own topics). Builds on
`docs/safety.md` and `docs/decisions.md`. "(My call)" marks choices the orchestrator made that the
user can change.

## 1. Why
- Children must be able to use Wonder Companion without signing in, and teachers must not get much
  extra admin: the teacher signs in and sets up once, at the start of the school year (user).
- claude.ai, where the page lives, is for adults only (Anthropic's consumer terms: at least 18).
  Products for children are allowed on Anthropic's API, built by an organisation that adds
  safeguards. So for now the page is **teacher-led**: tablets use a teacher's own sign-in and the
  school confirms with Anthropic before children use it. A school-run version on the Claude API
  comes later (section 9) (user).
- Children should feel the stories are theirs: their own avatar is the hero (user).
- The child's screens should be clean and minimal, with only what matters: the question and making
  the book (user).

## 2. Goals
1. Set-up takes one sitting at the start of the year, mostly defaults, plus about two minutes per
   child's tablet.
2. A child picks up the tablet with their name on its lock screen, unlocks it, and is on their own
   screen. No sign-in, no picture to tap.
3. A child's Home shows their name, their avatar, the question box ("What are you curious about
   today?", with a range of characters peeking in and out), "Make my book" and a "My library"
   button. Nothing else competes for attention.
4. A child can make or change their avatar at any time, and it stars in every story, with Pip as
   the sidekick.
5. All checking happens on the teacher's own tablet. An AI assistant reviews each book's facts;
   only the teacher presses Approve.
6. Books are organised in a separate library: shelves by subject, made automatically, and the
   child's own topics, where each new book builds on the earlier ones.
7. At the end of the school year, sensitive data is deleted. A child's books are deleted only after
   the child has been given a copy of their books to keep.

## 3. Non-goals and anti-goals
- Non-goals: child accounts, a school-run server, a print layout beyond simple print styles, moving
  data from version 7 (no school has used it yet), controlling the tablet's own lock screen (the
  set-up only explains how to put the name there).
- Anti-goals (a failure even if it works):
  - anything that lets a harm or disclosure check be switched off;
  - any question that no teacher reads, including deletion of anything no teacher has handled;
  - a child's name, or anything that describes them, sent to the AI;
  - a teacher screen (alerts, books to check, set-up) reachable from a child's tablet without the PIN;
  - a book deleted by the year-end sweep before its keepsake copy was given;
  - a keepsake copy that holds a held or flagged question, a teacher note or a safety alert;
  - extra steps for the teacher beyond the once-a-year set-up and approving books.

## 4. Decisions made by the user
- Teacher-led on claude.ai now; a school-run version later.
- Set-up once at the start of the year, as simple as possible.
- One tablet per child. The child's **first name** shows on the tablet's lock screen and on their
  screen. No pictures of children. (This replaces "the child's name is never asked or stored": names
  are now stored, in teacher-only storage, and never sent to the AI.)
- The teacher has a separate tablet with an AI assistant that reviews the facts. The Approve button
  is the teacher's.
- The age range is chosen by the teacher at the start of the year.
- The child can create and change an avatar at any time; it is the main person in the stories. Pip
  is the sidekick in the stories and peeks in and out around the question box with gestures of
  curiosity and wonder.
- Minimal interface. No suggested questions: the child's imagination chooses. The question box
  says "What are you curious about today?".
- A range of characters peeks in and out around the question box, not only Pip.
- "My books" is a button that opens a separate library.
- Books are organised by subject automatically, and a child can start their own topics, where each
  new book builds on the earlier ones (user's choice of "subject shelves + child's own topics").
- After reading (Version 10): the recap, then "I wonder…" with 2-3 questions the child can tap to ask, then
  "Ask another question" or "All done for now". The reflection and family note were removed.
- Harm and disclosure checks are locked on; the school ticks which sensitive topics are held for a
  teacher chat. An unticked topic still gets a book, which a teacher checks first. This is a
  deliberate, school-controlled exception to "nothing may lower a tier", for the topic list only.
- Childline: our recommendation applies until a teacher approves or changes it (ages 7–11 see
  "0800 1111"; ages 4–6 don't).
- Keeping data: sensitive data is deleted at the end of the school year; books are deleted only
  after a copy has been given to the child.
- "Watermark" means watercolour.

## 5. Approaches considered
| Approach | Trade-off | Pick |
|---|---|---|
| **A. One shared school space, one tablet per child.** Every tablet uses a teacher's sign-in; each child's tablet is set once to that child; books, alerts and settings live in teacher-only storage. | Least admin; children just unlock their tablet; teacher screens stay on the teacher's tablet. | **Chosen** |
| B. Shared tablets with a picture or name grid | A tap to choose a name each time, and children can open each other's shelves. | No (user) |
| C. One sign-in per child | Children would use an adult account, which claude.ai doesn't allow. | No |

## 6. The design

### 6a. Who's who
- Every tablet (each child's and the teacher's) is signed in with the teacher's own claude.ai
  account, which is an Editor on the artifact. Editors and the owner count as teachers.
- One published page serves the whole school. Each teacher sets up their own class; school-wide
  settings (safety lead, sensitive topics, Childline, end-of-year date) are set once by whoever sets
  up first and show as done for everyone else. (My call.)
- A child is a **profile**: first name, age range, avatar, pronouns (he / she / they, chosen by the
  child in the avatar maker) and a random id. If two children share a first name, the teacher adds an
  initial. (My call.)
- Which child a tablet belongs to is remembered on that tablet (just the child's id, in the browser).
  If the browser's data is cleared, the tablet shows "Ask your teacher to set up this tablet".

### 6b. Set-up (once a year, on the teacher's tablet)
One screen, three short parts, with sensible defaults already filled in:
1. **Your class**: type or paste the children's first names (one per line) and choose the age range
   for the class (4–6, 7–9 or 10–11). Any child's range can be changed later.
   Also (2026-12-01) an optional "Your school's town or area (for places to visit)" line for the
   Wonder Journey report.
2. **Safety** (already done if another teacher set it up): safety lead (DSL) name and contact, and a
   test alert; sensitive topics (all ticked, with the locked row "Harm and disclosures are always
   checked"); Childline (our recommendation, with one "Approve" button); the school year's start
   and end dates (DD/MM/YYYY, default 01/09 to 31/08; updated 2026-12-01, replacing a month-and-day
   end date). Each has a single "Looks good".
3. **Teacher PIN**: 4–6 digits, entered twice. It is only used to set up or change a child's tablet.

Then, on each child's tablet, once: sign in with the teacher's account, open the page, tap the
child's name, enter the PIN. The tablet shows ticks for "saving works", "read-aloud" and "voice
typing", with a one-line fix for any cross. Tips on the same screen: put the child's name on the
lock screen in the tablet's settings (Android: lock screen message); add the page to the home
screen; pin the screen so the child stays on the page and can't open the teacher's other claude.ai
chats. Read-aloud and voice typing need Chrome (an Android tablet or a Chromebook) or the Claude
desktop app; Safari doesn't offer them.

The teacher's tablet is set up the same way with "This is the teacher's tablet".

Dropped from draft 1 to save admin: picture profiles and the class picture sheet, the separate DSL
PIN (teacher screens never appear on child tablets), and the idle return to a picture grid (one
child per tablet).

### 6c. The child's tablet
- **Home** (the only screen most of the time): "Hello, Amira" with the child's avatar (tap it to
  change it); the question box, "What are you curious about today?", with characters taking turns
  to peek in and out around its edge; a microphone button when voice typing is available; one big
  **"Make my book"** button; a **"My library"** button (with a "new" count); a small, quiet "Tell a
  grown-up" button (kept because it's a safeguarding feature; my call).
- **The peeking characters** take turns from different edges: Pip, the robot helper and the child's
  avatar make gestures of curiosity and wonder (a question mark, a sparkle, a lantern glow, wide
  eyes); real animals (a fox cub, an owl, a hedgehog, a squirrel) are drawn realistically and only
  do what real animals do (sniff, twitch their ears, tilt their heads, blink), following the rule
  that real animals never talk. Everyday objects with eyes (a teacup, a pencil, an acorn, a little
  cloud, an alarm clock, a wellington boot) are fantastical and may show wonder too (user, round 3).
  The same kind never peeks twice in a row. When the child taps the box, Pip leans in and stays.
- No step bar, no age picker, no suggested questions, no teacher button. The teacher reaches set-up
  on a child's tablet by pressing and holding the child's name for 3 seconds, then the PIN. (My call.)
- After "Make my book": the screening runs as now. A new book shows in the library as "With your
  teacher" (no topic words) until it's approved, then "New!".
- **The library** (from "My library"; Back returns Home): "My topics" first, with each of the
  child's topics as a shelf and a "Start a topic" button; then one shelf per subject that has books.
  Books still with the teacher show as "With your teacher".
- **Reading** (Version 10): a full-screen painting with the words as subtitles, Back and Next, one
  "Voice on / Voice off" button, and tap a word to hear it.
- **After reading** (Version 10): "I wonder…" with tappable questions, "Ask another question" or "All
  done for now". No reflection, no family note.
- Safety messages for flagged questions are unchanged.
- Motion respects "reduce motion": Pip then stays still beside the box.

### 6c-2. Subjects and the child's own topics
- **Subjects** come from a fixed, child-friendly list (my call): Animals and nature; Space and sky;
  Earth and weather; How things work; The human body; People and places; Long ago; Art, music and
  stories; Numbers and shapes; and "Other wonders" for anything else. The AI picks one subject when
  it writes the book; the page checks it is on the list and otherwise uses "Other wonders".
- **Topics**: in the library, "Start a topic" asks "What's your topic?" (typed or spoken). The topic
  name is scrubbed and screened exactly like a question (local check and AI check); a flagged topic
  name follows the same alert path and no topic is made. Inside a topic, "Ask a question in
  Volcanoes" opens the question box with the topic shown above it (with a way to leave the topic).
- **Building on earlier books**: when a question is asked in a topic, the book prompt also gets the
  titles and lessons of that topic's earlier approved books (AI-written text only, nothing about the
  child), so the new book can say what Pip and the hero found out last time and go further.
- **Teacher's view**: each book to check shows its subject and topic; the class list on the
  teacher's tablet shows each child's subjects at a glance (for example "Space and sky 3, Animals
  and nature 2"), to help plan the Wonder block. Topic names reach the teacher with the first book
  asked in that topic.
- Keepsake copies group books by topic, then subject.

### 6d. The avatar
- **Avatar maker** (any time, from Home): a big live preview in the watercolour style and a few
  choices with 4–8 options each: skin tone, face shape, hair style, hair colour, eyes (with or
  without glasses), coat or top colour, and a favourite thing to carry (for example a lantern, a
  magnifying glass, a notebook or a torch). Then "In my stories, call me: he / she / they". One
  "That's me!" button saves it.
- **In the stories**: the avatar is the hero, drawn where Pip is drawn today, with the same poses,
  moods and actions. Pip walks beside the hero as the sidekick: smaller, reacting, helping. Real
  animals stay realistic and never talk; Pip and the villain stay the only fantastical characters
  (with the robot helper).
- **Names stay off the AI**: the AI writes the hero as a placeholder with the chosen pronouns, and
  the tablet puts the child's first name in when it shows the book. The AI never receives the name,
  the avatar's looks or anything else about the child.
- Books always show the child's current avatar. (My call.)

### 6e. The teacher's tablet
- Opens on the inbox: safety alerts first, then "Books to check" and "Questions to read", each with
  the child's first name.
- The inbox (mockup round 3): safety alerts first, then "Books to check" (first name, question,
  time, subject or topic, and the fact check's summary such as "4 look right · 1 to check"), then
  "Questions to read", and a side panel "What your class is curious about" (questions by subject).
- Opening a book to check shows "Amira asked: …", the book (paged with Back and Next) next to a
  **fact check** by "Your AI assistant": a summary line, then each fact the book teaches with
  "Looks right", "Check this" or "Looks wrong" (icon and word), a one-line reason, a page link that
  turns the book to that page, a suggested fix for anything to check, and an "I've checked this"
  tick. An "Ask your assistant" box lets the teacher ask about any fact or page. The teacher presses
  **Approve** (the book goes to the child's library, with Undo) or **Not this one** (choose "A fact is
  wrong", "Not right for this child" or "Something else", then "Send back", with Undo). The AI never approves anything. If the
  AI isn't available, the panel says "Fact check isn't available here; please check the facts
  yourself."
- Set-up and "Try the safety check" are here too.

### 6f. Sensitive topics in the screening
- `riskOf` (the urgent phrases) and `netOf` (a person word plus a worry word) always run. They are
  not on the list and can't be switched off.
- `topicOf` checks only the topics the school has ticked. The AI check's prompt (rule 6 in
  `classifierPrompt`) lists only the ticked topics. The rules for risk don't change, and the AI can
  still only raise a tier. If the AI still says "sensitive" about an unticked topic, the hold stands.
- If the settings can't be read, every topic counts as ticked (fail closed).
- Every question still reaches a teacher: as an alert, a book to check or a question to read.

### 6g. Keeping data and keepsake copies
The year-end sweep runs on the teacher's tablet, on the first visit after the end-of-year date, and
shows a summary of what it deleted.
(Updated 2026-12-01: it runs from the day after the school year's end date and also deletes every
Wonder Journey report; see `docs/decisions.md` for how a year is never skipped when dates change.)
- **Deleted:** held questions, questions to read, books to check and alerts that a teacher has
  already handled, with their teacher notes.
- **Never deleted by the sweep:** anything no teacher has handled yet. It stays, with a reminder.
- **Safety alerts** are deleted only once the safety lead has marked them "Recorded in our
  safeguarding system". Until then they stay, with a reminder. Reason: the school's own safeguarding
  system is the lasting record (local guidance based on the IRMS toolkit keeps child protection
  files until the child is 25).
- **Books** stay until a keepsake copy has been given. From 1 July the teacher's tablet shows "Give
  keepsake copies" with one row per child.

A **keepsake copy** is one `.html` file per child (for example `Amira's books.html`) that opens in
any browser with no internet and no sign-in: each book the child could read, with its paintings (the
avatar as it is when the copy is made) and words, the title but not the child's typed question,
built-in fonts, simple print styles and no scripts. Never held or flagged questions, teacher notes,
alerts or questions to a teacher. The teacher can untick any book first; a book released as a gentle
version of a held question starts unticked. The teacher taps "Make copy", gives it to the family by
the school's usual route, then taps "Given to the child"; only then are that child's books deleted,
after one confirmation. For a family's request to delete their child's data, "Delete without a copy"
is available behind the PIN.

### 6h. Storage
- Everything lives in teacher-only storage (read and write: Editors and the owner); the storage rules
  simplify to one admin-only rule.
- Paths (the engineer may adjust): `children/<childId>` (first name, class, age range, avatar,
  pronouns, status); `shelves/<childId>/books/<bookId>` (each book also records its subject and
  topic id); `topics/<childId>/items/<topicId>` (the scrubbed topic name); `flags/<childId>/...` and
  `reviews/<childId>/...` as today but keyed by child; `staff/settings` (safety lead, PIN hash,
  topics, Childline choice and approval, end-of-year date); `staffnotes/...` as today.
- On each tablet, the browser keeps only which child (or the teacher) the tablet is for, and the
  small alert retry queue (no question words).
- New capability: `downloads` (keepsake copies; `.html` is allowed).

### 6i. Decisions this replaces
- 2026-11-27 "Books saved per child to `data/users/<id>` or the tablet's localStorage", and its open
  question on sign-in: replaced by child profiles in teacher-only storage.
- 2026-11-27 "Pip is the hero": the child's avatar is the hero; Pip is the sidekick.
- 2026-11-28 "The child's name is never asked or stored": first names are stored, never sent to the AI.
- 2026-11-28 "Children are Contributors; children write only their own flags": children have no
  accounts; child tablets never show teacher screens.
- The child's age picker and the example questions on the Ask screen are removed.

## 7. Left to the engineer
- The exact look of the avatar parts, Pip's peeking gestures and timings, the hidden hold for the
  teacher, PIN hashing, path names, how the sweep is built, and how the smoke test's stand-ins model
  the teacher-account tablets.

## 8. Checks
- The smoke test is updated to the new model and still prints PASS.
- New checks: set-up with defaults in one sitting; a child's tablet opens straight to Home with the
  child's name; no teacher screen without the PIN; the avatar maker saves and the avatar appears as
  the hero in every page of the sample book, with Pip beside it; the child's name never appears in
  anything sent to the AI (checked on the stand-in `sample` calls); the book shows the name; no
  suggestions or age picker on Home; Pip's peeking stops under reduced motion; fact check shows on
  the teacher's tablet and Approve is the only way a book reaches a shelf; an unticked topic isn't
  held and still reaches "Books to check"; harm and disclosure questions are flagged with every topic
  unticked; Childline follows the setting; the library shows topic and subject shelves and "My
  library" opens it from Home; a subject not on the list becomes "Other wonders"; a topic name is
  screened like a question (a harm phrase as a topic name raises an alert and makes no topic); a
  question in a topic sends the earlier books' titles and lessons to the AI and nothing about the
  child; the question box reads "What are you curious about today?"; the sweep deletes only handled items; a keepsake file
  opens offline, has no script and holds no held question, note or alert; no screen shows "null",
  "undefined" or "NaN".
- Screening change: the orchestrator tests it on fresh questions the engineer has never seen.
- Not testable outside Claude: real sign-in, real downloads, the AI fact check, read-aloud and voice
  typing.

## 9. Later: the school-run version (separate plan)
A short plan in `docs/school-app-plan.md`: the same page served by the school (or a provider) with
the Claude API under Anthropic's guidelines for organisations serving minors, school-managed
accounts, UK data storage, and a DPIA. Written after this build.
