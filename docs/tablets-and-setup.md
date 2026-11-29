# Design: teacher-led tablets, school set-up and keepsake copies

Status: draft for the user to approve, 2026-11-29. Builds on `docs/safety.md` and `docs/decisions.md`.
"(My call)" marks choices the orchestrator made that the user can change.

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
4. One set-up screen covers: safety lead, PINs, classes and children's pictures, sensitive topics,
   Childline, keeping data, and this tablet's checks.
5. At the end of the school year, sensitive data is deleted. A child's books are deleted only
   after the child has been given a copy of their books to keep (user, 2026-11-29).

## 3. Non-goals and anti-goals
- Non-goals: child accounts, a school-run server, a print layout beyond simple print styles,
  moving data from version 6 (no school has used it yet).
- Anti-goals (a failure even if it works):
  - anything that lets a harm or disclosure check be switched off;
  - any question that no teacher reads, including deletion of anything no teacher has handled;
  - a child's real name stored anywhere in the page's data;
  - a book deleted by the year-end sweep before its keepsake copy was given;
  - a keepsake copy that holds a held or flagged question, a teacher note or a safety alert.

## 4. Decisions made by the user
- Teacher-led on claude.ai now; each child taps their own picture; a school-run version later.
- Harm and disclosure checks are locked on. The school ticks which sensitive topics are held for a
  teacher chat. A topic left unticked still gets a book, which a teacher checks before the child
  sees it, so every question still reaches a teacher. This is a deliberate, school-controlled
  exception to "nothing may lower a tier": it covers only the topic list, never harm or disclosure
  checks, and all topics start ticked.
