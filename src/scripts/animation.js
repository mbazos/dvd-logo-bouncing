import { initializeColor } from './colors.js';
import { checkCollisions, constrainPosition } from './collision.js';

// Animation state
const state = {
  x: 0,
  y: 0,
  velocityX: 2.5,
  velocityY: 2.5,
  hitCount: 0,
  cornerHits: 0
};

let logoElement;
let logoWidth;
let logoHeight;
let animationFrameId;

/**
 * Initialize the animation
 */
export function initAnimation() {
  logoElement = document.getElementById('dvd-logo');

  if (!logoElement) {
    console.error('DVD logo element not found');
    return;
  }

  console.log('Logo element found:', logoElement);

  // Get logo dimensions - wait for image to load
  const img = logoElement.querySelector('img');
  console.log('Image element:', img, 'src:', img?.src);

  if (img) {
    // If image is already loaded
    if (img.complete && img.naturalWidth > 0) {
      logoWidth = img.offsetWidth;
      logoHeight = img.offsetHeight;
      console.log('Image loaded, dimensions:', logoWidth, 'x', logoHeight);
      startAnimation();
    } else {
      // Wait for image to load
      console.log('Waiting for image to load...');
      img.onload = () => {
        logoWidth = img.offsetWidth;
        logoHeight = img.offsetHeight;
        console.log('Image loaded via onload, dimensions:', logoWidth, 'x', logoHeight);
        startAnimation();
      };
      img.onerror = () => {
        console.error('Image failed to load:', img.src);
      };
      return; // Exit early, will continue in onload
    }
  } else {
    console.warn('No image found, using default dimensions');
    logoWidth = 187;
    logoHeight = 83;
    startAnimation();
  }
}

/**
 * Start the animation (separated from init to handle async image loading)
 */
function startAnimation() {

  // Set random starting position
  initializePosition();

  // Initialize with random color
  initializeColor(logoElement);

  // Handle window resize
  window.addEventListener('resize', handleResize);

  // Start animation loop
  animate();
}

/**
 * Set a random starting position
 */
function initializePosition() {
  const maxX = window.innerWidth - logoWidth;
  const maxY = window.innerHeight - logoHeight;

  state.x = Math.random() * maxX;
  state.y = Math.random() * maxY;

  // Randomize initial velocity direction
  state.velocityX = (Math.random() > 0.5 ? 1 : -1) * Math.abs(state.velocityX);
  state.velocityY = (Math.random() > 0.5 ? 1 : -1) * Math.abs(state.velocityY);
}

/**
 * Handle window resize
 */
function handleResize() {
  constrainPosition(state, logoWidth, logoHeight);
}

/**
 * Update position based on velocity
 */
function updatePosition() {
  state.x += state.velocityX;
  state.y += state.velocityY;
}

/**
 * Render the logo at current position
 */
function render() {
  if (logoElement) {
    logoElement.style.transform = `translate(${state.x}px, ${state.y}px)`;
  }
}

/**
 * Main animation loop
 */
function animate() {
  updatePosition();
  checkCollisions(state, logoElement, logoWidth, logoHeight);
  render();

  animationFrameId = requestAnimationFrame(animate);
}

/**
 * Stop the animation
 */
export function stopAnimation() {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }
}

/**
 * Get current state (for debugging)
 */
export function getState() {
  return { ...state };
}
