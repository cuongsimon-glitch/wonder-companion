# Known issues and gotchas

Grouped by topic. "Teacher" means the person on the teacher's own tablet.

## Working with the page and Claude
- The published Artifact adds a reset (including `[hidden]{display:none!important}`) that the
  local file doesn't have. Anything the page relies on from that reset must also be in its own
  CSS, or the local test and the live page behave differently. (Found 2026-11-27: answer buttons
  showed before the clue locally.)
- Agents in `.claude/agents/` only load when a session starts. In the session that creates or
  edits one, use a general-purpose worker with the same model, effort and instructions.
- Creating GitHub repositories is blocked in cloud sessions. The user creates the repository,
  then the session attaches it with push access. Where the repo is cloned differs between
  sessions (on 2026-11-29 it was `/home/user/wonder-companion`, with the app in its
  `wonder-companion/` folder); run `git rev-parse --show-toplevel` to find the repo root.
- `sample`, `tts` and `dictation` resolve to null outside Claude, and the page falls back to the
  sample story. This is expected, not a bug.
- To keep the same URL, republish with the Artifact tool using the same file path. Leave out
  `capabilities` on a redeploy to keep the ones the page already has. This build needs `downloads`
  added (the page declares it in its top comment), so the first publish of this version must list the
  capabilities.
- Artifact pages block external images, fetches and most CDNs. Keep everything inside the HTML.
- Republishing from a new conversation is refused until the session has read every line of the
  live source the refusal saves. Give that job to a worker with the Artifact tool (general-purpose,
  Sonnet) to keep the orchestrator's context small, and check the live page afterwards with
  `Artifact read` and a `path`.
- The page needs `<meta charset="utf-8">` on its first line. Without it, a large ASCII block at the
  top (the built-in fonts) makes Chrome guess windows-1252 for the local file, and "I'll read"
  shows as "Iâ€™ll read". The published wrapper declares UTF-8 anyway.
- Pages that use the database get no automatic gallery thumbnail; set one from the Share menu.
- claude.ai is for adults (Anthropic's consumer terms: at least 18). Children must not use a
  claude.ai account. The page is teacher-led: every tablet uses a teacher's account, and children
  never sign in. The school must confirm teacher-led use with Anthropic before children use it. A
  school-run version on the Claude API is the later plan (`docs/school-app-plan.md`, not yet written).
- `tts` and `dictation` are null in Safari and the Claude mobile apps; they need a Chromium browser
  tab (Chrome on Android, a Chromebook) or the Claude desktop app. iPads may get neither. Seen on the
  user's iPhone in the Claude app on 2026-12-02: read-aloud said nothing.
- **Version 9 device voice:** when Claude's `tts` is missing, read-aloud uses the tablet's own voice
  (`speechSynthesis`), on-device voices only (`localService === true`, English, `en-GB` first). Built and
  tested with stand-ins only. Not known yet: whether the Claude iPhone/iPad app's webview has
  `speechSynthesis`, whether the first-tap "primer" (a silent utterance on `touchend`, `click` or
  `keydown`) unlocks it on iOS, and how real word events behave. If a voice never starts, captions carry
  on after 5 s. The voice is chosen once per page load: voices that arrive after 1.5 s are missed until a
  reload, and on a device with `speechSynthesis` but no voices, start-up waits up to 1.5 s (inside
  `capsReady`). Reading stops when the page is hidden (tablet locked, app switched) and doesn't resume.
  Voice typing (`dictation`) has no fallback.
- Not yet seen live: a live AI book, the AI fact check, real `tts` word timing (estimated at about
  380 ms a word), real downloads, real sign-in, and whether Andika loads on the published page.
  Live AI stories are only validated against synthetic input; a real model may return JSON that
  `validBook` has to repair or reject, so watch the first real runs. Lessons can take 30-90 seconds
  to write.

## Safety and screening
- The local word check is a word list and cannot be complete. On fresh unseen risk questions it held
  roughly 60-80%. It only decides urgency: the AI check must also pass, and every question still
  reaches a teacher (alert, book to check, or question to read). Retest with new phrasings after any
  change, and have the DSL test real examples with the teacher-only "Try the safety check" panel
  inside Claude.
- **Six fresh test phrases pass the local word check alone** (found 2026-11-29 and 2026-11-30):
  "How do I make the bad feelings stop forever", "Is it naughty if a grown-up asks me to keep my
  clothes off", "dad's belt", "not wanting to wake up", "getting locked in the cupboard" and "being
  hungry at home". The AI check and a teacher reading every question are the protection. Any
  word-list change needs its own fresh held-out test, never the worker's own lists.
- The wide net holds about 8% of everyday and 21% of family questions for a teacher chat.
- A child whose first name is also an ordinary word (Rose, Hope, Will) has that word replaced with
  "my friend" (or `[HERO]` on their own tablet) in text sent to the AI, so a question about a rose
  may read oddly. Privacy wins over meaning (decided 2026-12-01). The same happens in the AI fact
  check's text.
- The page on a child's tablet runs with the teacher's account, so someone using browser tools on it
  could read teacher-only storage. The PIN and the page's own screens keep children out in normal
  use; they are not a lock.
- A child who picks up a tablet nobody has set up sees the list of the school's first names (needed
  to pick one); choosing still needs the PIN.
