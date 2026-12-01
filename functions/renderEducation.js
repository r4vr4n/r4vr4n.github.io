import { DOM_IDS } from "../constants/dom-ids.js"
import {
  getAndClearElement,
  createElement,
  createLocationHTML,
  createPeriodHTML,
} from "../utils/dom.js"

/**
 * Renders the education section
 * @param {Array} education - Education data
 */
export function renderEducation(education) {
  const section = getAndClearElement(DOM_IDS.EDUCATION)
  if (!section) return

  for (const edu of education) {
    const element = createElement("div", "education-item")

    element.innerHTML = `
      <div class="education-header">
        <div class="degree">${edu.degree}</div>
        <div class="institution-line"><span class="institution">${edu.institution}</span>${createLocationHTML(edu.location)}</div>
        ${createPeriodHTML(edu.period)}
      </div>
    `

    section.appendChild(element)
  }
}
