import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../context/ToastContext';

/**
 * MovieCard - displays a movie in a cinematic card with hover effects
 * @param {object} movie - OMDb movie search result object
 */
const MovieCard = ({ movie }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);

  const favorited = isFavorite(movie.imdbID);

  // Handle favorite toggle with toast notification
  const handleFavorite = (e) => {
    e.stopPropagation();
    const added = toggleFavorite(movie);
    showToast(
      added ? `Added "${movie.Title}" to favorites!` : `Removed "${movie.Title}" from favorites`,
      added ? 'success' : 'info'
    );
  };

  // Navigate to movie details page
  const handleDetails = (e) => {
    e.stopPropagation();
    navigate(`/movie/${movie.imdbID}`);
  };

  // Poster image fallback
  const posterUrl =
    movie.Poster && movie.Poster !== 'N/A' && !imgError
      ? movie.Poster
      : `https://via.placeholder.com/300x450/1a1a2e/e50914?text=${encodeURIComponent(movie.Title)}`;

  // Type badge color
  const typeColors = {
    movie: 'badge-movie',
    series: 'badge-series',
    episode: 'badge-episode',
  };

  return (
    <article className="movie-card" onClick={() => navigate(`/movie/${movie.imdbID}`)}>
      {/* Poster */}
      <div className="card-poster-wrapper">
        <img
          src={posterUrl}
          alt={`${movie.Title} poster`}
          className="card-poster"
          onError={() => setImgError(true)}
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div className="card-overlay">
          <button
            className={`btn-icon btn-favorite ${favorited ? 'favorited' : ''}`}
            onClick={handleFavorite}
            aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
            title={favorited ? 'Remove from favorites' : 'Add to favorites'}
          >
            {favorited ? '❤️' : '🤍'}
          </button>
        </div>

        {/* Type badge */}
        <span className={`type-badge ${typeColors[movie.Type] || 'badge-movie'}`}>
          {movie.Type === 'series' ? '📺 Series' : movie.Type === 'episode' ? '🎞 Episode' : '🎬 Movie'}
        </span>
      </div>

      {/* Card info */}
      <div className="card-body">
        <h3 className="card-title" title={movie.Title}>{movie.Title}</h3>
        <div className="card-meta">
          <span className="card-year">📅 {movie.Year}</span>
        </div>
        <div className="card-actions">
          <button className="btn-details" onClick={handleDetails}>
            View Details
          </button>
        </div>
      </div>
    </article>
  );
};

export default MovieCard;