- Childline: until a teacher chooses on the set-up screen, our recommendation applies (ages 7–11
  see "0800 1111"; ages 4–6 don't). The set-up screen asks a teacher to approve or change it.
- Keeping data: sensitive data is deleted at the end of the school year. Books are deleted only
  after a copy has been given to the child.
- "Watermark" means watercolour (confirmed).

## 5. Approaches considered
| Approach | Trade-off | Pick |
|---|---|---|
| **A. One shared school space.** Tablets use a teacher's sign-in; all children's shelves, alerts and settings live in teacher-only storage. Any teacher's tablet shows its class's pictures, and a child's books follow them to any tablet. | Simple for teachers; works on shared tablets; the page itself must keep children out of teacher areas (PINs). | **Chosen** (my call) |
| B. Each teacher's private space (`data/users/<teacher>`) | Other staff (the DSL, a teaching assistant) can't see the class's books; a child's shelf exists only on that teacher's tablets. | No |
| C. One sign-in per child's tablet, as first described | Children would be using an adult account, which claude.ai doesn't allow. | No (user) |

## 6. The design

### 6a. Who's who
- Tablets are signed in with a teacher's own claude.ai account, shared on the artifact as an
  Editor. Editors and the owner count as teachers, as now.
- One published page serves the whole school. Teachers create **classes** with a name (for
  example "Robins"). Each tablet is set to one class. Settings (safety lead, PINs, topics,
  Childline, end-of-year date) are for the whole school. (My call.)
- Children have no accounts. Each child is a **picture profile** in a class: an animal and a colour
  (for example "Green Otter"), with a random id. About 12 animals × 3 colours gives 36 per class.
  No names, birthdays or initials are stored; the existing rule "the child's name is never asked or
  stored" stays.
- Teachers match pictures to children on paper: the set-up screen prints a **class picture sheet**
  with each picture and a blank line for the teacher to write a name by hand. Safety alerts show the
  picture and class, so the class teacher (or the DSL, with the sheet) knows which child it is.
- Each profile keeps the child's **age band** (4–6, 7–9, 10–11), set by the teacher when adding the
  child and changeable at any time. The child no longer picks an age band. Books use all three bands
  as now; the safety messages and Childline treat 7–9 and 10–11 the same ("7–11"), as now.
- A removed child's picture isn't given to a new child while any alert about that child remains.
  Alerts point to the child's id, never to the picture alone. (My call.)
- Profiles carry over into the next school year until a teacher removes them or moves them to
  another class. (My call.)

### 6b. Child mode (what a child sees)
- The page opens on **"Who's reading today?"**: a grid of big picture tiles for the tablet's class.
  Tapping a picture opens that child's shelf and the Ask screen, as today.
- **"I've finished"** returns to the picture grid. After a few minutes with no taps, the page goes
  back to the grid on its own, so the next child doesn't land on someone else's shelf.
- Any child can tap any picture. This is accepted in teacher-led use: a shelf holds only books a
  teacher approved and "Waiting for your teacher" cards with no topic words, and reflections and
  family notes aren't saved. (My call; noted in known issues.)
- A small **"Teacher"** button asks for the **teacher PIN**. Only after it do the teacher inbox,
  set-up and "Try the safety check" appear. Safeguarding actions ask for a separate **DSL PIN**:
  marking an alert "Recorded in our safeguarding system", changing an alert's tier, and deleting
  anything early. (My call: so a child who learns the class PIN still can't make an alert vanish.)
- PIN rules (my call): after 5 wrong tries the PIN box locks for 5 minutes; if the settings can't be
  read, teacher areas stay locked; a forgotten PIN is reset by the artifact's owner on the owner's
  own account; the PINs are speed bumps for children, not real security, because the tablet is
  signed in as a teacher, and the set-up screen says so.
- First run: until a teacher PIN and at least one class with one child exist, the page opens
  straight into set-up and never shows the picture grid.
- Held and waiting books keep showing only "Waiting for your teacher", with no topic words.
- If the tablet isn't signed in as a teacher, the page shows the sample book and "Ask your teacher
  to set up this tablet". It doesn't let a child ask a question, because nothing could be saved or
  sent to a teacher.

### 6c. The set-up screen ("Set up Wonder Companion")
Teacher only, after the teacher PIN. One page with seven steps, each with a tick when done:
1. **Safety lead**: DSL name and contact, "Send a test alert" (exists today).
2. **PINs**: a teacher PIN and a DSL PIN, 4–6 digits each, entered twice. The DSL PIN can only be
   changed with the old DSL PIN (or by the owner).
3. **Classes and children**: add a class; "Add a child" gives the next free picture; set the age
   band; "Print class picture sheet"; "Remove" (offers the keepsake copy first, see 6e).
4. **Sensitive topics**: a locked row first, "Harm and disclosures (for example 'someone hurts me')
   are always checked", then ticks for: death and dying (including pets); serious illness; bodies
   and puberty; where babies come from; war and violence in the news; family break-up; religion and
   belief; identity and family make-up. All ticked to start.
5. **Childline**: shows our recommendation (7–11 yes, 4–6 no) with "Approve", or a change
   (all ages / ages 7–11 / no one). Shows who approved and when. Until then: "Using the
   recommendation, waiting for a teacher's approval".
6. **Keeping data**: the end-of-year date (default 31 August, the end of the school year in
   England; the school can change it), with a plain list of what is deleted then and what waits for
   a keepsake copy (6e).
7. **This tablet**: which class it's for, then live checks with ticks or crosses and a one-line fix
   for each cross: signed in as a teacher; saving works (a test write that is then removed);
   read-aloud available; voice typing available; keepsake download available. Tips: read-aloud and
   voice typing need Chrome (an Android tablet or a Chromebook) or the Claude desktop app, and are
   not offered in Safari, so iPads may have neither; pin the screen (Android screen pinning, or
   Chromebook kiosk) so a child stays on the page and can't open the teacher's other claude.ai chats.

### 6d. Sensitive topics in the screening
- `riskOf` (the urgent phrases) and `netOf` (a person word plus a worry word) always run. They are
  not on the list and can't be switched off.
- `topicOf` checks only the topics the school has ticked. The AI check's prompt (rule 6 in
  `classifierPrompt`) lists only the ticked topics. The rules for risk don't change, and the AI can
  still only raise a tier, never lower one. If the AI still says "sensitive" about a question on an
  unticked topic, the hold stands. (My call.)
- If the settings can't be read, every topic counts as ticked (fail closed).
- Every question still reaches a teacher: as an alert, a book to check or a question to read.

### 6e. Keeping data and keepsake copies
The year-end sweep runs only after the teacher PIN, on the first teacher visit after the
end-of-year date, and shows a summary of what it deleted. (My call.)
- **Deleted:** held questions, questions to read, books to check and alerts that a teacher has
  already handled (released, declined, read or approved), with their teacher notes.
- **Never deleted by the sweep:** anything no teacher has handled yet. It stays, with a reminder.
- **Safety alerts** are deleted only once the DSL (with the DSL PIN) has marked them "Recorded in
  our safeguarding system". Until then they stay and show a reminder to the DSL. Reason: the
  school's own safeguarding system is the lasting record (local guidance based on the IRMS toolkit
  keeps child protection files until the child is 25), so the page's copy must not vanish first.
