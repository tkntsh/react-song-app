/**
 * Deezer API Service
 * Handles all interactions with the Deezer API
 * Uses multiple CORS proxies with retry logic to bypass browser CORS restrictions
 */

const DEEZER_API_BASE = 'https://api.deezer.com';

// Multiple CORS proxy options for fallback
// These proxies help bypass CORS restrictions when calling Deezer API from browser
const CORS_PROXIES = [
  {
    name: 'corsproxy',
    url: (targetUrl) => `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`,
    parse: async (response) => {
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return response.json();
    }
  },
  {
    name: 'allorigins',
    url: (targetUrl) => `https://api.allorigins.win/get?url=${encodeURIComponent(targetUrl)}`,
    parse: async (response) => {
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      return JSON.parse(data.contents);
    }
  },
  {
    name: 'thingproxy',
    url: (targetUrl) => `https://thingproxy.freeboard.io/fetch/${targetUrl}`,
    parse: async (response) => {
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return response.json();
    }
  }
];

/**
 * Helper function to delay execution
 * @param {number} ms - Milliseconds to delay
 */
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Helper function to fetch with CORS proxy
 * Tries multiple proxies with retry logic if one fails
 * @param {string} url - The Deezer API URL to fetch
 * @param {number} retries - Number of retry attempts
 * @returns {Promise<Object>} Parsed JSON response
 */
const fetchWithProxy = async (url, retries = 3) => {
  let lastError = null;
  
  // Try each proxy in order
  for (let i = 0; i < CORS_PROXIES.length; i++) {
    const proxy = CORS_PROXIES[i];
    
    // Add small delay between proxy attempts to avoid rate limiting
    if (i > 0) {
      await delay(500);
    }
    
    try {
      const proxyUrl = proxy.url(url);
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000); // 12 second timeout
      
      try {
        const response = await fetch(proxyUrl, {
          signal: controller.signal,
          headers: {
            'Accept': 'application/json',
          }
        });
        
        clearTimeout(timeoutId);
        
        // Check if response is ok before parsing
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await proxy.parse(response);
        return data;
      } catch (fetchError) {
        clearTimeout(timeoutId);
        if (fetchError.name === 'AbortError') {
          throw new Error('Request timeout');
        }
        throw fetchError;
      }
    } catch (error) {
      lastError = error;
      console.warn(`Proxy ${proxy.name} failed:`, error.message);
      // Continue to next proxy
      continue;
    }
  }
  
  // If all proxies failed, try direct fetch as last resort (might work in some browsers)
  try {
    const response = await fetch(url, {
      headers: {
        'Accept': 'application/json',
      }
    });
    if (response.ok) {
      return response.json();
    }
  } catch (directError) {
    // Direct fetch also failed - this is expected due to CORS
  }
  
  throw lastError || new Error('All proxy attempts failed. The CORS proxy services may be temporarily unavailable. Please try again later.');
};

/**
 * Fetches a random track from Deezer
 * Uses chart endpoint to get popular tracks, then selects one randomly
 * @param {number} index - Optional index for seeded random selection
 * @returns {Promise<Object>} Track data object
 */
export const fetchRandomTrack = async (index = null) => {
  try {
    // Fetch top tracks from Deezer chart using CORS proxy
    const chartUrl = `${DEEZER_API_BASE}/chart/0/tracks?limit=100`;
    const chartData = await fetchWithProxy(chartUrl);
    
    if (!chartData.data || chartData.data.length === 0) {
      throw new Error('No tracks available in chart');
    }
    
    // Select track based on index or random
    const trackIndex = index !== null 
      ? index % chartData.data.length 
      : Math.floor(Math.random() * chartData.data.length);
    
    const track = chartData.data[trackIndex];
    
    // Fetch full track details including album artwork using CORS proxy
    const trackUrl = `${DEEZER_API_BASE}/track/${track.id}`;
    const trackData = await fetchWithProxy(trackUrl);
    
    return {
      id: trackData.id,
      title: trackData.title,
      artist: trackData.artist?.name || 'Unknown Artist',
      album: trackData.album?.title || 'Unknown Album',
      artwork: trackData.album?.cover_medium || trackData.album?.cover || '',
      releaseDate: trackData.release_date || null,
      preview: trackData.preview || null,
      link: trackData.link || null,
    };
  } catch (error) {
    console.error('Error fetching track from Deezer:', error);
    throw error;
  }
};

/**
 * Fetches track by search query
 * Fallback method if chart endpoint fails
 * @param {string} query - Search query
 * @returns {Promise<Object>} Track data object
 */
export const searchTrack = async (query = 'popular') => {
  try {
    // Use CORS proxy to fetch search results
    const searchUrl = `${DEEZER_API_BASE}/search?q=${encodeURIComponent(query)}&limit=50`;
    const data = await fetchWithProxy(searchUrl);
    
    if (!data.data || data.data.length === 0) {
      throw new Error('No tracks found');
    }
    
    // Select random track from results
    const randomTrack = data.data[Math.floor(Math.random() * data.data.length)];
    
    return {
      id: randomTrack.id,
      title: randomTrack.title,
      artist: randomTrack.artist?.name || 'Unknown Artist',
      album: randomTrack.album?.title || 'Unknown Album',
      artwork: randomTrack.album?.cover_medium || randomTrack.album?.cover || '',
      releaseDate: randomTrack.release_date || null,
      preview: randomTrack.preview || null,
      link: randomTrack.link || null,
    };
  } catch (error) {
    console.error('Error searching track:', error);
    throw error;
  }
};

