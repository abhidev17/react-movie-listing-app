/**
 * Loader component - skeleton loading animation for movie cards
 * @param {number} count - Number of skeleton cards to show
 */
const Loader = ({ count = 8 }) => {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton skeleton-poster" />
          <div className="skeleton-body">
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-subtitle" />
            <div className="skeleton skeleton-btn" />
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * FullScreenLoader - large centered spinner
 */
export const FullScreenLoader = () => (
  <div className="fullscreen-loader">
    <div className="spinner">
      <div className="spinner-ring" />
      <span className="spinner-logo">🎬</span>
    </div>
    <p className="loading-text">Loading...</p>
  </div>
);

export default Loader;
