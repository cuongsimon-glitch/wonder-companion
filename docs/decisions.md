# Decisions

Each entry gives the date, the decision and the reason.

- 2026-11-27: The AI never states the answer. Each chapter hides one true clue, and the child
  explains the answer at the end. Reason: the vision is about curiosity, not answers.
- 2026-11-27: The whole story is written in one AI call, then played in the page. Reason: a call
  takes up to a minute, too long for a young child to wait at every choice.
- 2026-11-27: The teacher check comes before the adventure and lists the facts behind each clue.
  Reason: the vision says the teacher checks facts, materials and the aim first.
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
- 2026-11-28: **Sensitive questions are screened in two tiers** (user decision). Risk of harm:
  no book, a kind message to the child, an urgent alert to staff. Sensitive topic: the book is
  held until a teacher has talked with the child and chooses to release a gentle version or not.
  The screening is a local check plus an AI classifier; the AI can raise a tier but never lower
  the local result. It supports, and never replaces, the school's safeguarding procedure and DSL.
- 2026-11-28: **Alerts go to a teacher inbox inside the page** (user decision). Editors and the
  owner are teachers; children are Contributors. Children write only their own flags
  (`flags/<uid>`), teachers read and handle all of them.
- 2026-11-28: **Personal details are scrubbed** from anything a child types or says before it is
  sent to the AI, shown or saved. The child's name is never asked for or stored.
- 2026-11-28: **A signed-in teacher approves every AI-written book from the teacher inbox**
  before a child can read it (user decision). Children's new books wait on their shelf as
  "Waiting for your teacher to check". Reason: on a shared tablet a child could approve their
  own book and skip the fact check. Safety alerts always sort above books to check.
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
  (awaiting the user's approval).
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
- 2026-12-01: **The AI never sees a first name from the school's records.** `aiClassify` and the
  book prompt turn every child's first name (and this tablet's child) into `[HERO]` with
  `maskNames`; the local check still reads the words as typed, the teacher's alert, book and
  question to read hold the scrubbed words, and the AI can only raise a tier. A child whose name is
  also a common word ("Rose") gets a book question with `[HERO]` in that place.
- 2026-12-01: **Cancel during the AI check files the words.** On a child's tablet the words go to a
  teacher as a question to read (or "Topic name to read") with reason "cancelled"; the teacher's own
  try-out files nothing.
- 2026-12-01: **A child cannot delete a book.** Books go only after a keepsake copy, or by "Delete
  without a copy" behind the PIN. Both also remove approved books the child's tablet never took, and
  empty the book of a released gentle version that was never delivered (the alert itself stays).
- 2026-12-01: **"Make my book" and "Start a topic" stop waiting after 10 seconds (4 under `#fast`)
  for the capabilities and the school's records**, and then tell the child to find a grown-up.
- 2026-12-01: **For the AI, only the hero is `[HERO]`; every other child's first name is "my friend".**
  The hero is this tablet's child, or, in the teacher's fact check and assistant, the child the book
  is for. On the teacher's own tablet every name is "my friend". Reason: "Why is Ben sad?" on Zoë's
  tablet must not read as a question about Zoë.
- 2026-12-01: **"Given to the child" refuses while an approved or released book has not reached the
  child's shelf** (the copy is made from the shelf and cannot hold it), and the teacher is told to open
  the child's tablet once and make the copy again. "Delete without a copy" still deletes everything.

