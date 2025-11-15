import { useState, useEffect } from 'react';
import SongCard from './components/SongCard';
import { fetchRandomTrack, searchTrack } from './services/deezerApi';
import { getDateSeed, getRandomIndex } from './utils/dateUtils';

/**
 * Main App Component
 * Manages song state, loading, and error handling
 * Implements date-based song selection for "Song of the Day" functionality
 */
function App() {
  const [song, setSong] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentDateSeed, setCurrentDateSeed] = useState(getDateSeed());

  /**
   * Fetches the song of the day
   * Uses date seed to ensure same song throughout the day
   * Falls back to search if chart endpoint fails
   */
  const fetchSongOfTheDay = async (forceNew = false) => {
    setIsLoading(true);
    setError(null);

    try {
      // When forceNew is true, pass null to get truly random song
      // When false, use date-based index for consistent daily selection
      const randomIndex = forceNew ? null : getRandomIndex(1000);
      
      // Try fetching from chart first
      const track = await fetchRandomTrack(randomIndex);
      setSong(track);
      
      if (!forceNew) {
        setCurrentDateSeed(getDateSeed());
      }
    } catch (chartError) {
      console.warn('Chart fetch failed, trying search fallback:', chartError);
      
      try {
        // Fallback to search if chart fails
        // Use random query when forceNew is true for variety
        const searchQuery = forceNew 
          ? ['popular', 'trending', 'new', 'hits', 'top'][Math.floor(Math.random() * 5)]
          : 'popular';
        const track = await searchTrack(searchQuery);
        setSong(track);
      } catch (searchError) {
        console.error('Both fetch methods failed:', searchError);
        setError('Unable to fetch song. The CORS proxy services may be temporarily unavailable. Please try again in a few moments.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handles manual refresh - fetches a completely new random song
   */
  const handleNewSong = () => {
    fetchSongOfTheDay(true);
  };

  // Fetch song on component mount and when date changes
  useEffect(() => {
    const checkDateChange = () => {
      const newDateSeed = getDateSeed();
      if (newDateSeed !== currentDateSeed) {
        setCurrentDateSeed(newDateSeed);
        fetchSongOfTheDay();
      }
    };

    // Initial fetch
    fetchSongOfTheDay();

    // Check for date changes every minute (for midnight rollover)
    const interval = setInterval(checkDateChange, 60000);

    return () => clearInterval(interval);
  }, []);

  // Error display component
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen p-6">
        <div className="bg-red-900/30 backdrop-blur-sm rounded-3xl p-8 md:p-12 max-w-2xl w-full border border-red-500/20">
          <div className="text-center space-y-6">
            <div className="text-red-400 text-5xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-white">Error</h2>
            <p className="text-sage/90">{error}</p>
            <button
              onClick={() => fetchSongOfTheDay(true)}
              className="px-8 py-4 bg-sage text-dark-green font-semibold rounded-full hover:bg-sage/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="p-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
          Song of the Day
        </h1>
        <p className="text-sage/70 text-sm md:text-base">
          Discover a new musical gem every day
        </p>
      </header>

      {/* Main Content */}
      <SongCard 
        song={song} 
        isLoading={isLoading} 
        onNewSong={handleNewSong}
      />

      {/* Footer */}
      <footer className="p-6 text-center text-sage/50 text-sm">
        <p>Powered by Deezer API</p>
      </footer>
    </div>
  );
}

export default App;

