import { getRandomColor, applyColor } from './colors.js';

/**
 * Check for collisions with viewport edges and handle them
 * @param {Object} state - The animation state object
 * @param {HTMLElement} logoElement - The DVD logo element
 * @param {number} logoWidth - Width of the logo
 * @param {number} logoHeight - Height of the logo
 * @returns {Object} Collision information
 */
export function checkCollisions(state, logoElement, logoWidth, logoHeight) {
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;

  let hitLeft = false;
  let hitRight = false;
  let hitTop = false;
  let hitBottom = false;
  let colorChanged = false;

  // Check left edge
  if (state.x <= 0) {
    state.x = 0;
    state.velocityX = Math.abs(state.velocityX);
    hitLeft = true;
  }

  // Check right edge
  if (state.x + logoWidth >= viewportWidth) {
    state.x = viewportWidth - logoWidth;
    state.velocityX = -Math.abs(state.velocityX);
    hitRight = true;
  }

  // Check top edge
  if (state.y <= 0) {
    state.y = 0;
    state.velocityY = Math.abs(state.velocityY);
    hitTop = true;
  }

  // Check bottom edge
  if (state.y + logoHeight >= viewportHeight) {
    state.y = viewportHeight - logoHeight;
    state.velocityY = -Math.abs(state.velocityY);
    hitBottom = true;
  }

  // Determine if any collision occurred
  const hasCollision = hitLeft || hitRight || hitTop || hitBottom;
  const isCornerHit = (hitLeft || hitRight) && (hitTop || hitBottom);

  // Handle collision
  if (hasCollision) {
    // Change color on collision
    const newColor = getRandomColor();
    applyColor(logoElement, newColor);
    colorChanged = true;

    // Update statistics
    state.hitCount++;
    if (isCornerHit) {
      state.cornerHits++;
    }

    // Update stats display
    updateStatsDisplay(state);
  }

  return {
    hasCollision,
    isCornerHit,
    colorChanged,
    hitLeft,
    hitRight,
    hitTop,
    hitBottom
  };
}

/**
 * Update the statistics display
 * @param {Object} state - The animation state object
 */
function updateStatsDisplay(state) {
  const hitCountElement = document.getElementById('hit-count');
  const cornerCountElement = document.getElementById('corner-count');

  if (hitCountElement) {
    hitCountElement.textContent = `Hits: ${state.hitCount}`;
  }

  if (cornerCountElement) {
    cornerCountElement.textContent = `Corners: ${state.cornerHits}`;
  }
}

/**
 * Constrain position to viewport bounds (useful for window resize)
 * @param {Object} state - The animation state object
 * @param {number} logoWidth - Width of the logo
 * @param {number} logoHeight - Height of the logo
 */
export function constrainPosition(state, logoWidth, logoHeight) {
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;

  state.x = Math.max(0, Math.min(state.x, viewportWidth - logoWidth));
  state.y = Math.max(0, Math.min(state.y, viewportHeight - logoHeight));
}
