# r4vr4n.github.io

Personal resume site, published via GitHub Pages. Static HTML/CSS/vanilla JS — no build step, no dependencies.

## Structure

- `index.html` — page shell with empty section containers.
- `data/resume-data.js` — single source of truth for all resume content (personal info, experience, skills, projects, education, certifications).
- `functions/render*.js` — one render function per resume section; each takes its slice of `RESUME_DATA` and populates the matching DOM container.
- `utils/dom.js` — shared DOM helpers (element creation, tech-stack/list HTML builders, the inline `| period | location` run and `|` separators).
- `utils/icons.js` — inline SVG icons used in the header.
- `constants/dom-ids.js` — element ID constants shared between `index.html` and the render functions.
- `script.js` — entry point; renders every section on `DOMContentLoaded`.
- `styles.css` — all styling, including print-specific rules.

## Editing content

Update `data/resume-data.js` — the page re-renders entirely from that file, no HTML edits needed.

Then run `node scripts/sync-profile.mjs` to regenerate the GitHub profile repo (`../r4vr4n`: `README.md` and `resumecontent.js`) from the same data. `node scripts/sync-profile.mjs --check` exits non-zero if the profile repo is out of date.

## Running locally

Just open `index.html` in a browser, or serve the folder with any static file server (e.g. `npx serve .`).

## Exporting a PDF

"Get PDF" downloads the committed `Rajeev Ranjan - Full-Stack Engineer (Frontend-focused) Resume.pdf` from the repo root. Regenerate it after every change with `node scripts/export-pdf.mjs` (headless Chrome, A4, also checks it fits one Letter page), then check how resume parsers read it with `scripts/check-ats.py` (see AGENTS.md). Using native print (rather than a canvas-rasterized export) keeps the PDF's text selectable and ATS-parseable. The single-column layout keeps that text in reading order; see "Keeping the PDF parseable" in [AGENTS.md](AGENTS.md) before changing the layout.
