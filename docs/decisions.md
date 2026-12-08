# Decisions

Each entry gives the date, the decision and the reason.

- 2026-11-27: The AI never states the answer. Each chapter hides one true clue, and the child
  explains the answer at the end. Reason: the vision is about curiosity, not answers.
  *Replaced 2026-11-27 (same day): the book now answers the question, see below.*
- 2026-11-27: The whole story is written in one AI call, then played in the page. Reason: a call
  takes up to a minute, too long for a young child to wait at every choice.
- 2026-11-27: The teacher check comes before the adventure and lists the facts behind each clue.
  Reason: the vision says the teacher checks facts, materials and the aim first.
  *Replaced 2026-11-29: the check now happens on the teacher's own tablet, on the book's lessons,
  answer and recap, with an AI fact check beside it (see the 2026-11-30 entry below).*
- 2026-11-27: "Watermark" was read as watercolour, drawn as SVG with displacement filters and a
  paper texture. Reason: this keeps the page self-contained, with no image files.
- 2026-11-27: A sample story ships inside the page. Reason: the page must work, and be testable,
  where live AI isn't available.
- 2026-11-27: AI text is set only with textContent, and villain colours must match a hex pattern.
  Reason: AI output is untrusted.
- 2026-11-27: Story schema v2 replaces "one clue, retry until right". Each chapter has two clues
  of different kinds to find, plus a third revealed by the consequence of the child's choice
  (the Three Clue Rule). Every choice is acted out and the story always moves on (branch and
  bottleneck). Reason: docs/storytelling.md; choices must visibly matter and setbacks must teach.
- 2026-11-27: Chapters follow Kishotenketsu beats (ki, sho, ten, ketsu) with Story Spine
  "because of that" bridges between them; chapter 3 is the twist or low point. Reason: research.
- 2026-11-27: State: villain power starts at 3 (range 0-5; wise -1, risky 0, silly +1), hearts
  start at 3 and never go below 1. Ending after chapter 4: triumph if power <= 1, second_try if
  >= 4, else muddle. Endings depend on choices only, not on how many clues were found; the
  research suggested clues should count too. Revisit after real use.
- 2026-11-27: Delayed consequences: an item gained by a wise choice can unlock a later choice,
  and the villain can steal it. Every ending offers "Try a different path" on the same story.
- 2026-11-27: **Change of direction: animated storybook, not interactive adventure.** The child
  reads a 12-page picture book; Pip makes the choices inside the story. Reason: user request.
  The earlier research is kept and reused (docs/storybook.md section 6).
  *Changed in part 2026-11-29: the child's own avatar is now the hero and Pip is the sidekick.*
- 2026-11-27: **The book now answers the question**, through three lessons and a plain answer
  page. This supersedes "the AI never states the answer". Reason: user request.
- 2026-11-27: **One ending, triumph**, after a try-fail-try-fail-succeed arc (page 7 low, page 9
  triumph). Supersedes the three endings. Reason: user request; docs/storybook.md 7a.
- 2026-11-27: **No hotspots, games or tapping on pictures**; tapping a word in the text to hear it
  is the only tap. Reason: Takacs, Swart & Bus 2015 (docs/storybook.md section 2).
- 2026-11-27: **Real animals and objects are drawn realistically and never talk**; only Pip, the
  villain and the robot helper are fantastical. Page 11 is a realistic diagram with no Pip.
  Reason: Ganea et al. 2014 on anthropomorphism and fact learning (docs/storybook.md section 4).
- 2026-11-27: **Books are saved per child**: to the viewer's private `db` space
  (`data/users/<id>`) when signed in at Contributor level or above, otherwise to the tablet's
  localStorage with a visible note. Reason: "the child is free to revisit the book on their own
  tablet". Open question: how children will sign in on school tablets.
  *Replaced 2026-11-29: children have no accounts. Books live in teacher-only storage under
  `shelves/<child id>/books`; the tablet's browser keeps no books.*
