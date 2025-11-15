/**
 * Generates a seed based on the current date
 * This ensures the same song is shown throughout the day
 * @returns {string} Date-based seed string
 */
export const getDateSeed = () => {
  const today = new Date();
  return `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
};

/**
 * Generates a random number based on a seed
 * Simple seeded random number generator
 * @param {string} seed - Seed string
 * @returns {number} Random number between 0 and 1
 */
export const seededRandom = (seed) => {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash) / 2147483647;
};

/**
 * Gets a random index based on date seed
 * @param {number} max - Maximum index value
 * @returns {number} Random index
 */
export const getRandomIndex = (max) => {
  const seed = getDateSeed();
  const random = seededRandom(seed);
  return Math.floor(random * max);
};

