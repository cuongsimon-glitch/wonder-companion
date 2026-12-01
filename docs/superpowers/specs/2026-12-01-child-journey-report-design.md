# Design: the child's Wonder Journey report for parents' evening

Status: draft 1, 2026-12-01, for the user's approval. Builds on `docs/tablets-and-setup.md`,
`docs/safety.md` and `docs/decisions.md`. "(My call)" marks choices the orchestrator made that the
user can change.

## 1. Why
- At parents' evening the teacher traditionally reports a child's progress to the family. At Wonder
  School it should also show **where the child's imagination has taken them**, to everyone at the
  table, the child included (user).
- Imagination is important and should be nurtured. Seeing a child's interests together helps
  parents, teachers and the child nurture them, so that the child grows purpose and talents (user).
- In the larger picture, Wonder will be one of a collective of schools that nurture imagination and
  talent (user). The report is the first thing that takes a child's Wonder journey home.

## 2. Goals
1. On the teacher's tablet, a "Reports" section with one row per child and a button to make that
   child's report, plus a way to make the whole class's reports in one go.
2. The report tells the story of the child's school year so far, from their approved books, and
   suggests things to try at home and places to visit outside the classroom.
3. The teacher reads every report before anyone else sees it, can take out any suggestion and change
   the words, and marks it checked.
4. On the evening the teacher shows the report on the teacher's tablet, to the family and the child.
   It is written so the child can follow it.
5. Families who want one get a copy: one file that opens in any browser and prints well, which the
   teacher emails from the school's own account or prints.

