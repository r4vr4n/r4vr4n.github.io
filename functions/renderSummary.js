import { DOM_IDS } from "../constants/dom-ids.js"
import { getAndClearElement } from "../utils/dom.js"

/**
 * Renders the professional summary. ATS & recruiters scan it first for years
 * of experience & the core stack, so it carries the main keywords.
 * @param {string} summary - Summary HTML (may contain <strong>)
 */
export function renderSummary(summary) {
  const section = getAndClearElement(DOM_IDS.SUMMARY)
  if (!section) return

  section.innerHTML = `<p class="summary-text">${summary}</p>`
}
