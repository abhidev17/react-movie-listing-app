// OMDb API Configuration
// Get your free API key at: https://www.omdbapi.com/apikey.aspx
import axios from 'axios';

const API_KEY = '3370701a'; // OMDb API key
const BASE_URL = 'https://www.omdbapi.com/';

// Axios instance
const omdb = axios.create({
  baseURL: BASE_URL,
  params: { apikey: API_KEY },
});

/**
 * Search movies by title (returns list of results)
 * @param {string} query - Movie title to search
 * @param {string} type - 'movie' | 'series' | 'episode' | '' (all)
 * @param {number} page - Pagination page number
 */
export const searchMovies = async (query, type = '', page = 1) => {
  try {
    const response = await omdb.get('/', {
      params: { s: query, type: type || undefined, page },
    });
    if (response.data.Response === 'False') {
      throw new Error(response.data.Error || 'No results found');
    }
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get full movie details by IMDb ID
 * @param {string} imdbId - IMDb ID (e.g. 'tt1234567')
 */
export const getMovieById = async (imdbId) => {
  try {
    const response = await omdb.get('/', {
      params: { i: imdbId, plot: 'full' },
    });
    if (response.data.Response === 'False') {
      throw new Error(response.data.Error || 'Movie not found');
    }
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Trending / featured movies (curated list for hero section)
 */
export const TRENDING_TITLES = [
  'Interstellar',
  'The Dark Knight',
  'Inception',
  'Avengers: Endgame',
  'Dune',
  'Oppenheimer',
  'The Batman',
  'Top Gun: Maverick',
];

/**
 * Popular search suggestions
 */
export const POPULAR_SEARCHES = [
  'Batman', 'Spider-Man', 'Avengers', 'Interstellar',
  'Inception', 'The Godfather', 'Joker', 'Dune',
  'Oppenheimer', 'The Matrix',
];