- 2026-11-28: **Sensitive questions are screened in two tiers** (user decision). Risk of harm:
  no book, a kind message to the child, an urgent alert to staff. Sensitive topic: the book is
  held until a teacher has talked with the child and chooses to release a gentle version or not.
  The screening is a local check plus an AI classifier; the AI can raise a tier but never lower
  the local result. It supports, and never replaces, the school's safeguarding procedure and DSL.
- 2026-11-28: **Alerts go to a teacher inbox inside the page** (user decision). Editors and the
  owner are teachers; children are Contributors. Children write only their own flags
  (`flags/<uid>`), teachers read and handle all of them.
  *Replaced 2026-11-29: the inbox stays, but children have no accounts; every tablet uses a
  teacher's account, the inbox shows only on the teacher's tablet, and flags are keyed by child id
  (`flags/<child id>`).*
- 2026-11-28: **Personal details are scrubbed** from anything a child types or says before it is
  sent to the AI, shown or saved. The child's name is never asked for or stored.
  *Replaced in part 2026-11-29: first names are now stored, in teacher-only storage, and are never
  sent to the AI. Scrubbing of personal details is unchanged.*
- 2026-11-28: **A signed-in teacher approves every AI-written book from the teacher inbox**
  before a child can read it (user decision). Children's new books wait on their shelf as
  "Waiting for your teacher to check". Reason: on a shared tablet a child could approve their
  own book and skip the fact check. Safety alerts always sort above books to check.
  *Changed 2026-11-29: approval happens only on the teacher's tablet, and a waiting book shows in
  the child's library as "With your teacher". The teacher approval itself is unchanged.*
- 2026-11-28: **No book unless both safety checks pass**: the local check says safe and the AI
  classifier returned safe. If the AI check fails, the child is asked to try again (fail
  closed). A locally flagged question sends its alert straight away, without waiting for the AI.
- 2026-11-28: **The local safety check is a wide net with simple rules and no exemptions**
  (user decision). Urgent (risk) comes only from a short list of explicit phrases. Any question
  with a person word and a worry word (including close misspellings) is held for a teacher chat.
  Nothing lowers a tier. Reason: four review rounds showed that every exemption added to cut
  false alarms opened a way to hide a real disclosure. Accepts more teacher chats (about 1 in 6
  family questions in testing). The AI check and teacher approval of every book stay the main
  protection; a teacher-only "Try the safety check" panel lets the DSL test them.
- 2026-11-28: **Every question a child asks is read by a teacher.** Flagged questions arrive as
  safety alerts; questions that pass both checks arrive as books to check (the teacher reads the
  question before approving); questions the AI couldn't check arrive as "questions to read".
  The local check decides urgency, not whether a human sees the question. Reason: five rounds of
  held-out testing showed a word list misses many disclosures phrased in ordinary words (the
  latest fresh set: 12 of 20 held, 8 marked safe), while teacher reading catches what words miss.
  Urgent (risk) is kept narrow to avoid alert fatigue.
- 2026-11-29: **Fonts are built into the page** (user decision). Andika, Fredoka and Atkinson
  Hyperlegible (Fontsource 5.3.0, SIL Open Font License 1.1) are embedded as woff2, latin and
  latin-ext. Reason: loading them from Google sent each child's IP address to Google. The page
  now makes no outside requests. It grew from 335,599 to 756,512 bytes.
- 2026-11-29: **"Watermark" is watercolour** (confirmed by the user).
- 2026-11-29: **Research is approved in advance** (user). No need to ask before researching. The
  `wonder-companion` cloud environment allows gov.uk, ICO, NSPCC, Childline, IRMS and journal sites.
