import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { searchMovies, POPULAR_SEARCHES } from '../api/omdb';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import Loader from '../components/Loader';
import FilterBar from '../components/FilterBar';

/**
 * Movies Page (/movies) - dedicated search/browse page
 */
const Movies = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || 'batman');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [totalResults, setTotalResults] = useState(0);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [filterType, setFilterType] = useState('');
  const [sortBy, setSortBy] = useState('');

  const performSearch = useCallback(async (q, pageNum = 1, type = '') => {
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
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const q = searchParams.get('q') || 'batman';
    setQuery(q);
    performSearch(q, 1, filterType);
  }, [searchParams]);

  const handleSearch = (q) => {
    setQuery(q);
    setPage(1);
    setSortBy('');
    setSearchParams({ q });
  };

  const handleFilterChange = (type) => {
    setFilterType(type);
    performSearch(query, 1, type);
  };

  const handleLoadMore = () => performSearch(query, page + 1, filterType);

  const sortedMovies = [...movies].sort((a, b) => {
    if (sortBy === 'title') return a.Title.localeCompare(b.Title);
    if (sortBy === 'year') return parseInt(b.Year) - parseInt(a.Year);
    return 0;
  });

  return (
    <div className="movies-page">
      {/* Page header */}
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">🎬 Browse Movies</h1>
          <p className="page-subtitle">Search through millions of movies and series</p>
          <SearchBar onSearch={handleSearch} initialValue={query} />
        </div>
      </div>

      <div className="container">
        {/* Quick picks */}
        <div className="quick-picks">
          <span className="quick-label">Quick picks:</span>
          {POPULAR_SEARCHES.slice(0, 6).map((tag) => (
            <button
              key={tag}
              className="popular-tag small"
              onClick={() => handleSearch(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Filter bar */}
        <FilterBar
          filterType={filterType}
          onFilterChange={handleFilterChange}
          sortBy={sortBy}
          onSortChange={setSortBy}
          totalResults={totalResults}
        />

        {/* Loading */}
        {loading && movies.length === 0 && <Loader count={8} />}

        {/* Error */}
        {error && !loading && (
          <div className="empty-state">
            <div className="empty-icon">🎭</div>
            <h3>Something went wrong</h3>
            <p>{error}</p>
            <button className="btn-primary" onClick={() => performSearch(query)}>
              Retry
            </button>
          </div>
        )}

        {/* No results */}
        {!loading && !error && sortedMovies.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">🎥</div>
            <h3>No Results Found</h3>
            <p>Try searching for a different title</p>
          </div>
        )}

        {/* Grid */}
        {sortedMovies.length > 0 && (
          <>
            <div className="movies-grid">
              {sortedMovies.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
            </div>
            {hasMore && (
              <div className="load-more-wrapper">
                {loading ? (
                  <div className="mini-loader" />
                ) : (
                  <button className="btn-load-more" onClick={handleLoadMore}>
                    Load More
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Movies;
