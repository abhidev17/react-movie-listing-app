import { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  // Load favorites from localStorage on mount
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('cineverse-favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Persist favorites to localStorage on change
  useEffect(() => {
    localStorage.setItem('cineverse-favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Add a movie to favorites
  const addFavorite = (movie) => {
    setFavorites((prev) => {
      if (prev.find((m) => m.imdbID === movie.imdbID)) return prev;
      return [...prev, movie];
    });
  };

  // Remove a movie from favorites
  const removeFavorite = (imdbID) => {
    setFavorites((prev) => prev.filter((m) => m.imdbID !== imdbID));
  };

  // Check if a movie is in favorites
  const isFavorite = (imdbID) => favorites.some((m) => m.imdbID === imdbID);

  // Toggle favorite status
  const toggleFavorite = (movie) => {
    if (isFavorite(movie.imdbID)) {
      removeFavorite(movie.imdbID);
      return false;
    } else {
      addFavorite(movie);
      return true;
    }
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

// Custom hook for consuming favorites
export const useFavorites = () => useContext(FavoritesContext);