- **Books** stay until a keepsake copy has been given. From 1 July the set-up screen shows "Give
  keepsake copies" with one row per child.

A **keepsake copy** is one `.html` file per child (for example `Green Otter's books.html`) that
opens in any browser with no internet and no sign-in. It holds each book the child could read: the
cover, the pages with their paintings and words, the answer page and the recap, with the book's
title but not the child's typed question. It has the fonts built in, simple print styles and no
scripts. It never holds held or flagged questions, teacher notes, alerts or questions to a
teacher. Before making it, the teacher sees the list of books with ticks and can untick any.
A book released as a gentle version of a held question starts unticked, with the note "This book
came from a question a teacher talked about with the child. Include it only if you're sure." (My
call.)

The teacher taps "Make copy" (saved with the page's download feature), gives it to the family by
the school's usual route, then taps "Given to the child". Only then are that child's books deleted,
after one confirmation. The same steps run when a child leaves mid-year ("Remove" in step 3). If
downloads don't work on this device, the page says to open it in Chrome on a computer. For a
family's request to delete their child's data, the DSL PIN allows "Delete without a copy". (My call:
a deletion request must be honoured even without a copy.)

### 6f. Storage
- Everything lives in teacher-only storage (read and write: Editors and the owner). The storage rules
  simplify to one admin-only rule for the whole page.
- Paths (the engineer may adjust): `classes/<classId>`; `children/<childId>` (profile: class,
  animal, colour, age band, status); `shelves/<childId>/books/<bookId>`; `flags/<childId>/...` and
  `reviews/<childId>/...` as today but keyed by child, not account; `staff/settings` (DSL, PIN
  hashes, topics, Childline choice and approval, end-of-year date); `staffnotes/...` as today.
- The teacher note box says "Use the child's picture, not their name". (My call.)
- The tablet's browser storage is no longer used for books, because books kept there couldn't
  follow the keepsake and deletion rules. The small alert retry queue stays as today (the tier,
  category and time, no question words; `docs/safety.md` section 5 is updated to match).
- New capability: `downloads` (for keepsake copies; `.html` is on its list of allowed files).

### 6g. Decisions this replaces
- 2026-11-27 "Books are saved per child to `data/users/<id>` or the tablet's localStorage" and its
  open question on how children sign in: replaced by picture profiles in teacher-only storage.
- 2026-11-28 "Children are Contributors; children write only their own flags": children have no
  accounts now; the tablet is a teacher session, and the PINs keep children out of teacher areas.
- 2026-11-28 "A teacher approves every book because a child could approve their own on a shared
  tablet": the rule stays, and the teacher PIN now enforces it.
- `docs/safety.md` "a held question shows only on that child's own login": now "only on that
  child's own picture".

## 7. Left to the engineer
- The animals, colours and how the tiles look (in the existing watercolour style, realistic animals
  that don't talk), the idle time-out length, the PIN hashing method, exact path names, how the
  sweep is built, and how the smoke test's stand-ins model the teacher-account tablet.

## 8. Checks
- The smoke test is updated to the new model (the parts that rely on child accounts, listed in the
  brief) and still prints PASS.
- New checks: first run opens set-up; picture grid → shelf → "I've finished"; idle return; PIN gate
  (a wrong PIN shows nothing; lock after 5 tries); DSL PIN needed for "Recorded"; each set-up step
  saves and shows its tick; an unticked topic isn't held and still reaches "Books to check"; harm and
  disclosure questions are flagged with every topic unticked; Childline follows the setting; the
  sweep deletes only handled items, keeps unhandled items, unrecorded alerts and un-given books; a
  keepsake file opens offline, has no script, and holds no held question, note or alert; no screen
  shows "null", "undefined" or "NaN".
- Screening change: the orchestrator tests it on fresh questions the engineer has never seen.
- Not testable outside Claude: real sign-in, real downloads, read-aloud and voice typing.

## 9. Later: the school-run version (separate plan)
A short plan in `docs/school-app-plan.md`: the same page served by the school (or a provider) with
the Claude API under Anthropic's guidelines for organisations serving minors, school-managed
accounts or picture profiles, UK data storage, and a DPIA. Written after this build.
