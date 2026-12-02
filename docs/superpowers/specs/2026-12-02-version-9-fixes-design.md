# Version 9: lesson box fix, Refresh button, device voice (short design)

Approved by the user on 2026-12-02 ("Yes, with device voice"). A small change; the child's-screens redesign
and the worries-about-home feature come after it, each with its own design.

## Why
The user tried Version 8 live on an iPhone in the Claude app (a live AI book about cars was written). Three
things got in the way of testing and of a teacher's day:
- On every lesson page and answer page the lesson text showed two or three letters per line.
- The teacher's inbox does not show a book that arrives while it is open; the user asked for "a refresh
  button on the teachers tablet".
- Read-aloud did nothing on the iPhone ("does a voice app need to be installed?"). No: Claude's `tts` is
  not offered in the Claude iPhone and iPad apps or Safari, so the page has no voice there.

## What changes
1. **Lesson box.** Cause (found 2026-12-02): the child's lesson box and answer box (`div.fact`, reader) and
   the teacher's fact-check rows (`li.fact`, `#factList`) share the class `fact`. The teacher's rule
   `.fact { display: grid; grid-template-columns: 28px minmax(0, 1fr) auto }` puts the child's only paragraph
   in the 28 px column (measured: 28 px wide at 390 px and at 1280 px), and `.fact p { overflow-wrap: anywhere }`
   breaks words mid-word. Fix: the teacher's rules apply only to the teacher's rows; the child's box keeps its
   own look. Add a smoke check that fails if the lesson text is narrower than most of its box.
2. **Refresh button** (orchestrator's call on the details). The inbox gets a "Refresh" button next to "Set-up".
   Pressing it reads everything again and redraws the inbox. When the 2-minute check finds more items than
   the inbox showed when it was drawn, the button reads "Refresh (<n> new)" and is highlighted. A note a teacher
   has typed but not saved is not lost by a refresh.
3. **Device voice** (orchestrator's call on the details). When Claude's `tts` is not there, "Read to me",
   "Read with me" and tapping a word use the tablet's own voice (`speechSynthesis`), with **on-device voices
   only** (`localService === true`), so no words leave the tablet; English, `en-GB` first. A little slower
   for children. Words light up from the voice's word events where the device sends them, otherwise by an
   estimate, as now. If there is no on-device English voice, read-aloud stays unavailable, as now. Set-up's
   tablet check says which voice works.

## Approaches considered
- Lesson box: rename the teacher's class, or scope the teacher's rules to `#factList`. Either is fine; the
  builder picks the smaller safe change. (A wider redesign of the reader comes next and may replace the box.)
- Refresh: a "new items" bar (proposed 2026-12-01) or a button. The user asked for a button; it also covers
  the bar's job by showing "(<n> new)".
- Voice: leave read-aloud to Claude only (iPads and iPhones get none), or fall back to the device voice
  (chosen). Network voices were ruled out: some browsers send the text to an outside service, and the text
  holds the child's name.

## Constraints
- Screening code and word lists unchanged; no child's name to `sample`; storage rule unchanged; no new
  browser storage; UK spelling; reduced motion, dark mode and phone width keep passing.
- Live voice on the iPhone, the Claude app's support for `speechSynthesis` and iOS's tap-to-speak rules can't
  be tested here: stand-ins only, and the report says so. The user tries it on the iPhone.

## Left to the builder
How the teacher's rules are scoped; where the refresh count is compared; how the device voice is wrapped to look
like the `tts` capability to the rest of the page.