- 2026-11-29: **Teacher-led use on claude.ai for now; a school-run version on the Claude API later**
  (user decision). Reason: claude.ai is for adults (Anthropic's consumer terms: at least 18), while
  Anthropic allows organisations to build products for children on its API with safeguards. Tablets
  use a teacher's sign-in and each child taps their own picture; children never sign in. The
  school confirms with Anthropic before children use it. Design: `docs/tablets-and-setup.md`
  (approved by the user 2026-11-29 after two mockup rounds).
  *Changed 2026-11-29: "each child taps their own picture" was dropped; each tablet is set once to
  one child and opens on their Home.*
- 2026-11-29: **Sensitive topics are chosen by the school; harm and disclosure checks are locked
  on** (user decision). An unticked topic still gets a book that a teacher checks first, so every
  question still reaches a teacher.
- 2026-11-29: **Childline: our recommendation applies until a teacher approves or changes it**
  (user decision): ages 7–11 see "0800 1111", ages 4–6 don't.
- 2026-11-29: **Keeping data** (user decision): sensitive data is deleted at the end of the school
  year; a child's books are deleted only after the child has been given a copy of their books to
  keep and reflect on.
- 2026-11-29: **Page positions are saved at most every 2 seconds, even when a change arrives
  during a save.** Reason: a change made while a save was running was written about 80 ms later.
  The race predated the fonts; the heavier page made the smoke test hit it.
- 2026-12-01: **The AI never sees a first name from the school's records.** Before text goes to the
  safety check, the book prompt or the fact check, only the hero is `[HERO]` (this tablet's child; in
  the teacher's fact check and assistant, the child the book is for). Every other child's first name
  becomes "my friend", and on the teacher's own tablet every name is "my friend". Matching ignores
  capitals, accents and the style of apostrophe. The local check still reads the words as typed, the
  teacher's alert, book and question to read hold the scrubbed words, and the AI can only raise a tier.
  Reason: "Why is Ben sad?" on Zoë's tablet must not read as a question about Zoë. A child whose name
  is also a common word ("Rose") gets "my friend" or `[HERO]` in that place: privacy wins over meaning.
- 2026-12-01: **Cancel during the AI check files the words.** On a child's tablet the words go to a
  teacher as a question to read (or "Topic name to read") with reason "cancelled"; the teacher's own
  try-out files nothing.
- 2026-12-01: **A child cannot delete a book** (the per-book Delete is gone from the child's
  library; the teacher's own try-out keeps it). Confirmed by the user on 2026-12-01: "The child
  shouldn't have a delete button." Books go only after a keepsake copy ("Given to the
  child") or by "Delete without a copy" behind the PIN. "Given to the child" refuses while an approved
  (or released gentle) book has not reached the child's shelf, because the copy is made from the
  shelf and cannot hold it; the teacher opens the child's tablet once and makes the copy again.
  "Delete without a copy" deletes everything: every shelf book, and the approved review documents the
  child's tablet never took (the whole `reviews/<id>/items/<id>` document, so the mark that a teacher
  read it goes too), and it clears a released gentle version that was never delivered. The alert, its
  note, pending books and questions to read are never touched. The user was asked about this on
  2026-12-01 and had not yet answered; it follows their rule "books are deleted only after a copy is
  given". Cost if wrong: put the button back.
- 2026-12-01: **"Make my book" and "Start a topic" stop waiting after 10 seconds (4 under `#fast`)
  for the capabilities and the school's records**, and then tell the child to find a grown-up.
- 2026-11-29: **One tablet per child, every tablet signed in with a teacher's account** (user:
  approach A in `docs/tablets-and-setup.md`). Reason: least admin; children never use an adult
  account. All storage is one admin-only rule. Cost: the page cannot tell a child's tablet from the
  teacher's by account, so the teacher PIN is a gate in the page, not a lock (see known-issues).
- 2026-11-29: **The teacher PIN (4-6 digits) guards set-up and changing a tablet.** Only a salted
  hash is stored; 5 wrong tries lock the box for 5 minutes. There is no separate PIN for the safety
  lead. On a child's tablet the way in is pressing and holding the child's name for 3 seconds. Reason:
  it keeps the child's Home clean and still follows the design.
- 2026-11-29: **The very first PIN may be set without one only on a truly empty school.** Allowed
  only if the settings read fine and hold no PIN, there are no children, and the browser can hash.
  Anything unreadable or odd keeps the screens locked. Reason: no teacher screen without a PIN (an
  anti-goal in the design). Cost: a fresh school may set the PIN on the first tablet before adding a
  second.
- 2026-11-29: **The set-up screen shows three ticks for a new tablet: saving works, read-aloud and
  voice typing**, each with a one-line fix for a cross. Reason: the design asks for all three.
- 2026-11-29: **The child's avatar is the hero and Pip is the sidekick; stored books say `[HERO]`.**
  The page puts the first name in when it shows the book, so the AI never gets the name or the
  avatar's looks. The maker follows the approved mockup (skin, hair, hair colour, glasses, coat,
  what I carry; no face shape). Books always show the child's current avatar. Old v7 books without
  `[HERO]` are dropped (no school used v7).
