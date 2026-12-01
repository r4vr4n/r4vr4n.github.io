import { DOM_IDS } from "../constants/dom-ids.js"
import { ICONS } from "../utils/icons.js"
import { getAndClearElement, createSeparatorHTML } from "../utils/dom.js"

/**
 * Renders the personal information section.
 *
 * Single column on purpose: name, title, then one contact line. A contact
 * column to the right of the name gets read by layout-based resume parsers
 * (ATS) as part of the Experience section. Fields are separated by real "|"
 * characters so text extraction doesn't glue the email and phone together.
 * @param {Object} personalInfo - Personal information data
 */
export function renderPersonalInfo(personalInfo) {
  const section = getAndClearElement(DOM_IDS.PERSONAL_INFO)
  if (!section) return

  const { name, title, contact } = personalInfo

  // Links show without "https://www." (shorter, still recognised by parsers);
  // the href keeps the full URL
  const displayUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, "")

  const contactItems = [
    `${ICONS.email}<a href="mailto:${contact.email}">${contact.email}</a>`,
    `${ICONS.phone}<a href="tel:${contact.phone}">${contact.phone}</a>`,
    `${ICONS.linkedin}<a href="${contact.linkedin}">${displayUrl(contact.linkedin)}</a>`,
    `${ICONS.github}<a href="${contact.github}">${displayUrl(contact.github)}</a>`,
    `${ICONS.location}${contact.location}`,
  ]

  section.innerHTML = `
    <h1>${name}</h1>
    <h2 class="title-heading">${title}</h2>
    <p class="social-links">${contactItems
      .map((item) => `<span class="social-link">${item}</span>`)
      .join(createSeparatorHTML())}</p>
  `
}
