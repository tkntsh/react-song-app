import { useState } from 'react';

/**
 * SongCard Component
 * Displays song information with artwork, title, artist, album, and release year
 * Features a Spotify-like card design with hover effects
 */
const SongCard = ({ song, isLoading, onNewSong }) => {
  const [imageError, setImageError] = useState(false);

  // Extract release year from date string
  const getReleaseYear = (dateString) => {
    if (!dateString) return null;
    const year = new Date(dateString).getFullYear();
    return isNaN(year) ? null : year;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen p-6">
        <div className="bg-hookers-green/30 backdrop-blur-sm rounded-3xl p-12 max-w-2xl w-full border border-sage/20">
          <div className="flex flex-col items-center space-y-6">
            {/* Loading skeleton */}
            <div className="w-64 h-64 bg-dark-green/50 rounded-2xl animate-pulse"></div>
            <div className="w-48 h-6 bg-dark-green/50 rounded animate-pulse"></div>
            <div className="w-32 h-4 bg-dark-green/50 rounded animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!song) {
    return null;
  }

  const releaseYear = getReleaseYear(song.releaseDate);

  return (
    <div className="flex items-center justify-center min-h-screen p-6">
      <div className="bg-hookers-green/30 backdrop-blur-sm rounded-3xl p-8 md:p-12 max-w-2xl w-full border border-sage/20 shadow-2xl transition-all duration-300 hover:border-sage/40">
        {/* Artwork Section */}
        <div className="flex justify-center mb-8">
          <div className="relative group">
            {song.artwork && !imageError ? (
              <img
                src={song.artwork}
                alt={`${song.album} cover`}
                className="w-64 h-64 md:w-80 md:h-80 rounded-2xl shadow-2xl object-cover transition-transform duration-300 group-hover:scale-105"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl bg-dark-green/50 flex items-center justify-center">
                <svg className="w-24 h-24 text-sage/50" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 3a1 1 0 00-1.447-.894L8.763 6H5a3 3 0 000 6h.28l1.771 5.316A1 1 0 008 18h1a1 1 0 001-1v-4.382l6.553 3.276A1 1 0 0018 15V3z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* Song Information */}
        <div className="text-center space-y-4 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {song.title}
          </h1>
          <p className="text-xl md:text-2xl text-sage/90 font-medium">
            {song.artist}
          </p>
          <div className="flex items-center justify-center gap-4 text-sage/70 text-sm md:text-base">
            <span>{song.album}</span>
            {releaseYear && (
              <>
                <span className="text-sage/40">•</span>
                <span>{releaseYear}</span>
              </>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={onNewSong}
            className="w-full sm:w-auto px-8 py-4 bg-sage text-dark-green font-semibold rounded-full hover:bg-sage/90 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-sage/50"
          >
            New Song
          </button>
          {song.preview && (
            <a
              href={song.preview}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-hookers-green text-white font-semibold rounded-full hover:bg-hookers-green/80 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-hookers-green/50 text-center"
            >
              Preview
            </a>
          )}
          {song.link && (
            <a
              href={song.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 border-2 border-sage/50 text-sage font-semibold rounded-full hover:border-sage hover:bg-sage/10 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-sage/50 text-center"
            >
              Open in Deezer
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default SongCard;

