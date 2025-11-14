import '@testing-library/jest-dom'

// Polyfill for structuredClone (not available in older Node versions)
if (typeof global.structuredClone === 'undefined') {
  global.structuredClone = (obj) => JSON.parse(JSON.stringify(obj));
}
