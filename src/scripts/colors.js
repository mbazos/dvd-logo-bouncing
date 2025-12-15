// Color filters for DVD logo (using CSS hue-rotate and saturate)
export const colorFilters = [
  { name: 'Original', filter: 'brightness(1.2)' },
  { name: 'Red', filter: 'hue-rotate(340deg) saturate(1.5) brightness(1.2)' },
  { name: 'Teal', filter: 'hue-rotate(160deg) saturate(1.8) brightness(1.2)' },
  { name: 'Blue', filter: 'hue-rotate(200deg) saturate(1.5) brightness(1.2)' },
  { name: 'Orange', filter: 'hue-rotate(20deg) saturate(1.8) brightness(1.2)' },
  { name: 'Mint', filter: 'hue-rotate(140deg) saturate(1.2) brightness(1.2)' },
  { name: 'Yellow', filter: 'hue-rotate(50deg) saturate(1.8) brightness(1.2)' },
  { name: 'Purple', filter: 'hue-rotate(280deg) saturate(1.5) brightness(1.2)' },
  { name: 'Sky Blue', filter: 'hue-rotate(180deg) saturate(1.5) brightness(1.2)' },
  { name: 'Green', filter: 'hue-rotate(120deg) saturate(1.8) brightness(1.2)' }
];

let currentColorIndex = -1;

/**
 * Get a random color filter, ensuring it's different from the current one
 * @returns {Object} A color filter object with name and filter properties
 */
export function getRandomColor() {
  if (colorFilters.length === 1) {
    currentColorIndex = 0;
    return colorFilters[0];
  }

  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * colorFilters.length);
  } while (newIndex === currentColorIndex);

  currentColorIndex = newIndex;
  return colorFilters[newIndex];
}

/**
 * Apply a color filter to the DVD logo element
 * @param {HTMLElement} logoElement - The logo element to apply color to
 * @param {Object} colorFilter - The color filter object
 */
export function applyColor(logoElement, colorFilter) {
  if (logoElement) {
    const img = logoElement.querySelector('img') || logoElement;
    if (img) {
      img.style.filter = colorFilter.filter;
    }
  }
}

/**
 * Get the current color name
 * @returns {string} The current color name
 */
export function getCurrentColor() {
  return currentColorIndex >= 0 ? colorFilters[currentColorIndex].name : '';
}

/**
 * Initialize with a random starting color
 * @param {HTMLElement} logoElement - The logo element
 * @returns {Object} The initial color filter
 */
export function initializeColor(logoElement) {
  const colorFilter = getRandomColor();
  applyColor(logoElement, colorFilter);
  return colorFilter;
}
