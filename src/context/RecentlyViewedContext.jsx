import { createContext, useContext, useState, useEffect } from 'react';

const RecentlyViewedContext = createContext();

export const RecentlyViewedProvider = ({ children }) => {
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try {
      const saved = localStorage.getItem('cineverse-recently-viewed');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('cineverse-recently-viewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  // Add movie to recently viewed (max 10, most recent first)
  const addRecentlyViewed = (movie) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((m) => m.imdbID !== movie.imdbID);
      return [movie, ...filtered].slice(0, 10);
    });
  };

  return (
    <RecentlyViewedContext.Provider value={{ recentlyViewed, addRecentlyViewed }}>
      {children}
    </RecentlyViewedContext.Provider>
  );
};

export const useRecentlyViewed = () => useContext(RecentlyViewedContext);
