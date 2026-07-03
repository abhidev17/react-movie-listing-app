import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../context/ToastContext';

/**
 * Favorites Page (/favorites)
 * Shows all movies saved to favorites via LocalStorage
 */
const Favorites = () => {
  const { favorites, removeFavorite } = useFavorites();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleRemove = (movie) => {
    removeFavorite(movie.imdbID);
    showToast(`Removed "${movie.Title}" from favorites`, 'info');
  };

  return (
    <div className="favorites-page">
      {/* Header */}
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">❤️ My Favorites</h1>
          <p className="page-subtitle">
            {favorites.length > 0
              ? `You have ${favorites.length} saved movie${favorites.length !== 1 ? 's' : ''}`
              : 'Your personal movie collection'}
          </p>
        </div>
      </div>

      <div className="container">
        {/* Empty state */}
        {favorites.length === 0 ? (
          <div className="empty-state favorites-empty">
            <div className="empty-icon-large">🎬</div>
            <h3>No Favorites Yet</h3>
            <p>Start adding movies you love to see them here</p>
            <button className="btn-primary" onClick={() => navigate('/')}>
              Discover Movies
            </button>
          </div>
        ) : (
          <>
            {/* Clear all button */}
            <div className="favorites-actions">
              <span className="favorites-count">{favorites.length} Movies</span>
            </div>

            {/* Favorites grid */}
            <div className="movies-grid">
              {favorites.map((movie) => (
                <FavoriteCard
                  key={movie.imdbID}
                  movie={movie}
                  onRemove={() => handleRemove(movie)}
                  onDetails={() => navigate(`/movie/${movie.imdbID}`)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

/**
 * FavoriteCard - custom card for favorites page with remove button
 */
const FavoriteCard = ({ movie, onRemove, onDetails }) => {
  const posterUrl =
    movie.Poster && movie.Poster !== 'N/A'
      ? movie.Poster
      : `https://via.placeholder.com/300x450/1a1a2e/e50914?text=${encodeURIComponent(movie.Title)}`;

  const typeColors = {
    movie: 'badge-movie',
    series: 'badge-series',
    episode: 'badge-episode',
  };

  return (
    <article className="movie-card" onClick={onDetails}>
      <div className="card-poster-wrapper">
        <img
          src={posterUrl}
          alt={`${movie.Title} poster`}
          className="card-poster"
          loading="lazy"
        />
        <div className="card-overlay">
          <button
            className="btn-icon btn-favorite favorited"
            onClick={(e) => { e.stopPropagation(); onRemove(); }}
            aria-label="Remove from favorites"
            title="Remove from favorites"
          >
            ❤️
          </button>
        </div>
        <span className={`type-badge ${typeColors[movie.Type] || 'badge-movie'}`}>
          {movie.Type === 'series' ? '📺 Series' : '🎬 Movie'}
        </span>
      </div>
      <div className="card-body">
        <h3 className="card-title" title={movie.Title}>{movie.Title}</h3>
        <div className="card-meta">
          <span className="card-year">📅 {movie.Year}</span>
        </div>
        <div className="card-actions">
          <button className="btn-details" onClick={(e) => { e.stopPropagation(); onDetails(); }}>
            View Details
          </button>
          <button
            className="btn-remove"
            onClick={(e) => { e.stopPropagation(); onRemove(); }}
          >
            Remove
          </button>
        </div>
      </div>
    </article>
  );
};

export default Favorites;
