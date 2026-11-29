# Design: teacher-led tablets, school set-up and keepsake copies

Status: draft for the user to approve, 2026-11-29. Builds on `docs/safety.md` and `docs/decisions.md`.

## 1. Why
- Children must be able to use Wonder Companion without signing in. A teacher sets each tablet up
  beforehand, and the set-up should be simple and intuitive (user, 2026-11-29).
- claude.ai, where the page lives, is for adults only: Anthropic's consumer terms say users must
  be at least 18. Products for children are allowed on Anthropic's API, built by an organisation
  that adds safeguards. So for now the page is **teacher-led**: the tablet uses a teacher's own
  sign-in, a teacher is alongside, and the school confirms with Anthropic before children use it.
  A school-run version on the Claude API comes later (section 9) (user's choice).
- The school chooses its sensitive topics, how long data is kept and whether to show Childline,
  all on one set-up screen (user).

## 2. Goals
1. A child taps their own picture to open their bookshelf. No child ever types a password or signs in.
2. A teacher can set up a tablet in a few minutes by following the set-up screen, and the screen
   shows a clear tick or cross for each thing that must work.
3. Children can't reach the teacher inbox, other children's alerts or the set-up screen.
4. One set-up screen covers: safety lead, teacher PIN, children's pictures, sensitive topics,
   Childline, keeping data, and this tablet's checks.
5. At the end of the school year, sensitive data is deleted. A child's books are deleted only
   after the child has been given a copy of their books to keep (user, 2026-11-29).

## 3. Non-goals and anti-goals
- Non-goals: child accounts, a school-run server, printing the books (a copy can be printed from
  the browser, but no print layout work beyond simple print styles), moving data from version 6
  (no school has used it yet).
- Anti-goals (a failure even if it works):
  - anything that lets a harm or disclosure check be switched off;
  - any question that no teacher reads;
  - a child's real name stored anywhere in the page's data;
  - a book deleted before its keepsake copy was given;
  - a keepsake copy that holds a held or flagged question, a teacher note or a safety alert.

## 4. Decisions already made (by the user)
- Teacher-led on claude.ai now; each child taps their own picture; a school-run version later.
- Harm and disclosure checks are locked on. The school ticks which sensitive topics are held for a
  teacher chat. A topic left unticked still gets a book, which a teacher checks before the child
  sees it, so every question still reaches a teacher.
- Childline: until a teacher chooses on the set-up screen, our recommendation applies (ages 7–11
  see "0800 1111"; ages 4–6 don't). The set-up screen asks a teacher to approve or change it.
- Keeping data: sensitive data is deleted at the end of the school year. Books are deleted only
  after a copy has been given to the child.
- "Watermark" means watercolour (confirmed).

## 5. Approaches considered
| Approach | Trade-off | Pick |
|---|---|---|
| **A. One shared class space.** Tablets use a teacher's sign-in; all children's shelves, alerts and settings live in teacher-only storage. Any teacher's tablet shows the class's pictures, and a child's books follow them to any tablet. | Simple for teachers; works on shared tablets; the page itself must keep children out of teacher areas (PIN). | **Chosen** |
| B. Each teacher's private space (`data/users/<teacher>`) | Other staff (the DSL, a teaching assistant) can't see the class's books; a child's shelf exists only on that teacher's tablets. | No |
| C. One sign-in per child's tablet, as first described | Children would be using an adult account, which claude.ai doesn't allow. | No (user) |

## 6. The design

### 6a. Who's who
- Tablets are signed in with a teacher's own claude.ai account, shared on the artifact as an
  Editor. Editors and the owner count as teachers, as now.
- Children have no accounts. Each child is a **picture profile**: an animal and a colour (for
  example "Green Otter"), with a random id. About 12 animals × 3 colours gives 36 profiles. No
  names, ages or initials are stored (the existing rule "the child's name is never asked or stored"
  stays).
- Teachers match pictures to children on paper: the set-up screen prints a **class picture sheet**
  with each picture and a blank line for the teacher to write a name by hand. Safety alerts show
  the picture, so the class teacher (or the DSL, with the sheet) knows which child it is.
- Each profile also keeps the child's age band (4–6, 7–9, 10–11), set by the teacher, so books and
  messages fit the child without asking them.

### 6b. Child mode (what a child sees)
- The page opens on **"Who's reading today?"**: a grid of big picture tiles for the class. Tapping a
  picture opens that child's shelf and the Ask screen, exactly as today.
- **"I've finished"** returns to the picture grid. After a few minutes with no taps, the page goes
  back to the grid on its own, so the next child doesn't land on someone else's shelf.
- A small **"Teacher"** button asks for the teacher PIN. Only after the PIN do the teacher inbox,
  set-up and "Try the safety check" appear. The PIN is a speed bump for children, not real
  security (the tablet is signed in as a teacher); the set-up screen says so.
- Held and waiting books keep showing only "Waiting for your teacher", with no topic words.
- If the tablet isn't signed in as a teacher, or isn't set up yet, the page shows the sample book
  and "Ask your teacher to set up this tablet". It doesn't let a child ask a question, because
  nothing could be saved or sent to a teacher.

### 6c. The set-up screen ("Set up Wonder Companion")
Teacher only, after the PIN. One page with seven steps, each with a tick when done:
1. **Safety lead**: DSL name and contact, "Send a test alert" (exists today).
2. **Teacher PIN**: 4–6 digits, entered twice.
3. **Children**: "Add a child" gives the next free picture; set the age band; "Print class
   picture sheet"; "Remove" (offers the keepsake copy first, see 6e).
4. **Sensitive topics**: a locked row first, "Harm and disclosures (for example 'someone hurts me')
   are always checked", then ticks for: death and dying (including pets); serious illness; bodies
   and puberty; where babies come from; war and violence in the news; family break-up; religion and
   belief; identity and family make-up. All ticked to start.
5. **Childline**: shows our recommendation (7–11 yes, 4–6 no) with "Approve" or a change
   (all ages / ages 7–11 / no one). Shows who approved and when. Until then: "Using the
   recommendation, waiting for a teacher's approval".
6. **Keeping data**: the end-of-year date (default 31 August, the end of the school year in
   England; the school can change it), with a plain list of what is deleted then and what waits for
   a keepsake copy (6e).
7. **This tablet**: live checks with ticks or crosses and a one-line fix for each cross: signed in
   as a teacher; saving works (a test write that is then removed); read-aloud available; voice
   typing available. Tips: read-aloud and voice typing need Chrome (an Android tablet or a
   Chromebook) or the Claude desktop app, and are not offered in Safari, so iPads may have neither;
   pin the screen (Android screen pinning, or Chromebook kiosk) so a child stays on the page and
   can't open the teacher's other claude.ai chats.

### 6d. Sensitive topics in the screening
- `riskOf` (the urgent phrases) and `netOf` (a person word plus a worry word) always run. They are
  not on the list and can't be switched off.
- `topicOf` checks only the topics the school has ticked. The AI check's prompt (rule 6 in
  `classifierPrompt`) lists only the ticked topics. The rules for risk don't change, and the AI can
  still only raise a tier, never lower one.
- If the settings can't be read, every topic counts as ticked (fail closed).
- Every question still reaches a teacher: as an alert, a book to check or a question to read.

### 6e. Keeping data and keepsake copies
At the end-of-year date, when a teacher next opens the page:
- **Deleted:** held questions, questions to read, books to check, and handled alerts, along with
  their teacher notes.
- **Safety alerts** are deleted only once the DSL has marked them "Recorded in our safeguarding
  system". Until then they stay and show a reminder to the DSL. Reason: the school's own
  safeguarding system is the lasting record (local guidance based on the IRMS toolkit keeps child
  protection files until the child is 25), so the page's copy must not vanish first.
- **Books** stay until a keepsake copy has been given. From 1 July (about eight weeks before the
  date) the set-up screen shows "Give keepsake copies" with one row per child.

A **keepsake copy** is one file per child (for example `Green Otter's books.html`) that opens in
any browser with no internet and no sign-in. It holds each approved book: the cover, the twelve
pages with their paintings and words, the answer page and the recap. It has the fonts built in,
gentle print styles, and no scripts. It never holds held or flagged questions, teacher notes,
alerts or the child's questions to a teacher. The teacher taps "Make copy" (saved through the
page's download feature), gives it to the family by the school's usual route, then taps "Given to
the child". Only then are that child's books deleted, after one confirmation. The same steps run
when a child leaves mid-year ("Remove" in step 3).

### 6f. Storage
- Everything lives in teacher-only storage (read and write: Editors and the owner). The storage rules
  simplify to one admin-only rule for the whole page.
- Paths (the engineer may adjust): `class/children/<childId>` (profiles); `shelves/<childId>/books/<bookId>`;
  `flags/<childId>/...` and `reviews/<childId>/...` as today but keyed by child, not account;
  `staff/settings` (DSL, PIN hash, topics, Childline choice, end-of-year date); `staffnotes/...` as today.
- The tablet's browser storage is no longer used for books, because books kept there couldn't follow
  the keepsake and deletion rules. The small alert retry queue (no words, only the tier and time)
  stays.
- New capability: `downloads` (for keepsake copies).

## 7. Left to the engineer
- The animals, colours and how the tiles look (in the existing watercolour style, realistic animals
  that don't talk), the idle time-out length, the PIN hashing method, exact path names, how the
  end-of-year sweep runs, and how the smoke test's stand-ins model the teacher-account tablet.

## 8. Checks
- The smoke test is updated to the new model (the parts that rely on child accounts, listed in the
  brief) and still prints PASS.
- New checks: picture grid → shelf → "I've finished"; idle return; PIN gate (wrong PIN shows
  nothing); each set-up step saves and shows its tick; an unticked topic is not held and still
  reaches "Books to check"; harm and disclosure questions are flagged with every topic unticked;
  Childline follows the setting; the end-of-year sweep deletes what it should and keeps unrecorded
  alerts and un-given books; a keepsake file opens offline and contains no held question, note or
  alert; no screen shows "null", "undefined" or "NaN".
- Screening change: the orchestrator tests it on fresh questions the engineer has never seen.
- Not testable outside Claude: real sign-in, real downloads, read-aloud and voice typing.

## 9. Later: the school-run version (separate plan)
A short plan in `docs/school-app-plan.md`: the same page served by the school (or a provider) with
the Claude API under Anthropic's guidelines for organisations serving minors, school-managed
accounts or picture profiles, UK data storage, and a DPIA. Written after this build.