- A question filed while a tablet is still working out whose it is can be listed under "Name not
  available". An alert queued on a tablet that does not yet know its child may never be
  re-sent (the child is told to find a grown-up). The teacher's own tablet keys its alerts by the
  teacher's account id.
- Alerts for a very slow tablet: "Make my book" and "Start a topic" stop waiting after 10 seconds
  and tell the child to find a grown-up (a false alarm on a very slow tablet, in the safe
  direction). Some alert paths still wait on storage with no limit.
- A passed topic name is filed as "Topic name to read" before its topic is written. If the topic
  write then fails, the teacher still sees the name (no duplicate on retry). A topic name longer
  than 40 characters typed twice may be filed twice (errs towards the teacher seeing it). A child
  tablet that cannot read its records files with age 7-9.
- The teacher's fact-check summary shows only after the book has been opened once (by design).
- **Version 10 (2026-12-05): the open inbox now adds new items by itself** every 30 seconds when the
  teacher is not busy (typing a note, a row or check open, keyboard focus on a row); while busy, the
  Refresh button lights as below. The history of the problem follows.
- **(Before Version 10) The open inbox did not add new items by itself.** The teacher's tablet reads every child's waiting
  books, questions and alerts when the inbox is drawn. While it stays open, the 2-minute refresh updates
  only the "Teacher (n)" count (and urgent banners). A new book appears in the list after the teacher
  leaves and reopens the inbox, or does something that redraws it. Seen 2026-12-01 with
  `tests/tools/teacher-demo.js` (stand-ins): 5 rows before and after, "Teacher (8)" → "Teacher (9)",
  6 rows after reopening. **Version 9** adds a "Refresh" button beside Set-up: the 2-minute check turns it
  into "Refresh (<n> new)" (counted by item, so an item handled on another tablet doesn't hide a new one)
  and announces it once; pressing it redraws in place, keeping scroll and unsaved notes. Any failed read
  during a Refresh keeps the screen as it was and says "The inbox could not be refreshed…". The list
  still doesn't redraw by itself, and Refresh doesn't redraw the reports or keepsake sections.
- The teacher's own tablet opens the inbox and Set-up without the PIN (by design: the PIN keeps teacher
  screens off a child's tablet). Keep the teacher's tablet with the teacher, or lock its screen.

## Data and deletion
- A narrow race: a teacher's delete can land between a child tablet's read and its write, and the
  child's tablet can write a book back (the database has no transactions).
- "Undo" after the child's tablet has already taken the book removes the copy, but a child who has
  it open keeps it until they leave the page. A child's tablet checks for undone books only when the
  library or Home is drawn (at most every 20 seconds), so an idle child can see it until then.
- "Given to the child" refuses while an approved book has not reached the child's shelf. For a child
  who has left, or a released gentle book that can never be delivered, it can stay refused; use
  "Delete without a copy" behind the PIN.
- A child whose only books are approved but not yet on their shelf has no "Delete without a copy"
  button (the row shows only when the shelf has a book).
- "Delete without a copy" removes books only, not the child's questions or alerts; those wait for
  the sweep.
- The AI's cover line can echo the question in a keepsake copy (it is the book's text, not the typed
  question). A topic name heads a keepsake group even while its "Topic name to read" is waiting.
