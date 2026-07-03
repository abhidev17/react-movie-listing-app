/**
 * FilterBar component - filter by type and sort options
 * @param {string} filterType - Current filter type ('movie' | 'series' | 'episode' | '')
 * @param {function} onFilterChange - Callback for filter type change
 * @param {string} sortBy - Current sort ('year' | 'title' | '')
 * @param {function} onSortChange - Callback for sort change
 * @param {number} totalResults - Total results count for display
 */
const FilterBar = ({ filterType, onFilterChange, sortBy, onSortChange, totalResults }) => {
  const types = [
    { value: '', label: '🎭 All' },
    { value: 'movie', label: '🎬 Movies' },
    { value: 'series', label: '📺 Series' },
    { value: 'episode', label: '🎞 Episodes' },
  ];

  const sorts = [
    { value: '', label: 'Default' },
    { value: 'title', label: 'Title A-Z' },
    { value: 'year', label: 'Year' },
  ];

  return (
    <div className="filter-bar">
      {/* Results count */}
      {totalResults > 0 && (
        <span className="results-count">
          {totalResults.toLocaleString()} results
        </span>
      )}

      {/* Type filter pills */}
      <div className="filter-group">
        {types.map((type) => (
          <button
            key={type.value}
            className={`filter-pill ${filterType === type.value ? 'active' : ''}`}
            onClick={() => onFilterChange(type.value)}
          >
            {type.label}
          </button>
        ))}
      </div>

      {/* Sort selector */}
      <div className="sort-group">
        <label htmlFor="sort-select" className="sort-label">Sort by:</label>
        <select
          id="sort-select"
          className="sort-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          {sorts.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
