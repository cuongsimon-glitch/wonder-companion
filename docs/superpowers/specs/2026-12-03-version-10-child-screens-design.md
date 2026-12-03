# Version 10: the child's simpler screens (design)

Brainstormed with the user on 2026-12-03 (chat #6). Mockup approved the same day: canvas
https://claude.ai/artifact/LqmoME8jai2FGdv9PWhPLB, row "Version 10: Amira's tablet, simpler" (canvas version id
1796311372-278b), artboards `V10Home`, `V10HomeWaiting`, `V10Read`, `V10Answer`, `V10WhatIf`, `V10Goodbye`,
`V10ReadPhone`. The usual Home is today's (`Main`). Approach 1 chosen ("1 please"). **Approved by the user on 2026-12-03 ("Yes approve!").** Builder check done
(answers folded in below as orchestrator's calls).

A copy of the approved artboards and reference screenshots is in `docs/superpowers/specs/2026-12-03-version-10-mockup/`
(the `.dc.html` files need the canvas to run; open the `.jpg` files to see them; "x" in `V10HomeWaiting.jpg` stands where
the canvas puts the child's name).

## Why
The user's first live test (iPhone, 2 December) found the child's screens too busy and too cold. Their notes:
- "The childs interface needs to be simplified more. The picture should take up the whole screen with words across the
  bottom, much like subtitles. The lessons are too complicated for the child. It should be simplified and included as
  part of the "subtitles". There should be a notification in the centre of the childs screen that pulsates which they can
  enter the story/lessons."
- "The what did you learn at the end, remove it."
- "The lines in the app where it says "Pip isn't real, but..." needs to be removed. Its too cold. End of lessons should
  encourage them to delve into their imagination more. at the end of each book the child has an option to think of
  another question or leave the tablet and do something else."
- "when the button appears its the cover of the book that has been approved. they click on it to access it."
- In this chat: "The new book should take up the entire screen."

This build is the middle age range (ages 7–9 by default); the three age ranges come with the school-run version later.

## Goals
- A new approved book greets the child full screen; one tap opens it.
- Reading is a full-screen picture with the words along the bottom like subtitles; the child turns the pages; one
  speaker button.
- Lessons live inside the story's own sentences, in short pages a child can read alone or follow while hearing them.
- The book ends in imagination and a free choice: ask another question, or put the tablet down and do something else.

## Non-goals
- No change to safety screening, the teacher's inbox flow, Approve and Undo, set-up, the avatar maker, the library's
  shelves and topics, or the Wonder Journey report.
- Not the three age ranges, not worries about home (next feature), not the school-run version.

## Anti-goals (a failure even if it works)
- A child loses words they were typing because a book arrived.
- A child cannot get past a book to ask a new question.
- "Tell a grown-up" missing from any child screen.
- Any new data leaving the tablet, or the child's name reaching the AI.
- Any new work for the teacher.
- Words hiding the people and things the page is about.

## Approaches considered
1. **Rework the existing reader (chosen).** Same book shape (a cover and 12 pages, three lessons listed for the teacher);
   the reader is restyled; the book prompt asks for shorter pages with the lessons inside the sentences and a "What
   if…?" last page; the reflection and family note go. Books already on a shelf still open. The teacher's check, the AI
   fact check, the report and keepsake copies keep working from the same stored book. Risk: new styles breaking an old
   screen (the Version 9 `.fact` lesson), handled by scoped class names and measuring checks.
2. A second reader for new books only. Rejected: two readers to keep working, two kinds of book in one library.
3. A new book format built for subtitles (timed lines, more pages of fewer words). Rejected: changes the prompt, the
   checks on what the AI returns, the teacher's check, the report, the keepsake and every stored book.

## What the child sees

### 1. Home with a new book (artboard `V10Home`)
- **Which book:** the oldest of this child's own books that a teacher has approved (or a released gentle version), that
  has reached this tablet's shelf, and whose last page the child has not yet reached. Never the built-in sample book.
  One at a time; the next one shows once this one is done. Half-read books count (the book stays until the child
  reaches the end); the strip still says "Your new book".
  - **"Reached the end"** is a new flag stored on the book's shelf entry, set the first time its last page is shown
    (even if pages were skipped). `reads` and `finished` keep today's meaning, because the report and the keepsake use
    them. Books already on a shelf when Version 10 arrives count as ended if `reads > 0` or `finished` is true.
  - **"Oldest"** is the earliest `createdAt` as stored today (the question's time for a reviewed book, the delivery time
    for a gentle version). No new field.
- **Look:** the book's cover picture fills the screen. The subtitle strip holds "Your new book" and the title (the
  child's name put in on the page). A soft warm glow breathes around the edges of the screen, about 3 seconds a cycle;
  under reduced motion it stays, still. With the voice on, "Your new book" and the title are read once when it appears
  (an iPhone or iPad may stay silent until the first tap; that is fine).
- **Tap anywhere** on the picture or strip: the book opens where the child stopped (the cover if never opened).
- **Corners only:** "Not now" (top left), "Tell a grown-up" (top centre), the speaker (top right, as in the reader).
- **"Not now"** shows the usual Home with the question box. The book waits in "My library" (its "new" badge as today).
  The full-screen book comes back the next time the tablet is woken (the page loads, or becomes visible after being
  hidden). The "not now" state is kept in memory only.
- **When it appears:** whenever Home is drawn on a child's tablet and a book qualifies, unless "not now" is set. While
  the usual Home is on screen, the tablet checks for newly approved books every 30 seconds (and keeps today's
  20-second limit on reads).
- **The typing guard applies every time**, not only when a book arrives: on every redraw of Home (the tablet learning
  its role, the capabilities becoming ready, the shelf finishing loading, a wake, the 30-second check) the full-screen
  book replaces the usual Home only if the question box is empty and not focused, no question is being checked or
  written, and the "Tell a grown-up" message is not open. Otherwise only the library badge changes, and the book fills
  the screen the next time Home is drawn with the guard clear.
- **Any redraw of the usual Home keeps the words already in the question box** (today a redraw refills the box from the
  last question sent, so typed words can be lost).
- On first paint Home does not wait for the shelf: the usual Home shows, and the book takes over once the shelf has
  loaded (guard permitting).
- Not on the teacher's tablet, and not on a tablet nobody has set up.

### 2. The usual Home (today's `Main`; artboard `V10HomeWaiting` for the waiting line)
Unchanged, except: when this child has a book waiting for a teacher (written and not yet approved: what the library
shows as "With your teacher"; a held question has no book yet, so it shows no line) and no book qualifies for the full
screen, one quiet line shows where the cover would be: "Your teacher is checking your book."
(with a small closed-book outline). No badge change. The "Teacher check" screen after "Make my book" is unchanged.

### 3. Reading a page (artboards `V10Read`, `V10ReadPhone`)
- The picture fills the screen (no letterbox). The app's header and footer are hidden while reading.
- **The subtitle strip** along the bottom: light reading text (Andika) on a soft dark translucent strip, the same in
  light and dark mode. All the page's words show at once. The strip grows upwards to fit; the words are never cut. A
  long page (older books have up to 100 words) first gets slightly smaller text, down to a minimum size, then scrolls
  inside the strip; the strip never covers more than about 45% of the screen's height.
- **The picture is never hidden by the words:** the whole cast, every prop or animal the page's words name, every
  label and the page's `glow` item stay visible above the strip at 1280×800, 1024×768, 390×844 and 844×390.
- **Corners:** "Home" (top left), "Tell a grown-up" (top centre), the speaker (top right).
- **Turning pages:** large arrows at the left and right edges (at least 56 px on a tablet, 44 px on a phone), swipe,
  and the keyboard arrows, as today. Small page dots along the strip (page 3 of 12 current).
- **"Home"** goes to the usual Home and counts as "not now" for the book being read.
- The picture's action plays when the page opens, as today. There is no "Play again" button.

### 4. The voice
- **One speaker button**, `aria-pressed`, labelled "Voice on" or "Voice off". It starts **on**. It is remembered on the
  tablet (not per book).
- **Voice on** behaves like today's "Read with me": each page is read when it opens, the word being read lights up in
  the strip, and the pages never turn by themselves. Turning the speaker off stops the voice at once; turning it on
  reads the current page from the start.
- **Voice off** behaves like today's "I'll read".
- Tapping a word still says that word.
- Claude's voice first, else the tablet's own on-device voice (Version 9 rules unchanged). With no voice at all, the
  speaker button is hidden and the words simply show.

### 5. Lessons inside the story
- **New books:** each lesson page's words carry the lesson inside the story's own sentences. No "Lesson n" label, no
  fact box, no colour marking.
- **Older books** (made before Version 10): a lesson page shows the page's words followed by the lesson's fact sentence
  in the same strip and style (no label, no box), so no lesson is lost.
- Page length for new books: about 25 words for ages 7–9, a little more only when the story needs it, never more than
  35 (user: "roughly 25 words, however much fits while telling the story effectively"). Ages 4–6: about 15, never more
  than 20. Ages 10–11: about 40, never more than 55.

### 6. The real-world answer (page 11, artboard `V10Answer`)
The realistic labelled picture as today (no hero, no Pip, nothing fantastical). The strip shows the book's stored plain
answer (`answer`), for new and older books alike. For new books the answer opens warmly, for example "In the real
world, trail cameras feel the warmth of animals…". The page's own text is not shown, so no "Pip is pretend" line
appears.

### 7. "What if…?" (page 12, artboard `V10WhatIf`)
The last page's picture, with the book's `wonder_prompt` in the strip (for new books a playful "What if…?" question;
older books show their stored question as it is). Under it, two big buttons:
- **"Ask another question"**: the usual Home with the cursor in the question box. It sets "not now", so another new
  book does not cover the box.
- **"All done for now"**: the goodbye.
No "Read it again" (the book is in the library), no "What did you find out?", no family note. Reaching this page
counts as reaching the end of the book, even if pages were skipped.

### 8. "All done for now" (artboard `V10Goodbye`)
A calm screen: Pip waving (a gentle wave; still under reduced motion), "Off you go, <name>!", the book's
away-from-the-screen idea (`at_home`) if it has one, and "Your book is in your library." Corners: "Home" and "Tell a
grown-up". With the voice on, the words are read once. After about 8 seconds (shorter under `#fast`) it goes to Home by
itself, where the next qualifying book (if any) fills the screen.

### What goes from the child's screens
The three reading modes ("I'll read", "Read with me", "Read to me"), the "More" menu ("Hear it again", "Slow voice",
"Talk about it"), "Stop voice", the reader's title bar and "← My library", "Play again", lesson labels, fact boxes, the
answer box, "Talk about it" prompts, the recap list, "Try at home" on the last page, "Tell Pip what you found out",
"Read it again", the "What did you find out?" screen, the "Note for the family" screen and its Copy, and the footer
line "Pip is pretend. The facts are real…". Stored fields (`prompt`, `mode`, `reflection` code paths) may stay in old
data; nothing shows them.

## The book prompt
- Pip is described as a made-up character; the lessons and the answer must be true. The AI is told never to write "Pip
  is pretend", "Pip isn't real" or the like.
- Word limits per age band as in section 5 ("about N; a little more only when the story needs it; never more than M").
- Each lesson page's text says its lesson simply, inside the story's own sentences. The lesson's `fact` is that same
  lesson as one plain true sentence, for the teacher.
- Page 11 stays realistic and plain; `answer` is one or two short, true, everyday sentences that answer the question
  and open warmly (for example "In the real world, …"); the page's `text` repeats the answer.
- Page 12 (kind "recap" stays, for the stored format) is the "What if…?" page: a playful question that grows out of
  the book and sends the imagination further (not a quiz, no right answer, up to 20 words), written in both the page's
  `text` and `wonder_prompt`. Its scene shows [HERO] and Pip looking out at something wide and open (sky, sea, hills,
  stars).
- `at_home` becomes one short invitation to do something away from the screen with everyday things, starting "You
  could …", up to 20 words.
- Rules that no longer fit change: "page 12 recaps the lessons", "end on a warm plain line with no open question" and
  "do not repeat the lesson's wording in the page text".
- Unchanged: `[HERO]` and the name masking, the JSON shape, scenes, the triumph arc, safety rules 11–13.
- The page (not the AI) marks every book written by the new prompt, so the reader can tell new books from older ones.
  The mark is set once, when the page first accepts the AI's book (on a child's tablet after writing, or on the
  teacher's tablet when a gentle version is written), and `validBook` keeps it from then on (today it rebuilds the book
  from known fields and would drop it). Books already waiting for a teacher when Version 10 arrives are older books.
- `validBook`'s stand-in answer page no longer says "Pip is pretend"; its stand-in `wonder_prompt` becomes a gentle
  "What if…?" with no facts in it.

## The sample book
`DEMO` ("[HERO] and the Copycat Camera") is rewritten in the new shape and marked as new: about 25 words a page, the
lessons inside the sentences (for example page 3: "[HERO] and Pip strapped a camera to a tree. It has a sensor that
feels warmth. When something warm walks past, click!"), an answer opening "In the real world, …", the What-if "What if a
camera could see into your dreams? What would it find?" and `at_home` "You could draw a map of where a fox might walk."
Its scenes stay as they are, so every page still names only what its picture shows.

## The teacher's side
- The check screen's "Everything the book says" also shows the last page's "What if…?" question and the
  away-from-the-screen idea, because the child now sees both.
- The AI fact check, for new books: each "Lesson n" checks the words on its lesson page (what the child reads) with the
  lesson's fact sentence beside them; "The answer" checks the stored answer; there is no "The recap" item (the What-if
  is imagination). Its prompt keeps "Pip is a pretend sprout" (only the teacher's AI reads it) and adds that the last
  page's question is imagination, not a fact. Older books are checked as today.
- The teacher reading a book on their own tablet (the try-out, a gentle version) uses the same new reader; its "Home"
  goes to the teacher's usual screen. The goodbye's name follows the reader's rule (`heroBook`) on every kind of tablet.
- Inbox, Approve and Undo, Refresh, the report and set-up are unchanged.

## Keepsake copies
The keepsake file follows the child's screens: each page's picture with the words the child saw; no "Lesson n",
"The answer" or "Recap" labels, fact boxes or recap list; older books' lesson pages get the fact sentence after the
words, as on screen; page 11 shows the answer; the last page shows the "What if…?" question; no "Pip is pretend".
Everything else about keepsakes (no script, no typed question, what is left out) is unchanged.

## Constraints (binding; paste into every brief)
- Screening code byte-identical; the counts stay 264/264, 538/538, over-hold 10/129 and 23/110 with 0 to risk, worry
  net 4779/4779. Every question still reaches a teacher.
- The child's name never reaches the AI; `[HERO]` in stored text; the name goes in only when shown or spoken.
- AI text is set only with `textContent`. No outside requests (`fonts-check` must pass).
- Browser storage on a tablet: today's four keys plus one new key for the speaker setting, holding only "on" or "off".
- New class names are prefixed or scoped to their own container; no shared class with the teacher's screens.
- Touch targets at least 44 px; text contrast at least 4.5:1 in light and dark mode; reduced motion respected; works at
  phone width and in landscape.
- UK spelling; no emoji; made-up names only in tests and screenshots.
- `#fast` keeps tests quick (shorter waits for the 30-second check and the 8-second goodbye, with test hooks only under
  `#test`/`#fast`).

## How it will be checked
- `node tests/smoke.js` PASS (parts updated or replaced where they test the removed screens), and new parts for:
  the full-screen book (which book, oldest first, never the sample, tap opens where the child stopped, "Not now", back
  after a visibility change, "Home" and "Ask another question" count as "not now", no takeover while typing or checking,
  the 30-second check, gone once the last page is reached even with skipped pages, books finished before Version 10
  never shown, none on the teacher's or an unset tablet, a Home redraw keeps typed words); the marker (set at first
  acceptance, kept by `validBook`, absent on older books); the waiting line;
  the reader (no mode buttons, More menu or title bar; the speaker starts on, toggles, is remembered across a reload,
  is hidden with no voice; voice on reads and never turns pages; a tapped word is said); the strip (the cast, named
  props, labels and glow item above the strip at the four sizes; a 100-word page fits within 45% and scrolls; no text
  cut); lessons (new books: no label or box; older books: fact after the words); page 11 shows the answer; page 12
  shows `wonder_prompt` and the two buttons; the goodbye (name, idea, library line, back to Home by itself); no "Pip is
  pretend", "What did you find out", "Note for the family", "Lesson 1" or "Read with me" anywhere on a child's screens;
  the book prompt's new rules; the fact check's items; the keepsake's look; the name never reaching the AI (existing).
- `node tests/tools/fonts-check.js wonder-companion/index.html` prints `FONTS PASS`.
- The screening code is byte-identical and its counts unchanged.
- Screenshots of every new screen at 1280×800 and 390×844, light and dark, looked at by the orchestrator (PASS does
  not judge looks).
- Not testable outside Claude: a live AI book in the new shape, Claude's voice, the device voice on a real iPhone or
  iPad, the glow and touch on a real tablet. Say so.

## Calls made by the orchestrator (for the user to check)
- Keepsake copies follow the new look.
- Older books keep their lessons by showing the fact sentence after the page's words.
- The speaker setting is kept on the tablet, starts on, and is hidden when the tablet has no voice.
- "Hear it again" and "Slow voice" go with the "More" menu (tap a word, or turn back a page, to hear again).
- "Home" from inside a book counts as "not now"; reaching the last page ends the full-screen book even if pages were
  skipped; a book that arrives while the child is typing waits for the next Home.
- The teacher's check shows the What-if question and the away-from-the-screen idea.
- The footer line goes from every screen.
- `at_home` is now a short "You could …" invitation; the answer opens warmly.
- A half-read book still fills the screen until its end is reached; books already finished before Version 10 never do.
- The typing guard covers every redraw of Home, and a redraw keeps the words in the question box.

## Left to the builder
The CSS and layout; how each scene fills the screen and keeps its cast above the strip (placement, cropping, focal
point); the marker's and the storage key's names; whether page dots stay tappable (each at least 44 px) or become a
plain indicator; the stand-in What-if text; how the 30-second check is wired; task order and test part names.