- 2026-11-29: **Home is minimal**: the name, the avatar, the question box ("What are you curious
  about today?"), "Make my book", "My library" (with a count of new books) and a small "Tell a
  grown-up". No age picker, no suggested questions. Peeking characters take turns from different
  edges. Real animals only do what real animals do (a squirrel's tail flick stays: real squirrels
  do it); everyday objects with eyes may show wonder. Under reduced motion Pip stays still.
- 2026-11-29: **Subjects come from a fixed list; the AI picks one and the page falls back to "Other
  wonders".** The library has "My topics" first, then a shelf per subject. A child's own topic makes
  the next book build on the earlier books' titles and lessons, and nothing about the child.
- 2026-11-29: **With no sensitive topic ticked, the topic holds go but the harm checks stay.** The
  "person word plus worry word" net and the urgent phrases always run, so "Why do people die?" still
  stops (it has a person word and a worry word); the "unticked is safe" case is a question with no
  such words, such as a hamster dying. The AI prompt lists only ticked topics. Unreadable settings
  count every topic as ticked.
- 2026-11-30: **Topic names are screened like questions, and every one that passes goes to a
  teacher as a "Topic name to read".** The local word check lets some worrying phrases through
  (known-issues), and a topic name might otherwise reach a teacher only with its first book. Cost:
  one tap per topic for the teacher.
- 2026-11-30: **Shelves keep the same size with a fixed height; books inside scroll sideways.**
  The user wanted equal shelves. Cost: books past the edge need a swipe.
- 2026-11-30: **The teacher sees each book with an AI fact check, and only the teacher approves.**
  Each fact is "Looks right", "Check this" or "Looks wrong", with a reason, a page link and a fix.
  A fact the AI cannot judge is "Check this", never "Looks right". Approve and "Not this one" both
  have Undo for a short time, and Undo really takes the book back (even from a child's shelf).
  "Recorded in our safeguarding system" is kept in the teacher-only notes.
- 2026-11-30: **Saves are never lost while another save is running.** A change that arrives during a
  save is written after it finishes. Reason: the "resuming" test failed now and then under load from
  an older race.
- 2026-11-30: **The smoke test runs its parts in 3 worker processes by default.** A full run fell
  from about 10 minutes to about 4-6. A failure or crash in any worker fails the run (checked by
  forcing a failure and killing a worker). `SMOKE_JOBS=1` restores one-by-one.
- 2026-12-01: **Year-end sweep rules.** It runs on the teacher's tablet after the end-of-year date.
  It deletes only handled items (and their notes), and an alert only once it is marked "Recorded in
  our safeguarding system". It keeps anything no teacher has handled, and approved books the child's
  tablet has not taken. If no sweep has ever run, the first date counts from the earliest child
  record, so a school that starts in October is not swept in December. It never deletes shelf books.
- 2026-12-01: **Keepsake copies.** One `.html` file per child, no script, no typed question, no
  held question, note or alert; a gentle version released after a held question starts unticked. The
  inbox offers them from 1 July until the end-of-year date plus 60 days (they stay available in
  Set-up all year, including for a child who has left). Reason: the user's minimal-admin rule and
  the design's "from 1 July"; with no end date the inbox would be cluttered for ever. The page asks
  for the `downloads` capability at start-up; the teacher is asked for consent at the first save. The
  save call is `save({filename, data})` (checked against `downloads.d.ts`).
- 2026-12-01 (superseded by Version 10, 2026-12-04: the reflection and family note were removed): **The child's reflection is optional and not screened.** It is scrubbed of personal
  details, not stored, not sent to the AI and never reaches a teacher; it only goes into the family
  note the child copies. By design (the question was already read by a teacher); documented in
  `docs/safety.md`.
- 2026-12-01: **A Wonder Journey report for parents' evening (user).** On the teacher's tablet, one report
  per child, shown to the family with the child there, and an optional copy file the teacher emails or prints.
  It shows where the child's imagination went: their book covers with their own questions, a few lessons,
  a paragraph the AI writes, things to try at home and places to visit. The AI writes; the teacher reads,
  takes out or edits anything and presses Looks good; only a checked report can be shown or saved. Design:
  `docs/superpowers/specs/2026-12-01-child-journey-report-design.md`.
- 2026-12-01: **No grown-up paths or jobs in reports (user).** Pointing children at jobs now "could
  restrict them"; that comes much later.
- 2026-12-01: **The report shows the child's own questions (user).** Unlike the keepsake copy, which still
  leaves typed questions out. Other children's names in a question or topic name show as "my friend".
- 2026-12-01: **Books on sensitive topics the school lets through are left to the teacher's read (user).**
  Every book starts ticked except gentle versions; no screening change.
- 2026-12-01: **A book that arrives after a report was made starts unticked ("New since this report").**
  A family only sees what a teacher has seen in the report. Cost: one tap per new book.
- 2026-12-01: **Leaving a shown report needs the teacher PIN, even after a reload.** The tablet keeps only
  `wonder-showing` = "1" in its browser storage (no name, no id); after a reload and the PIN the teacher
  lands on the Reports list. Show is disabled until a teacher PIN exists.
- 2026-12-01: **The school year's start and end dates are set in Set-up as DD/MM/YYYY (user).** Defaults
  01/09 to 31/08; an end before the start, more than 13 months later, or before today is refused. Reports
  count books from the start date; the sweep runs from the day after the end date.
- 2026-12-01: **Swept years are recorded by date (`lastSweepEnd`), and a year is never skipped.** If Set-up
  moves the end more than 92 days later while the year is not yet swept (a new year set early, or a
  "correction" that would dodge the sweep), the old end is kept as `pendingSweepEnd` and still swept on
  time. Smaller moves later just change the date, so a same-year correction never sweeps early. Settings
  from the earlier build are pinned once, from `lastSweep` + 1 (or the earliest child's year). Earlier
  ruling "refuse next year's dates until swept" was dropped: it blocked a new school setting up in August.
- 2026-12-01: **The sweep now also deletes every report**, and "Given to the child", "Delete without a copy"
  and a child leaving delete that child's report. A report delete that fails can be retried from the keep
  row; a report-only delete touches nothing else.
- 2026-12-01: **The school's town or area is checked on its own** (letters and simple punctuation only), not
  with the question scrubber, which would turn "Milton Keynes" into "[name]". Blank means places are
  suggested as kinds of places, never named.
- 2026-12-02: **Version 9 before the bigger changes** (user: "Yes, with device voice"): the lesson-box fix, a Refresh
  button and the device voice, published so live testing can carry on. Then the child's screens, then worries about
  home (user: "Child's screens first").
- 2026-12-02: **A Refresh button instead of the "New items have arrived" bar** (the user asked for "a refresh button on
  the teachers tablet"). New items are counted by item, not by total, so one item handled elsewhere and one arriving
  still shows "Refresh (1 new)". Pressing it redraws the lists in place; any failed read keeps the screen as it was
  and says so, so a refresh never shows an emptier inbox than the truth.
- 2026-12-02: **The tablet's own voice when Claude's isn't there**, on-device voices only (`localService === true`,
  `en-GB` first). Network voices are ruled out: some browsers send the text to an outside service, and the text holds
  the child's name. Claude's `tts`, when present, always wins.
- 2026-12-02: **The teacher's fact-check styles are scoped to `#factList`** rather than renamed (the smaller change);
  new class names should be prefixed or scoped to their own container.
- 2026-12-02: **This build is the middle age range** (user's notes). The three age ranges (youngest: pure imagination,
  no facts, always positive; middle: lessons inside fiction and non-fiction stories, positive and negative aspects with
  positive outcomes; oldest: deeper lessons, AI simulations and challenges) are for the school-run version later.
- 2026-12-03: **The pulsing button in the middle of the child's screen is the cover of an approved book**; the child
  taps it to open the book (user). The details (how often the tablet checks, several books, half-read books) are
  proposals awaiting the user's answer.
- 2026-12-04: **One app whose level follows the child, not three apps by age** (user: "the app should be more
  flexible and adapt to the level of the child as and when they are ready"). The three age ranges become steps on a
  dial; several signs of readiness; the app suggests, the teacher confirms every move up once criteria are met; the
  level is never shown to the child or family (same as the report's no-labels rule); per-interest levels later.
  For the school-run version; Version 10 stays the middle range.
- 2026-12-04: **Version 10 child's screens, decided so far:** the glowing cover replaces the question screen once a
  book is approved; 30-second background checks that never move the screen while someone is typing or reading;
  option C for reading; lessons as one short story line in the subtitles with a gentle marker. Details in progress.md.
- 2026-12-05: **Version 10 build calls** (from the review): a waiting cover counts as finished once the
  child reaches the last page (stored `lastPage`), not only when every page was seen; no Home redraw
  while dictation is listening; a tapped "I wonder" question is kept in memory if another cover is
  waiting; keyboard focus on an inbox row counts as busy; the teacher's book check lists the "I wonder"
  questions, since a child reads them; the lesson `line` is shown with its fact in the check and in the
  AI fact check. Page turns are capped at about half a second because the full-screen painting is heavy.
- 2026-12-05: **The "I wonder" screen has a Back button** to the recap (the engineer's addition, kept).
- 2026-12-05: **Future versions: learning by conversation too** (user: "the evolution of the app will be as
  dynamic as the person when giving lessons. They can ask questions and have a conversation too which is another
  way to learn"). Recorded for the school-run version; not part of the current build.
- 2026-12-05: **The page footer sentence is removed** (user: it cleans the screen for the children). It read
  "The facts are real, and a teacher checks them before a child reads. Each book answers the question through
  three lessons."
- 2026-12-05: **"My library" at the top of Home** (user: "make the library button more obvious and move it to the
  top section", placement left to Claude): a solid teal button beside "Tell a grown-up" in the header row; below
  the question box only "Make my book" and the waiting line remain. Not on the glowing-cover screen.
- 2026-12-08: **A more natural read-aloud voice** (user: "Is there space in the programme where i can slot in a
  more realistic voice over?"; chose "A now + C later"). Now: when Claude's voice isn't offered (phone apps,
  Safari), the tablet's own voice prefers a downloaded "Premium" then "Enhanced" voice, still on-device only and
  `en-GB` first. Later: a professional storyteller voice service in the school-run version (school's server, DPIA,
  no child's name sent). Not in this version: the page makes no outside requests, to keep children's data in.
- 2026-12-08: **Set-up's "This tablet" names update at once** when children are added or removed (user found a new
  child missing from "Who is this tablet for?" until Set-up was reopened).
- 2026-12-08: **A "Class" button on the teacher's inbox** (user: "adding an option for the teacher to add and remove
  students after the set up will be useful"; chose the recommended Class button). It opens Set-up's own class part
  alone ("Your class": add, age range, Books, Remove), without the town, safety, PIN or "This tablet" parts, behind
  the same guard as Set-up. One copy of the class code, not two.
- 2026-12-08: **A tablet waiting to be set up re-reads the class list** every 30 seconds and when its screen comes
  back (found while fixing the "This tablet" names: names added on another tablet only appeared after a reload). It
  redraws only when the names changed, and never while the PIN box is open or a pick is under way.
