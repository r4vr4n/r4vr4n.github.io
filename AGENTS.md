# Agent instructions

Personal resume site (static HTML/CSS/vanilla JS, no build step). See [README.md](README.md) for structure.

## Source of truth and sync

- [data/resume-data.js](data/resume-data.js) is the single source of truth for all resume content.
- The GitHub profile repo `../r4vr4n` (`E:\Github\r4vr4n`) mirrors it in `README.md` and `resumecontent.js`.
  Both files are **generated**. Never edit them by hand.
- After **any** change to `data/resume-data.js`, or to how the page renders (`functions/`, `utils/`,
  `styles.css`, `index.html`), run all of these. A change isn't done until every one passes:

  ```sh
  node scripts/sync-profile.mjs
  node scripts/sync-profile.mjs --check   # must print "Profile repo is in sync."
  node scripts/export-pdf.mjs             # regenerates the downloadable PDF; fails if A4 or Letter > 1 page
  .venv-ats/bin/python scripts/check-ats.py   # ATS parse check; must print "RESULT: PASS"
  ```

  `export-pdf.mjs` overwrites `Rajeev Ranjan - Full-Stack Engineer (Frontend-focused) Resume.pdf`, the
  file the "Get PDF" button downloads. Commit it together with the change, so the download never goes
  stale. Setup for the checker (once per machine): `python3 -m venv .venv-ats && .venv-ats/bin/pip
  install pypdf pdfminer.six` (Windows: `.venv-ats\Scripts\...`). See "Keeping the PDF parseable" below.

  Headline variants: `RESUME_TITLE="..." RESUME_OUT="/abs/out.pdf" node scripts/export-pdf.mjs` swaps
  only the title under the name while serving the data (the file on disk & the site don't change);
  check it with the same `RESUME_TITLE` set for `check-ats.py`. The job-hunt repo's
  `scripts/export-headline-resumes.sh` builds its whole set; rerun it after any resume change.

- The one exception is `LIVE_PROJECTS` in `../r4vr4n/resumecontent.js`. It's maintained by hand
  there, and the script carries it over unchanged and renders it into the README's Projects section.
- A content change is only done when **both** repos are updated. Commit each repo separately, with the
  same commit message. Commit only when the user asks.

## Content rules

- No invented metrics, features or responsibilities in bullets: bullets state shipped work only, each
  backed by `journey.md`/`data.md`. If a number is missing, write the bullet without one.
- Skills is different (user decision, Dec 2026): it lists the full toolkit a ~6-year full-stack engineer
  is screened for, so keyword filters don't reject the resume. A tool may be listed without a bullet
  when the user says they can defend it in an interview (e.g. GraphQL, Redis, JWT, AWS services,
  Webpack). Never add a tool the user hasn't confirmed; ask first.
- Check Teragonia claims against `data.md`, the gitignored notes built from the user's commits.
  Unmerged or in-review work stays off the resume until it ships.
- Job titles must match the offer/relieving letters, because background checks verify them. Brackets are
  only for facts such as "(Contract)", not role descriptors like "(Full-Stack)". Show wider scope, such as backend
  work, in the bullets, not the title. Official titles:
  - Appiness Interactive: Senior Software Developer
  - DashClicks: Senior Frontend Engineer
  - Reconect.ai: Senior Frontend Developer (contract)
  - Zeitview: Senior Frontend Developer (joined as Jr in Mar 2022, promoted after 1 year; the resume
    shows only the final title)
  - Estate Protocol: Frontend Engineer
  - Solytics Partners: Software Developer (joined as an intern)
- Check that naming internal systems is allowed under the user's NDA. Astradis is currently named with
  the user's approval.
- Planned-but-unbuilt features (for example, Zeitview's excavation cut/fill volume) stay off the resume.
- Resume text uses `&` instead of "and" everywhere.
- Concise wording: cut filler words, keep the meaning. Vary the opening verbs (Built, Engineered,
  Developed, Delivered, Shipped, Launched...); checkers penalise one verb repeated across bullets.
  Avoid decorative symbols such as "→" in resume text (write "to").
- Keep the page uncluttered: every bullet fits on one line, at most 5 bullets for recent jobs & Zeitview
  (the longest, most senior role) and 1–4 for older ones, no per-job tech-stack lines (the bold tech in bullets covers it). Detail that gets cut
  belongs in `interview-prep.md`, not back on the page.
- Summary (rendered at the top since Dec 2026): 2 lines on Letter, carrying years of experience & the
  core stack. Skills: ~8 rows grouped by area (Languages & UI, Frontend, UI & Visualization, Backend,
  Databases, Testing, DevOps & Cloud, AI & Practices), basics like HTML5/CSS3/Git included for keyword
  matching. Every row must fit on one line: rebalance items between rows rather than let one wrap.
- Contact line: email, phone, LinkedIn, GitHub, then "City, ST, Country (IST)". Heuristic parsers only
  recognise a location in "City, ST" form, & remote-job checkers look for a stated time zone.

## Keeping the PDF parseable (ATS)

Recruiters' applicant tracking systems (ATS) read the PDF's text, not its look. The old two-column
layout (before Dec 2026) parsed wrongly: all bullets came out after Education, dates were attached to
the wrong jobs, and the contact details landed inside Experience. Keep these layout rules:

- One column. No content in a right-hand column (no flex/grid rows with dates or contact details on the
  right). Each entry is three lines: title; `company · client | location`; then the dates on a line of
  their own (`createPeriodHTML`). Heuristic parsers read dates that share a line with the company as
  part of the company name and leave the date field empty.
- Don't use `position: relative/absolute`, transforms or floats on anything that holds resume text in
  print. Chrome paints positioned boxes after in-flow text, which moves their text to the end of the
  PDF. Bullets use an in-flow `li::before` with a hanging indent.
- Separate inline fields with real text (`createSeparatorHTML()` → " | "), not CSS gaps, so the
  extracted text doesn't run fields together.
- Education comes before Certifications, so the degree is the first entry parsers see.
- Export with `scripts/export-pdf.mjs` (headless Chrome), not the browser's print dialog. A Safari
  export split the LinkedIn URL ("https:/ /") and wrapped 4 bullets onto two lines.
- The "Get PDF" button downloads the committed PDF (path in `functions/setupDownloadButton.js`). If the
  name or title changes, rename the file and update the path in both scripts.

### Validating a change

1. `scripts/check-ats.py` must print `RESULT: PASS` (exits 1 otherwise). It extracts the text the two
   ways real ATS do, stream order (`pypdf`) and layout order (`pdfminer.six`), and checks it against
   `data/resume-data.js`: contact details in the header, each job's title → company → own-line dates
   → its own bullets, every skill under Skills, degree & certification under Education. It warns
   when a bullet wraps onto a second line.
2. Compare with the previous PDF (`git show HEAD:"<pdf name>" > /tmp/old.pdf`, then run the checker on
   it) and say in the change summary whether the scores went up, stayed the same or went down. Never
   accept a drop.
3. For layout changes, also run the PDF through free online checkers that need no account, and record
   the scores below. Never create an account on one, and say which ones keep the upload:
   - OpenResume parser (open-resume.com/resume-parser): runs in the browser, nothing is uploaded. It
     shows the fields a heuristic parser extracts; every job needs its Company, Job Title & Date
     filled. Known quirk: it drops the space around **bold** words ("DMA'sReact"). The PDF does
     contain those spaces (pypdf, pdfminer & raw pdf.js all read them), so ignore that one.
   - DailyRemote (dailyremote.com/tools/ats-resume-checker): 0–100 score on format & content. It
     doesn't test reading order (it scored the broken old layout the same), so use it for content.
   - Affinda (resume-parser.affinda.com/free): commercial ML parser, no signup, says files are never
     stored. Expand the candidate to see every job's title, company, location & dates. 2 Dec 2026: all 6
     jobs, education, certification & 125 skills correct.
   - Workday has no free test tool & parses worse than the others: on 2 Dec 2026 it kept every title &
     date but filed most company lines under "Role Description" (it only recognised "Solytics Partners")
     & split "Senior Frontend Developer (Contract)" from "Reconect.ai". Affinda read the same PDF
     perfectly, so don't redesign the layout for Workday alone; candidates fix its autofill by hand.
   - Scale.jobs (scale.jobs/free-tools/ats-checker): AI score with keyword gaps. Its report URL is
     public & named after the user. Its suggestions often invent facts (coverage %, team counts):
     follow the content rules above and only add what the user confirms is true.

- No faux italics in print. Rubik is loaded without an italic face, so `font-style: italic` makes
  Chrome slant the glyphs, & pdf.js-based parsers then miss the line break before that line (it glued
  the degree to the institution). Keep entries separated by a clear gap (≥ 0.4rem) too: OpenResume
  splits education entries by vertical gap.
- Margins: `@page` 9mm top/bottom & 11mm sides. Tighten print-only spacing in the `@media print` block
  rather than shrinking the margins.

Baseline (1 Dec 2026, after the keyword rewrite): check-ats 139/139 on both parsers (old two-column
layout: 83/103 & 90/103); OpenResume: every field correct (name, email, phone, location, 6 jobs with
company/title/date, 2 education entries); DailyRemote 96/100 (only Seniority 67: skills without a
bullet & leadership signals); Scale.jobs 87 overall / 82 content. Fit (after the Zeitview infra bullet): ~25pt
spare on A4, ~6pt on Letter, so any addition must be paid for by a cut.
- The printed resume must fit on **one page on both A4 and Letter**. Watch for bullets that wrap onto a
  second line for only a word or two, and tighten them.
- Bullets use `<strong>` for key tech and `&lt;` for `<`. The site renders them as HTML, and the sync
  script converts them to Markdown.

## Long-form journey

- `journey.md` (public) is the in-depth version of the resume for anyone who wants detail. It may hold
  more than the one-page resume, but every claim must stay consistent with `data/resume-data.js` and
  follow the content rules above. Keep private material (prep answers, ticket numbers, co-author names,
  background-check notes) out of it. `<!-- -->` comments in it are the user's notes for details to add.
- When a resume claim changes, update the matching section of `journey.md` too.

## Interview prep

- `profile-notes.md` (gitignored, never publish it) holds facts the user confirmed about themselves:
  target roles, which listed tools are used vs still being learned, leadership, the reasons behind
  short stints, and open questions. Read it before changing resume content; add new confirmed facts
  to it (public-safe work facts also go into `journey.md`).
- `interview-prep.md` (gitignored, never publish it) has the likely cross-questions and answers for
  every resume bullet.
- When a resume claim is added, changed or removed, update the matching section of `interview-prep.md`
  in the same change.
- `crash-courses/` (gitignored, with its own local git repo) holds a senior-level crash course per
  technology. When a technology is added to the resume, add it to the backlog in
  `crash-courses/README.md`.
