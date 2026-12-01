import { DOM_IDS } from "../constants/dom-ids.js"
import {
  getAndClearElement,
  createElement,
  createLocationHTML,
  createPeriodHTML,
  createSeparatorHTML,
} from "../utils/dom.js"

/**
 * Renders the certifications section
 * @param {Array} certifications - Certification data
 */
export function renderCertifications(certifications) {
  const section = getAndClearElement(DOM_IDS.CERTIFICATIONS)
  if (!section) return

  for (const cert of certifications) {
    const element = createElement("div", "certification-item")

    element.innerHTML = `
      <div class="certification-header">
        <div class="cert-name">${cert.name}</div>
        <div class="cert-line"><span class="cert-issuer">${cert.issuer}</span>${createLocationHTML(cert.location)}${createSeparatorHTML()}<span class="cert-id">Credential ID: <a href="${cert.url}" target="_blank" rel="noopener noreferrer">${cert.id}</a></span></div>
        ${createPeriodHTML(cert.period)}
      </div>
    `

    section.appendChild(element)
  }
}
