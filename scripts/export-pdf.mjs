/**
 * Regenerates the downloadable resume PDF from the site, so it never goes
 * stale against data/resume-data.js.
 *
 * Serves the repo on a local port, prints index.html with headless Chrome on
 * A4 into the repo root PDF (the file the "Get PDF" button downloads), and
 * also prints a Letter copy to a temp folder to check that both fit on one
 * page. No npm dependencies: Node built-ins plus a locally installed Chrome.
 *
 * Usage:
 *   node scripts/export-pdf.mjs
 *   CHROME_PATH="/path/to/chrome" node scripts/export-pdf.mjs
 *
 * Headline variants (same resume, only the title under the name changes):
 *   RESUME_TITLE="Senior Full Stack Developer" RESUME_OUT="/abs/path/out.pdf" \
 *     node scripts/export-pdf.mjs
 * The title is swapped while serving data/resume-data.js, so the file on disk
 * and the site never change. Check the variant with the same RESUME_TITLE:
 *   RESUME_TITLE="..." python3 scripts/check-ats.py /abs/path/out.pdf
 *
 * Then validate the output: python3 scripts/check-ats.py (see AGENTS.md).
 */

import { spawn } from "node:child_process"
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs"
import { createServer } from "node:http"
import { tmpdir } from "node:os"
import { dirname, extname, join, normalize, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const PDF_NAME = "Rajeev Ranjan - Full-Stack Engineer (Frontend-focused) Resume.pdf"
const outPath = process.env.RESUME_OUT ? resolve(process.env.RESUME_OUT) : join(repoRoot, PDF_NAME)
const titleOverride = process.env.RESUME_TITLE

// Swaps personalInfo.title in the served data file (see the usage note above)
function withTitle(source) {
  const pattern = /(personalInfo:\s*\{\s*name:[^\n]*\n\s*title:\s*)"[^"]*"/
  if (!pattern.test(source)) throw new Error("personalInfo.title not found in resume-data.js")
  return source.replace(pattern, `$1${JSON.stringify(titleOverride)}`)
}

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean)

const chrome = CHROME_CANDIDATES.find((path) => existsSync(path))
if (!chrome) {
  console.error("Chrome not found. Set CHROME_PATH to the Chrome executable.")
  process.exit(1)
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
}

// index.html is served with an injected @page size, so the same page can be
// printed on A4 and on Letter without changing styles.css (whose
// "size: auto" lets visitors pick their own paper).
function createSiteServer() {
  return createServer((req, res) => {
    const url = new URL(req.url, "http://localhost")
    const relPath = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname)
    const filePath = normalize(join(repoRoot, relPath))
    if (!filePath.startsWith(repoRoot) || !existsSync(filePath)) {
      res.writeHead(404).end()
      return
    }
    let body = readFileSync(filePath)
    const paper = url.searchParams.get("paper")
    if (relPath === "/index.html" && paper) {
      body = body
        .toString()
        .replace("</head>", `<style>@page { size: ${paper}; }</style></head>`)
    }
    if (relPath === "/data/resume-data.js" && titleOverride) {
      body = withTitle(body.toString())
    }
    res.writeHead(200, { "Content-Type": MIME[extname(filePath)] ?? "application/octet-stream" })
    res.end(body)
  })
}

// Async on purpose: a sync spawn would block this process's own server, and
// Chrome would wait forever for the page it's printing.
async function printPDF(url, target, profileDir) {
  const child = spawn(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      // Leaves time for the module scripts to render & the web font to load
      "--virtual-time-budget=10000",
      `--user-data-dir=${profileDir}`,
      `--print-to-pdf=${target}`,
      url,
    ],
    { stdio: ["ignore", "ignore", "pipe"] },
  )
  let stderr = ""
  child.stderr.on("data", (chunk) => (stderr += chunk))
  await new Promise((done) => child.on("close", done))
  if (!existsSync(target)) {
    console.error(stderr)
    throw new Error(`Chrome did not write ${target}`)
  }
}

// Chrome writes one "/Type /Page" object per page (the page tree is "/Pages")
const countPages = (path) =>
  (readFileSync(path).toString("latin1").match(/\/Type\s*\/Page(?![s\w])/g) ?? []).length

const server = createSiteServer()
await new Promise((done) => server.listen(0, "127.0.0.1", done))
const base = `http://127.0.0.1:${server.address().port}/index.html`
const workDir = mkdtempSync(join(tmpdir(), "resume-pdf-"))
const letterPath = join(workDir, "letter.pdf")

let failed = false
try {
  await printPDF(`${base}?paper=A4`, outPath, join(workDir, "profile"))
  await printPDF(`${base}?paper=letter`, letterPath, join(workDir, "profile"))

  for (const [label, path] of [["A4", outPath], ["Letter", letterPath]]) {
    const pages = countPages(path)
    console.log(`${label}: ${pages} page(s)`)
    if (pages !== 1) failed = true
  }
} finally {
  server.close()
  rmSync(workDir, { recursive: true, force: true })
}

if (failed) {
  console.error("The resume must fit on one page on both A4 and Letter.")
  process.exit(1)
}
console.log(`Wrote ${outPath}`)