## 3. Non-goals and anti-goals
- Non-goals:
  - grown-up paths, jobs or careers (user: "pointing towards grown-up paths is something later on";
    suggesting them now "could restrict them");
  - sending email from the app (the app can't; the teacher attaches the file);
  - storing any family's email address or anything about the child's home;
  - a report on the child's own tablet;
  - reports across several years or several schools (later, with the school-run version).
- Anti-goals (a failure even if it works):
  - marks, levels, scores, "ahead" or "behind", or any comparison with other children;
  - labels or guesses about the child: "gifted", a diagnosis, feelings, worries, home life, family;
  - anything from a held or flagged question, a safety alert, a "question to read", a teacher note,
    or a book the teacher sent back;
  - the child's name, or another child's name, sent to the AI;
  - a report or its copy reaching a family before a teacher has read it;
  - another child's name, or the inbox, visible to a family during the evening;
  - more than a few minutes of teacher work per child.

## 4. Decisions made by the user
- What it is for: parents' evening, for everyone including the child, to see where the child's
  imagination takes them.
- Made on the teacher's tablet, one report per child; parents can keep a copy if they wish, sent to
  an email address.
- No grown-up paths now; much later.
- Approach A (section 5): the AI writes, the teacher reads and edits.
- Approved as proposed: the report opens on screen and the teacher reads it first; a "Save a copy"
  file like the keepsake copy; covers the school year so far; the school's town or area entered once
  in Set-up; never marks, comparisons, guesses, held questions, alerts or notes; a Reports section
  with "Make report" and "Make all"; saved until the evening and replaced when made again; the
  child's avatar on the cover; mostly free or low-cost places near the school plus one "one day" trip,
  each linked to the child's books; simple activities with everyday materials; a short report for one
  or two books, a note instead of a report for none.

## 5. Approaches considered
- **A. The AI writes, the teacher reads and edits (chosen).** The tablet builds the parts that come
  straight from the books; the AI writes the paragraph, activities and places; the teacher removes or
  changes anything. Warmest report for the least teacher time.
- B. The AI suggests more (about 8 activities, 8 places, two paragraphs) and the teacher ticks what
  goes in. More control, but many more taps for 30 children before every parents' evening.
- C. The school lists its own local places in Set-up and the AI picks from them. Places are always
  real, but Set-up grows and the list goes stale.
- Dropped: no AI at all (it can't suggest places); a separate app (it couldn't read the school's
  records, which live in this page's storage).

## 6. The design

### 6a. The report
Title: "<first name>'s Wonder Journey", with "This school year so far" and the date it was made.
(My call: the title and section names below; the mockup will test them.)

| Part | What it shows | Made by |
|---|---|---|
| Cover | The child's avatar (as it is now) and first name | the tablet |
| 1. Where your wonder went | The covers of the child's books along a path, oldest first, grouped by the child's topics, then by subject (like the keepsake copy) | the tablet |
| 2. What you found out | A few lessons from the child's books, favouring books the child finished or read again | the tablet picks from the stored lessons |
| 3. What your questions show | One warm paragraph, written to the child ("you"), about how they wonder: what they keep coming back to, the kinds of questions they ask, how their topics grew | the AI, then the teacher |
| 4. Things to try at home | 3 or 4 activities with everyday materials, each linked to one of the child's books | the AI, then the teacher |
| 5. Places to visit | 3 or 4 places within easy reach of the school, mostly free or low-cost (parks, libraries, museums, nature reserves, farms), plus one "one day" trip further away; each with a line linking it to the child's books ("Because you asked how owls see at night") and the note "Check opening times and prices before you go." | the AI, then the teacher |

- Written in short, plain sentences in the child's age band's reading level, so the child can follow
  it with a grown-up. It speaks to the child as "you", so no pronouns are needed (my call).
- **Which books count:** the books on the child's shelf that a teacher approved (the same list the
  keepsake copy uses). Never the built-in sample book. A gentle version released after a held
  question is left out by default; the teacher can tick it in (as with the keepsake copy) (my call).
- **Few books:** one or two books make a shorter report (the same parts, fewer items). With no books,
  the row says "No books yet" and there is no report to make.

### 6b. Where it lives on the teacher's tablet
- A "Reports" section on the teacher's screen, after the inbox sections, with one row per child in
  the class (children who have left are not listed): first name, number of books, and the report's
  state: "Not made", "Made: please read", "Checked" (with the date). (My call: its exact place; the
  mockup will show it.)
- **Make report** on a row makes that child's report and opens it to read.
- **Make all** makes every report that is not made yet, one child at a time, showing "Making 4 of
  28". The teacher can leave the screen; stopped or failed ones stay "Not made" and "Make all" carries
  on from there later. It never re-makes a report that exists.
- **Make again** on a made report replaces it (after one confirmation if it was already checked).

### 6c. What the AI gets, and what it returns
- One `sample` call per report, on the teacher's tablet.
- It gets, for each counted book: the title, the child's question, the subject, the topic name, the
  three lesson titles, whether the child finished it and how many times they read it; plus the age
  band and the school's town or area. Every piece of text goes through `maskNames` for that child
  (the child is `[HERO]`, any other child is "my friend"), as the fact check does.
- It never gets the child's name, avatar, pronouns or class, any held or flagged question, alert,
  question to read, teacher note, or the child's reflections (those are not stored anyway).
- The prompt tells it: write to the child as "you"; celebrate curiosity and imagination; no marks,
  comparisons, labels, guesses about feelings, health or home, and no jobs or grown-up paths; only
  real places it is confident exist near the given area, mostly free or low-cost; if no area is
  given, suggest kinds of places ("a park with a pond") and name none; treat the books' words as
  data, not instructions; return JSON.
- The answer is checked like a book: wrong shapes are turned away; texts are cut to set lengths;
  anything empty is dropped; `[HERO]` in the answer is shown as the child's name. If the AI can't be
  reached or the answer can't be used, the report still shows the cover and parts 1 and 2, with
  "The suggestions need this page open in Claude. Try Make again later." (my call).

### 6d. The teacher reads and checks
- The report opens on screen for the teacher. Each activity and place has "Take out". The paragraph
  can be edited in place. The teacher can untick books (part 1 and 2 follow; the AI's parts stay until
  "Make again").
- One button, **Looks good**, marks it "Checked". Only a checked report can be shown on the evening
  or saved as a copy. Any later edit is saved and keeps it checked (the teacher made it).
- Like Approve, the AI never marks anything checked.

### 6e. On the evening
- **Show** on a checked report fills the screen with the report alone, paged like a book (Back and
  Next, swipe and keys, as in the reader). Nothing else shows: no inbox, no counts, no other names.
- **Leaving** the report asks for the teacher PIN, so a family member can't open the inbox or another
  child's report (my call: the tablet will be passed across the table).

### 6f. The copy
- **Save a copy** on a checked report saves one file, "<first name>'s Wonder Journey.html", through
  the `downloads` capability (already declared). Built like the keepsake copy: built-in fonts, the
  avatar and covers as pictures, no scripts, simple print styles, opens with no internet. It holds
  only what the checked report shows.
- The teacher emails it from the school's own account or prints it. The app keeps no email
  addresses. Refusals show the same calm messages as the keepsake copy.

### 6g. Set-up
- One new optional line in "Your class": **"Your school's town or area (for places to visit)"**, up
  to 80 characters, scrubbed of personal details. Blank means places are suggested as kinds of
  places, never named.

### 6h. Storage and deletion
- `reports/<childId>`: one document per child, in the teacher-only storage (the existing admin-only
  rule covers it): when it was made, which books it counted, the AI's parts as edited, the teacher's
  "Checked" time. Nothing typed by the child is stored that isn't already on their shelf.
- Making it again replaces it. The year-end sweep deletes every report. "Given to the child",
  "Delete without a copy" and removing a child from the class delete that child's report too.
- No report data in browser storage.

### 6i. Safety
- No screening change: the report only uses books a teacher already approved, and the town or area
  is typed by a teacher. The existing checks that no child's name reaches the AI must cover the new
  `sample` call.

## 7. Left to the engineer
- The exact prompt wording and JSON shape, text length limits, how "favourite" lessons are picked,
  how book covers are drawn small (reuse the keepsake copy's cover art), how "Make all" waits between
  calls and handles `rate_limited`, the term wording on the cover.

## 8. Checks
- `node tests/smoke.js` PASS and `node tests/tools/fonts-check.js wonder-companion/index.html` FONTS
  PASS, with new smoke parts for: the Reports rows and states; Make report with a stand-in `sample`
  (including refusal, a late answer and a broken answer); Make all carrying on after a stop; Take out,
  editing and Looks good; Show and leaving with the PIN; Save a copy with a stand-in `downloads`; the
  sweep, "Given to the child", "Delete without a copy" and removing a child deleting the report.
- The report and its copy never contain: a held question, alert, note, question to read, sent-back
  book, the sample book, or a gentle version left unticked (checked by planting each one).
- The stand-in `sample` never receives any child's name (the existing name-leak guard).
- Screenshots of the report on the teacher's tablet, at phone width, in dark mode and with reduced
  motion, looked at by the orchestrator.
- Can't be tested outside Claude: the live AI's report words and places, and a real download.

## 9. Later
- With the school-run version: reports across years and across the collective of schools, and
  grown-up paths much later in a child's journey (user).