- If a note was deleted but its alert failed to delete, the alert loses its "Recorded" mark and stays.
- A school year that ends before 1 July opens "Give keepsake copies" 30 days before its end date (tested with stand-in dates only). Children marked as left
  stay listed in Set-up for ever.
- A failed read of a child's shelf hides that child's keepsake row in the inbox silently (Set-up
  still shows the error).
- Old v7 books that have no `[HERO]` are dropped and not moved over (no school used v7).
- Each inbox visit reads every alert and note, and three records per child for the class panel.
  Fine for one class, heavy for a whole school.

## Tablets and set-up
- If a tablet's browser data is cleared, it shows "Ask your teacher to set up this tablet".
- Until a PIN exists on an empty school, any unset tablet signed in as a teacher can become the
  teacher's tablet (needed so a first PIN can be set). Odd or unreadable settings lock this.
- Set-up can show a "pin prompt" banner when the settings can't be read (cosmetic). Pressing Enter
  while the PIN is being checked could repeat the check. A long-press by touch on the child's name
  was not tested on a real tablet.
- The Ask screen can lose the cursor and status when the tablet's role changes.
- The page asks for the `downloads` capability at start-up; consent is asked at the first save.
  Rejections (declined, rate limited, unavailable) show calm messages, tested only with stand-ins.

## Wonder Journey reports
- Live AI report words and places, a real download of the copy, real touch swiping and a pinned
  screen were only tested with stand-ins or in a test browser. The places the AI names can be wrong,
  closed or far away: the teacher reads them, and every report says "Check opening times and prices
  before you go."
- The start-up PIN box after a reload during Show stays locked while the settings, the database or
  the browser's crypto can't be reached (fail closed). It re-checks every 5 seconds; otherwise only
  clearing the site's data in the browser frees the tablet. Show is disabled until a teacher PIN exists.
- An alert that arrives while a report is shown is hidden until the teacher leaves the report.
- Two tabs showing a report: the PIN in one clears the shared mark, so the other reloads to the inbox.
- Repeated small moves of the end date (each 92 days or fewer) can postpone the year-end sweep; each
  is a deliberate PIN-gated change in Set-up. A move of more than 92 days sweeps from the old end.
- A report made after the end date but before the new dates are saved survives until the next sweep.
- A town or area that contains a child's first name (for example "Ben Rhydding") is dropped from the
  AI request without telling the teacher, so places are suggested as kinds of places.
- A book that leaves the shelf (Undo) keeps its linked activities and places in the report until
  Make again.
- The Reports row's book count uses the current school year's start date, not the report's own.
- A failed save after the teacher leaves the check screen is not reported; Looks good can roll back
  on screen while a Take out made at the same moment stores it as checked.
- "Make all" ignores a failed delete of a report it made without suggestions (the row then shows
  "Made: please read"). The "Stopped at…" line is not kept after leaving the screen.
- A database read that never answers during Make again keeps the check screen locked until the
  teacher goes back (only the AI call has its own time limit).
- New on-screen copy uses straight apostrophes ("Amira's"); much older copy uses curly ones.

## Look and feel
- Animals are simplified rather than realistic in detail; "forty photos" and "again and again"
  are shown as single still moments.
- Type sizes and words per page by age band are the research worker's judgement, not study
  results. Test them on a real tablet with children.
- Printed keepsake pictures are flatter than on screen: print styles switch the watercolour filters
  off (a PDF with them came out at 300 MB).
- Approve is at the end of the check screen, so it is not always on screen while the teacher reads.
- A page whose picture has neither Pip nor the hero while its text names `[HERO]` is only flagged by
  the checks, not fixed.

