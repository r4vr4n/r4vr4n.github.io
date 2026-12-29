import { DOM_IDS } from "../constants/dom-ids.js"
import { ICONS } from "../utils/icons.js"
import { getAndClearElement } from "../utils/dom.js"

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

  // Each item & the " | " after it share a no-wrap span, and <wbr> marks the
  // only place the line may wrap: the items are inline-flex boxes, so a loose
  // separator could wrap & open the next line with a stray "| ". The
  // separator is hidden on screen (styles.css).
  const separator = `<span class="sep"> | </span>`
  const last = contactItems.length - 1

  section.innerHTML = `
    <h1>${name}</h1>
    <h2 class="title-heading">${title}</h2>
    <p class="social-links">${contactItems
      .map((item, i) =>
        i < last
          ? `<span class="contact-group"><span class="social-link">${item}</span>${separator}</span><wbr>`
          : `<span class="social-link">${item}</span>`,
      )
      .join("")}</p>
  `
}
