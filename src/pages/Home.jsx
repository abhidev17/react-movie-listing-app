import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { searchMovies, TRENDING_TITLES, POPULAR_SEARCHES } from '../api/omdb';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import Loader from '../components/Loader';
import FilterBar from '../components/FilterBar';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';

/**
 * Home Page - Hero section, trending movies, search results
 */
const Home = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { recentlyViewed } = useRecentlyViewed();

  // Search state
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [totalResults, setTotalResults] = useState(0);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  // Filter + sort state
  const [filterType, setFilterType] = useState('');
  const [sortBy, setSortBy] = useState('');

  // Trending section
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [trendingLoading, setTrendingLoading] = useState(true);

  // Hero banner index (cycle through trending)
  const [heroIndex, setHeroIndex] = useState(0);

  // Load trending movies on mount
  useEffect(() => {
    const loadTrending = async () => {
      try {
        setTrendingLoading(true);
        const results = await Promise.allSettled(
          TRENDING_TITLES.slice(0, 8).map((title) => searchMovies(title))
        );
        const movies = results
          .filter((r) => r.status === 'fulfilled' && r.value.Search)
          .map((r) => r.value.Search[0])
          .filter(Boolean);
        setTrendingMovies(movies);
      } catch {
        // Silently fail for trending
      } finally {
        setTrendingLoading(false);
      }
    };
    loadTrending();
  }, []);

  // Auto-cycle hero banner
  useEffect(() => {
    if (trendingMovies.length === 0) return;
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % trendingMovies.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [trendingMovies]);

  // Run search when query in URL params changes
  useEffect(() => {
    const q = searchParams.get('q');
    if (q) {
      setQuery(q);
      performSearch(q, 1, filterType);
    }
  }, [searchParams]);

  // Perform search
  const performSearch = useCallback(async (q, pageNum = 1, type = filterType) => {
    if (!q.trim()) return;
    setLoading(true);
    setError('');
    if (pageNum === 1) setMovies([]);

    try {
      const data = await searchMovies(q, type, pageNum);
      const results = data.Search || [];
      setMovies((prev) => pageNum === 1 ? results : [...prev, ...results]);
      setTotalResults(parseInt(data.totalResults) || 0);
      setHasMore((pageNum * 10) < parseInt(data.totalResults));
      setPage(pageNum);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [filterType]);

  // Handle new search from SearchBar
  const handleSearch = (q) => {
    setQuery(q);
    setPage(1);
    setSortBy('');
    setSearchParams({ q });
    performSearch(q, 1, filterType);
  };

  // Load more (pagination)
  const handleLoadMore = () => {
    performSearch(query, page + 1, filterType);
  };

  // Re-search when filter changes
  const handleFilterChange = (type) => {
    setFilterType(type);
    if (query) performSearch(query, 1, type);
  };

  // Sort movies client-side
  const sortedMovies = [...movies].sort((a, b) => {
    if (sortBy === 'title') return a.Title.localeCompare(b.Title);
    if (sortBy === 'year') return parseInt(b.Year) - parseInt(a.Year);
    return 0;
  });

  const heroMovie = trendingMovies[heroIndex];

  return (
    <div className="home-page">
      {/* ===== HERO SECTION ===== */}
      <section
        className="hero"
        style={{
          backgroundImage: heroMovie?.Poster && heroMovie.Poster !== 'N/A'
            ? `url(${heroMovie.Poster})`
            : undefined,
        }}
      >
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-badge">🎬 Movie Discovery Platform</div>
          <h1 className="hero-title">
            <span className="hero-accent">Cine</span>Verse
          </h1>
          <p className="hero-subtitle">
            Discover movies, ratings, stories and your favorites
          </p>
          {heroMovie && (
            <p className="hero-featured">
              ✨ Featured: <strong>{heroMovie.Title}</strong> ({heroMovie.Year})
            </p>
          )}

          {/* Search bar inside hero */}
          <div className="hero-search">
            <SearchBar onSearch={handleSearch} initialValue={query} />
          </div>

          {/* Hero dots */}
          {trendingMovies.length > 0 && (
            <div className="hero-dots">
              {trendingMovies.map((_, i) => (
                <button
                  key={i}
                  className={`hero-dot ${i === heroIndex ? 'active' : ''}`}
                  onClick={() => setHeroIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===== POPULAR SEARCHES ===== */}
      {!query && (
        <section className="popular-section">
          <div className="container">
            <h2 className="section-title">🔥 Popular Searches</h2>
            <div className="popular-tags">
              {POPULAR_SEARCHES.map((tag) => (
                <button
                  key={tag}
                  className="popular-tag"
                  onClick={() => handleSearch(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== TRENDING SECTION ===== */}
      {!query && (
        <section className="trending-section">
          <div className="container">
            <h2 className="section-title">🎬 Trending Now</h2>
            {trendingLoading ? (
              <Loader count={4} />
            ) : (
              <div className="movies-grid">
                {trendingMovies.map((movie) => (
                  <MovieCard key={movie.imdbID} movie={movie} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ===== RECENTLY VIEWED ===== */}
      {!query && recentlyViewed.length > 0 && (
        <section className="recently-section">
          <div className="container">
            <h2 className="section-title">🕒 Recently Viewed</h2>
            <div className="movies-grid">
              {recentlyViewed.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== SEARCH RESULTS ===== */}
      {query && (
        <section className="results-section">
          <div className="container">
            <h2 className="section-title">
              🔍 Results for "<span className="accent">{query}</span>"
            </h2>

            {/* Filter + Sort bar */}
            <FilterBar
              filterType={filterType}
              onFilterChange={handleFilterChange}
              sortBy={sortBy}
              onSortChange={setSortBy}
              totalResults={totalResults}
            />

            {/* Loading skeleton */}
            {loading && movies.length === 0 && <Loader count={8} />}

            {/* Error state */}
            {error && !loading && (
              <div className="empty-state">
                <div className="empty-icon">🎭</div>
                <h3>Oops! Something went wrong</h3>
                <p>{error}</p>
                <button className="btn-primary" onClick={() => performSearch(query)}>
                  Try Again
                </button>
              </div>
            )}

            {/* No results state */}
            {!loading && !error && sortedMovies.length === 0 && query && (
              <div className="empty-state">
                <div className="empty-icon">🎥</div>
                <h3>No Movies Found</h3>
                <p>We couldn't find any results for "<strong>{query}</strong>"</p>
                <p className="empty-hint">Try a different title or check your spelling</p>
              </div>
            )}

            {/* Results grid */}
            {sortedMovies.length > 0 && (
              <>
                <div className="movies-grid">
                  {sortedMovies.map((movie) => (
                    <MovieCard key={movie.imdbID} movie={movie} />
                  ))}
                </div>

                {/* Load more */}
                {hasMore && (
                  <div className="load-more-wrapper">
                    {loading ? (
                      <div className="mini-loader" />
                    ) : (
                      <button className="btn-load-more" onClick={handleLoadMore}>
                        Load More Movies
                      </button>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
