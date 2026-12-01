/**
 * DOM utility functions for rendering resume sections
 */

/**
 * Escapes HTML special characters in a string. Use this for any value that
 * isn't a fixed, trusted string literal from data/resume-data.js (e.g. if
 * content is ever sourced from user input or an external API).
 * @param {string} value - Raw text to escape
 * @returns {string} HTML-safe text
 */
export function escapeHTML(value) {
  const div = document.createElement("div")
  div.textContent = value ?? ""
  return div.innerHTML
}

/**
 * Gets a DOM element by ID and clears its content
 * @param {string} id - The element ID
 * @returns {HTMLElement|null} The element or null if not found
 */
export function getAndClearElement(id) {
  const element = document.getElementById(id)
  if (element) {
    element.innerHTML = ""
  } else {
    console.warn(`getAndClearElement: no element found with id "${id}"`)
  }
  return element
}

/**
 * Creates a DOM element with the specified class name
 * @param {string} tag - The HTML tag name
 * @param {string} className - The CSS class name
 * @returns {HTMLElement} The created element
 */
export function createElement(tag, className) {
  const element = document.createElement(tag)
  if (className) {
    element.className = className
  }
  return element
}

/**
 * Generates tech stack HTML markup
 * @param {string[]} techStack - Array of technology names
 * @returns {string} HTML string for tech stack display
 */
export function createTechStackHTML(techStack) {
  if (!techStack?.length) return ""
  return `
    <div class="tech-stack">
      <span class="tech-stack-label">Tech Stack:</span>
      <span class="tech-stack-items">${techStack.join(", ")}</span>
    </div>
  `
}

/**
 * Generates a list of items as HTML
 * @param {string[]} items - Array of list item contents
 * @returns {string} HTML string of list items
 */
export function createListItemsHTML(items) {
  return items.map((item) => `<li>${item}</li>`).join("")
}

/**
 * A visible " | " between inline fields. It's real text (not a CSS gap or
 * border), so PDF text extraction keeps the fields apart.
 * @returns {string} HTML string for the separator
 */
export function createSeparatorHTML() {
  return `<span class="sep"> | </span>`
}

/**
 * Generates the inline " | location" run that follows the company,
 * institution or issuer on the same line.
 * @param {string} location - Location text
 * @returns {string} HTML string for the location run
 */
export function createLocationHTML(location) {
  return `${createSeparatorHTML()}<span class="location">${location}</span>`
}

/**
 * Generates the date line of a job, education or certification entry.
 *
 * Its own left-aligned line on purpose. A right-aligned date column gets
 * reattached to the wrong entry by layout-based resume parsers (ATS), and
 * dates sharing a line with the company get read as part of the company
 * name by heuristic parsers, leaving the date field empty.
 * @param {string} period - Date range text
 * @returns {string} HTML string for the date line
 */
export function createPeriodHTML(period) {
  return `<div class="period">${period}</div>`
}

