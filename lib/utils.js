// utils.js - Utility functions for the MediTalk app

/**
 * Combines class names conditionally
 * @param {...string} classes - Class names to combine
 * @returns {string} Combined class names
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

/**
 * Formats text for display
 * @param {string} text - Text to format
 * @returns {string} Formatted text
 */
export function formatText(text) {
  return text.trim().replace(/\s+/g, ' ')
}

/**
 * Scrolls smoothly to an element
 * @param {string} elementId - ID of the element to scroll to
 */
export function scrollToElement(elementId) {
  const element = document.getElementById(elementId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}