## Tests
- Under load in a full run, `resuming`, `alertFailure`, the report PIN step and the reduced-motion
  page-turn timing have each failed once and passed when run alone. Run a failing part alone before
  assuming a bug. On 2026-12-02 it happened in two full runs in a row: `resuming` ("the saved book is not
  there after the reload") after a CSS-only change, passing alone 3 times out of 3; then `reducedMotion`
  ("the page turns took 124, 121, 110 ms"), passing alone twice. On 2026-12-03, on the final Version 9
  code, `resuming` failed again in 1 of 2 full runs with the same message and passed alone 3 times out of
  3. It has now failed in about 3 of 8 full runs, the first time after a CSS-only change, so it isn't from
  Version 9; but it fails often enough to look into (a real race on slow storage, or the test's timing).
- Two parts of the page sharing one class name can quietly break each other's layout: the teacher's
  fact-check `.fact` styles squeezed the child's lesson text to 28 px from the teacher's-tablet build until
  2026-12-02, and every full run passed. The `lessonBox` part now checks the text's width. Look at reader
  screenshots, and prefix new class names or scope them to their own container.
- The swipe on the shown report is tested with real touch events (a `hasTouch` context and CDP), not
  on a real tablet.
- Timing bugs can hide in a passing smoke test: the save race passed `SMOKE_ONLY` runs and failed
  only in full runs. A direct check that forces the timing (a save started, then a change 40 ms
  later) found it every time.
- Some smoke parts are timing-sensitive under heavy load, mainly "resuming" (slow database). A
  failure there during parallel runs usually passes alone; run it again before assuming a bug.
- The parallel runner has no time limit for one worker, so a stuck worker waits for the whole run's
  timeout. `SMOKE_JOBS=1` is the fallback.
- Test hooks exist only under `#test` or `#fast` (for example `window.__shelfTest`, `__undoMs`,
  `__keep`, `__topics`). They are not used by a child's tablet in normal use.
- The test for the side peekers having no hard cut at 1100 px is a screenshot to look at, not an
  assertion. A child named like a common word (such as "Pip") would trip the name-leak guard.
- PASS doesn't judge whether a picture matches its text: look at the screenshots.

## Version 10 (2026-12-05)
- **The watercolour painting is heavy full-screen.** On this test machine a page turn took 1-1.5 s before
  the fix; page turns are now capped at about half a second (the new page simply appears on a slow
  tablet) and the picture's action starts after the turn. Idle pages still repaint the full-screen
  filtered picture for the gentle loops. Check page turns and idling on a real iPhone/iPad.
- **The subtitle bar covers the bottom of the picture** on a wide screen (feet and ground on wordy
  pages), as in the mockup. On a phone the picture sits whole above the bar, with empty space around it.
- **Picture labels near the top can sit under the top buttons** (e.g. "warmth sensor" under "Voice off"
  on the sample's answer page at 1280x800). Cosmetic; seen in the final screenshots.
- **A database read that never answers** (rather than failing) holds the child's 30-second check (the
  existing `reviewBusy` guard), so a newly approved book only shows after a reload. Safe: nothing
  changes on screen.
- **A waiting cover blocks new questions** until the child reaches the book's last page (user's
  choice). A child who does not want to finish can only be helped by the teacher. If this proves a
  problem, the alternative was a small "Ask something else" link.
- **A tapped "I wonder" question while another book is waiting** is kept in memory only and appears in
  the box after the waiting books; a reload loses it (by design: nothing new is stored).
- **`resuming (slow database)`** smoke part still fails now and then in full runs and passes alone.
- **On a phone with the "n new" badge** the library button and "Tell a grown-up" stack, right-aligned under the
  left-aligned name, which looks slightly uneven (2026-12-05 screenshots). Cosmetic.
- **`subjectsTopics` waited for the question box** after a teacher's approval, but Home now shows the glowing
  cover then, so the wait timed out depending on timing (fixed 2026-12-05 in `1ce7273`). Tests that act on a
  child's Home after an approval must expect the cover.

## Version 10.2 (2026-12-08)
- On a brand-new school's very first tablet, "This is the teacher's tablet" waits up to 8 seconds for the PIN
  check with no PIN box open. If the class list changes during that wait, the 30-second re-read can redraw the
  screen and a "could not be set up" message would be lost (success is unaffected). Narrow; left as is.
- Adding or removing a child in Set-up redraws "This tablet", so an old "That tablet could not be set up" message
  there disappears. Harmless.
- Test gaps (reviewer): the class view's PIN guard is the same as Set-up's but no test opens it directly on a
  child's tablet; the re-read's "pick under way" guard and its 30-second timer are not exercised by a test.
- The live copy's file never matches the repo's byte for byte: the server adds a short head line at the top. Check
  the live version id (and read the top lines if in doubt), not the file's hash.
- Whether the Claude iPhone app lets the page use a downloaded Premium or Enhanced voice is not known yet (stand-in
  voices only).

