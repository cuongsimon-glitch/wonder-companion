# Version 10: the child's screens, simpler (design)

Status: draft for the user's approval, 2026-12-04 (all questions answered). Mockup: the "Version 10: Amira's tablet, simpler" row of the
mockup canvas (https://claude.ai/artifact/LqmoME8jai2FGdv9PWhPLB, version 1796412234-86c6), approved by the user.

## Why

The user's first live iPhone test (notes "Wonder Issues and changes", rules 55, 57 and 58 in the handoff) found the
child's screens too busy and the lessons "too complicated for the child". Children in the middle age range should
see a picture, a few words and one obvious thing to tap. The book should feel like a picture book with subtitles,
and the end should send them into their imagination and their next question, not into a form.

## Goals

1. Home shows the question screen. When the teacher has approved a new book, Home shows only that book's cover,
   glowing slowly, to tap and open.
2. The child's tablet and the teacher's inbox notice new things within about 30 seconds, without ever moving or
   redrawing a screen under someone who is typing or reading.
3. Reading: a full-screen picture with the words across the bottom like subtitles. The child turns the pages; one
   speaker button turns the voice on or off; the line being read lights up word by word.
4. Each lesson is one short story line in the subtitles, gently marked, never a separate lesson box.
5. The end of the book: the recap, then an "I wonder…" screen with two or three tappable questions that spark the
   next question, plus "Ask another question" and "All done for now".
6. No "What did you find out?", no family note, no "Pip is pretend" anywhere a child sees.

## Non-goals

- Levels that follow the child (agreed 2026-12-04, for the school-run version, not this build).
- Worries about home (next feature after this one).
- Any change to screening, the teacher's fact check, Approve/Undo, the year-end sweep, keepsakes or reports beyond
  what is listed under "Knock-on changes".

## Anti-goals (a failure even if it works)

- A screen that jumps, redraws or loses a child's typed words because a background check found something.
- Any safety tier lowered, or any question (including a tapped "I wonder" question) that does not reach a teacher.
- The child's name reaching the AI (the "I wonder" questions are written by the AI with `[HERO]` only).
- More work for teachers.
- Motion that ignores reduced motion; text that fails dark-mode contrast; words that break badly on a phone.

## Constraints (binding, from CLAUDE.md, docs/safety.md and earlier decisions)

- One self-contained HTML page; no outside requests; built-in fonts only (`fonts-check.js` must pass).
- Every question a child asks is scrubbed and screened in two tiers and reaches a teacher. Harm and disclosure
  checks can never be switched off. Nothing may lower a tier.
- The stored book keeps `[HERO]`; the name goes in only when shown.
- The teacher's inbox never shows an emptier list than the truth; a failed read keeps what was shown and says so
  (Version 9 Refresh rule).
- Reduced motion: no glow animation, no page-turn animation (a still glow/frame instead).
- Phone width (390 px), dark mode contrast and the "no null/undefined/NaN on screen" check stay green.
- Books already saved (written by the old prompt) must still open and read correctly.

## Approaches considered

- **A. Rework the existing screens in one build (chosen by the user).** One build, one round of iPhone testing;
  the new book-writing rules and the new screens arrive together. Old books are shown through the new screens.
- B. Two versions (screens first, book writing second). Rejected: two publishes and two rounds of live checks, and
  for a while the old long lessons would not fit the subtitle bar.
- C. A separate "child mode" beside the old screens. Rejected: two sets of child screens to keep working, and the
  user asked for a simpler screen, not a second one.

## The design

### 1. Home (child's tablet)

- **No new book:** the question screen as today (hello and name, avatar, question box, microphone, "Make my book",
  "My library", "Tell a grown-up"), as in the `V10HomeWaiting` artboard.
- **A question sent, book not yet approved:** the question screen, plus a quiet line:
  "Your book is being made. Come back soon to check!" (user's wording).
- **An approved book not yet finished** (approved by a teacher and `reads` still 0; *Claude's call:* this widens
  today's `isNew`, which also drops a book once it has been opened, so the cover stays until the last page): Home shows only that book's cover in the middle, glowing slowly,
  as in `V10Home`. "Tell a grown-up" stays reachable (a safety rule). There is no question box and no way to ask a
  new question while a cover is waiting: the child finishes the book first (user, 2026-12-04). The teacher's own
  tablet is not affected. Several new books: the oldest in the middle,
  the others as a small stack behind it. Tapping the cover opens the book where the child stopped (page 0 the
  first time). The cover stays on Home until the child has reached the last page of that book; then Home shows the
  next new book, or the question screen.
- Reduced motion: the cover is shown with a still glow, no pulsing.

### 2. Background checks

- **Child's tablet:** every 30 seconds, only while Home is on screen and the page is visible (not while a book is
  open, not while asleep or in the background). The check reads the shelf quietly. If a new approved book is found
  and the question box is empty and not focused, Home switches to the cover. If the child is typing, nothing
  changes until the question is sent or the box is cleared.
- **Teacher's tablet:** the inbox check goes from every 2 minutes to every 30 seconds. When new items are found and
  the teacher is not typing a note and has no item open, the lists are redrawn in place (the existing Refresh
  redraw: scroll position and open rows kept). Otherwise "Refresh (n new)" lights up, as now.
- Reads stay rate-limited as today (flags and reviews at most every 20 seconds).

### 3. Reading a page

- Full-screen picture (`V10Read`, `V10ReadPhone`). The words sit in a dark subtitle bar across the bottom.
- Top: "Home" (or "My library"), "Tell a grown-up", and one speaker button ("Voice on" / "Voice off").
  The three modes ("I'll read", "Read with me", "Read to me") and the "More" menu are replaced by that button.
- Paging: buttons at the sides, swipe and arrow keys, page dots, as today. Pages never turn by themselves.
- Voice on: each page is read aloud when it opens, and the word being read lights up. Voice off: silent; tapping
  a word still says that word.
- The speaker setting is remembered per book in the existing `mode` field ("self" = off, "to" = on; an old "with"
  reads as on). *Claude's call:* a book with no saved setting starts as today's default (`defaultMode`): on for
  ages 4–6, off for 7–9, so a class is not filled with voices unless chosen.

### 4. Lessons in the subtitles

- **Book prompt:** each lesson gets a new field `lessons[].line`: the lesson as one short story line, at most about
  12 everyday words, said by Pip or the hero or the narrator; the picture shows the evidence. The lesson page shows
  its `text` (which leads up to the lesson and does not repeat it) and then `line` as the marked line, both in the
  subtitle bar. The prompt keeps writing `lessons[].fact` (the fuller sentence).
- *Claude's call:* `line` is the only lesson wording a child sees (lesson page and recap). Because a child reads
  it, the teacher's check lists each `line` next to its `fact`, so nothing a child reads goes unchecked. The Wonder
  Journey report and keepsake copies keep using `fact`, written for grown-ups.
- The lesson line is marked gently (a soft glow behind the line, or a small leaf beside it). The builder picks one
  and keeps it consistent across tablet and phone.
- **Old books** (no `line`): the lesson page and recap use `fact` as the marked line, in the same subtitle bar.
- Recap page: the three lesson lines again, each with its small picture, as now but in the subtitle style.

### 5. The answer page

- Stays: realistic, no hero, no Pip, the plain answer. The words "Pip is pretend." are removed from the prompt's
  page-11 instruction, from the fallback page and from the sample book. The realism of the page itself carries the
  "this part is real" message.
- The teacher's fact-check prompt keeps saying Pip is pretend (only the teacher's AI reads it).

### 6. The end: "I wonder…" (`V10WhatIf` artboard)

- After the recap, a last screen: Pip and the hero, "I wonder…", two or three short questions growing from the
  book's topic, "Tap one to ask it, or ask your own!", then "Ask another question" and "All done for now".
- **Book prompt:** `wonder_prompt` becomes `wonder_questions`: two or three child-sized questions (at most about
  10 words each) that build on the book and spark the child's own curiosity. Old books: show the old
  `wonder_prompt` as the only question; if none, just the two buttons.
- *Claude's call:* the prompt forbids `[HERO]` and any name in `wonder_questions`, the app drops any question that
  still holds `[HERO]`, and the hero's name is never put into them, so a tapped question cannot carry the child's
  name to the AI (the scrub still runs as for any question).
- Tapping a question goes to Home with it in the question box (the child can change it). Nothing is sent until
  the child presses "Make my book", which runs the normal scrub, screening and teacher inbox. If the book was in a
  topic, the new question is asked in that topic.
- "Ask another question": Home with an empty box. "All done for now": a calm "See you next time!" screen
  (`V10Goodbye`) with a way back to Home.
- Read aloud when the voice is on.

### 7. Removed

- "What did you find out?" (`renderReflect`) and the family note (`renderNote`), with their state. The reflection
  was only ever held in memory, never stored, so no saved records need clearing.
- "Pip is pretend" lines anywhere a child sees, including the page footer.

### 8. Knock-on changes

- Reports and keepsake copies must not depend on the removed reflection. "How they read it" becomes voice on/off.
- `docs/storybook.md` rule 6 ("Say the bridge once: Pip is pretend") is updated to say the realistic answer page
  is the bridge.

## Known risk

- A child who does not want to finish a book cannot ask a new question until they do. The teacher can still use
  the child's tablet as now. If this proves a problem in class, a small "Ask something else" link was the
  alternative considered.

## Left to the builder

- The exact look of the lesson marker, the glow and the stack of covers, following the mockup.
- How old books' `mode` values map to the speaker button ("I'll read" -> off; the others -> on).
- Tests: `tests/smoke.js` checks that assume the mode buttons, "More", the reflection, the family note, the lesson
  fact box and "Pip is pretend" are replaced by checks for the new screens (see the plan).
