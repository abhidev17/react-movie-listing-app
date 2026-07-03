import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieById } from '../api/omdb';
import { useFavorites } from '../context/FavoritesContext';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import { useToast } from '../context/ToastContext';
import { FullScreenLoader } from '../components/Loader';

/**
 * MovieDetails Page (/movie/:id)
 * Displays full IMDb-style movie detail layout
 */
const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addRecentlyViewed } = useRecentlyViewed();
  const { showToast } = useToast();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [imgError, setImgError] = useState(false);

  // Fetch movie details
  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      setError('');
      window.scrollTo(0, 0);
      try {
        const data = await getMovieById(id);
        setMovie(data);
        // Add to recently viewed (lightweight object)
        addRecentlyViewed({
          imdbID: data.imdbID,
          Title: data.Title,
          Year: data.Year,
          Poster: data.Poster,
          Type: data.Type,
        });
      } catch (err) {
        setError(err.message || 'Failed to load movie details');
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) return <FullScreenLoader />;

  if (error) {
    return (
      <div className="details-error container">
        <div className="empty-state">
          <div className="empty-icon">🎭</div>
          <h3>Movie Not Found</h3>
          <p>{error}</p>
          <button className="btn-primary" onClick={() => navigate(-1)}>
            ← Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!movie) return null;

  const favorited = isFavorite(movie.imdbID);

  const handleFavorite = () => {
    const added = toggleFavorite({
      imdbID: movie.imdbID,
      Title: movie.Title,
      Year: movie.Year,
      Poster: movie.Poster,
      Type: movie.Type,
    });
    showToast(
      added ? `Added "${movie.Title}" to favorites!` : `Removed "${movie.Title}" from favorites`,
      added ? 'success' : 'info'
    );
  };

  // Parse IMDb rating to render stars
  const rating = parseFloat(movie.imdbRating) || 0;
  const stars = Math.round(rating / 2); // Convert 10-scale to 5-star

  const posterUrl =
    movie.Poster && movie.Poster !== 'N/A' && !imgError
      ? movie.Poster
      : `https://via.placeholder.com/400x600/1a1a2e/e50914?text=${encodeURIComponent(movie.Title)}`;

  return (
    <div className="details-page">
      {/* Background blur using poster */}
      {movie.Poster && movie.Poster !== 'N/A' && (
        <div
          className="details-bg"
          style={{ backgroundImage: `url(${movie.Poster})` }}
        />
      )}

      <div className="details-container container">
        {/* Back button */}
        <button className="btn-back" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="details-content">
          {/* Poster column */}
          <div className="details-poster-col">
            <div className="details-poster-wrapper">
              <img
                src={posterUrl}
                alt={`${movie.Title} poster`}
                className="details-poster"
                onError={() => setImgError(true)}
              />
            </div>

            {/* Favorite button */}
            <button
              className={`btn-favorite-large ${favorited ? 'favorited' : ''}`}
              onClick={handleFavorite}
              id="details-favorite-btn"
            >
              {favorited ? '❤️ In Favorites' : '🤍 Add to Favorites'}
            </button>
          </div>

          {/* Info column */}
          <div className="details-info-col">
            {/* Title & year */}
            <h1 className="details-title">{movie.Title}</h1>
            <div className="details-meta-row">
              <span className="details-year">📅 {movie.Year}</span>
              {movie.Rated && movie.Rated !== 'N/A' && (
                <span className="details-rated">{movie.Rated}</span>
              )}
              {movie.Runtime && movie.Runtime !== 'N/A' && (
                <span className="details-runtime">⏱ {movie.Runtime}</span>
              )}
            </div>

            {/* Genre tags */}
            {movie.Genre && movie.Genre !== 'N/A' && (
              <div className="genre-tags">
                {movie.Genre.split(',').map((g) => (
                  <span key={g.trim()} className="genre-tag">
                    {g.trim()}
                  </span>
                ))}
              </div>
            )}

            {/* IMDb Rating */}
            {movie.imdbRating && movie.imdbRating !== 'N/A' && (
              <div className="rating-block">
                <div className="imdb-badge">
                  <span className="imdb-label">IMDb</span>
                  <span className="imdb-score">{movie.imdbRating}</span>
                  <span className="imdb-max">/10</span>
                </div>
                <div className="stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={`star ${i < stars ? 'filled' : ''}`}>
                      ★
                    </span>
                  ))}
                </div>
                {movie.imdbVotes && movie.imdbVotes !== 'N/A' && (
                  <span className="votes">{movie.imdbVotes} votes</span>
                )}
              </div>
            )}

            {/* Plot */}
            {movie.Plot && movie.Plot !== 'N/A' && (
              <div className="details-section">
                <h3 className="details-section-title">📖 Plot</h3>
                <p className="details-plot">{movie.Plot}</p>
              </div>
            )}

            {/* Details grid */}
            <div className="details-grid">
              {movie.Director && movie.Director !== 'N/A' && (
                <DetailItem label="🎬 Director" value={movie.Director} />
              )}
              {movie.Writer && movie.Writer !== 'N/A' && (
                <DetailItem label="✍️ Writer" value={movie.Writer} />
              )}
              {movie.Actors && movie.Actors !== 'N/A' && (
                <DetailItem label="🎭 Actors" value={movie.Actors} />
              )}
              {movie.Released && movie.Released !== 'N/A' && (
                <DetailItem label="📅 Released" value={movie.Released} />
              )}
              {movie.Language && movie.Language !== 'N/A' && (
                <DetailItem label="🗣 Language" value={movie.Language} />
              )}
              {movie.Country && movie.Country !== 'N/A' && (
                <DetailItem label="🌍 Country" value={movie.Country} />
              )}
              {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
                <DetailItem label="💰 Box Office" value={movie.BoxOffice} />
              )}
              {movie.Production && movie.Production !== 'N/A' && (
                <DetailItem label="🏢 Production" value={movie.Production} />
              )}
            </div>

            {/* Awards */}
            {movie.Awards && movie.Awards !== 'N/A' && (
              <div className="awards-block">
                <span className="awards-icon">🏆</span>
                <p className="awards-text">{movie.Awards}</p>
              </div>
            )}

            {/* Ratings from other sources */}
            {movie.Ratings && movie.Ratings.length > 0 && (
              <div className="other-ratings">
                <h4 className="other-ratings-title">Ratings</h4>
                <div className="ratings-list">
                  {movie.Ratings.map((r) => (
                    <div key={r.Source} className="rating-item">
                      <span className="rating-source">{r.Source}</span>
                      <span className="rating-value">{r.Value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Reusable detail row item
const DetailItem = ({ label, value }) => (
  <div className="detail-item">
    <span className="detail-label">{label}</span>
    <span className="detail-value">{value}</span>
  </div>
);

export default MovieDetails;
