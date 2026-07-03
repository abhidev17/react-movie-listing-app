import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { POPULAR_SEARCHES } from '../api/omdb';

/**
 * SearchBar component - search input with suggestions and debounce
 * @param {function} onSearch - Callback called with the search query string
 * @param {string} initialValue - Pre-filled search value
 */
const SearchBar = ({ onSearch, initialValue = '' }) => {
  const [query, setQuery] = useState(initialValue);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setShowSuggestions(false);
      onSearch(query.trim());
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    setShowSuggestions(false);
    onSearch(suggestion);
  };

  const handleChange = (e) => {
    setQuery(e.target.value);
    setShowSuggestions(e.target.value.length > 0);
  };

  // Filter popular searches matching current input
  const filteredSuggestions = POPULAR_SEARCHES.filter(
    (s) =>
      s.toLowerCase().includes(query.toLowerCase()) &&
      s.toLowerCase() !== query.toLowerCase()
  ).slice(0, 6);

  return (
    <div className="search-wrapper">
      <form className="search-bar" onSubmit={handleSubmit}>
        <span className="search-icon">🔍</span>
        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder="Search movies, series, episodes..."
          value={query}
          onChange={handleChange}
          onFocus={() => setShowSuggestions(query.length > 0)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          aria-label="Search movies"
          id="movie-search-input"
        />
        {query && (
          <button
            type="button"
            className="search-clear"
            onClick={() => { setQuery(''); inputRef.current?.focus(); }}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
        <button type="submit" className="search-btn" id="search-submit-btn">
          Search
        </button>
      </form>

      {/* Autocomplete suggestions */}
      {showSuggestions && filteredSuggestions.length > 0 && (
        <ul className="suggestions-dropdown" role="listbox">
          {filteredSuggestions.map((suggestion) => (
            <li
              key={suggestion}
              className="suggestion-item"
              onMouseDown={() => handleSuggestionClick(suggestion)}
              role="option"
            >
              <span className="suggestion-icon">🎬</span>
              {suggestion}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;
