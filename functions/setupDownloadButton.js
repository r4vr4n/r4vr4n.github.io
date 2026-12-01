import { DOM_IDS } from "../constants/dom-ids.js"

/**
 * The exported resume PDF in the repo root, served next to index.html.
 * Re-export it whenever the resume content or layout changes (see AGENTS.md),
 * otherwise the download goes stale against the page.
 */
const RESUME_PDF_PATH =
  "Rajeev Ranjan - Full-Stack Engineer (Frontend-focused) Resume.pdf"

/**
 * Downloads the exported resume PDF directly, instead of opening the print
 * dialog. Ctrl/Cmd+P still opens the browser's own print preview.
 */
function downloadPDF() {
  const link = document.createElement("a")
  link.href = encodeURI(RESUME_PDF_PATH)
  link.download = RESUME_PDF_PATH
  document.body.appendChild(link)
  link.click()
  link.remove()
}

/**
 * Sets up the download button functionality
 */
export function setupDownloadButton() {
  const downloadBtn = document.getElementById(DOM_IDS.DOWNLOAD_BTN)

  if (downloadBtn) {
    downloadBtn.addEventListener("click", downloadPDF)
  }
}
