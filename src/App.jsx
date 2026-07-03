import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { RecentlyViewedProvider } from './context/RecentlyViewedContext';
import { ToastProvider } from './context/ToastContext';
import Navbar from './components/Navbar';
import BackToTop from './components/BackToTop';
import Home from './pages/Home';
import Movies from './pages/Movies';
import MovieDetails from './pages/MovieDetails';
import Favorites from './pages/Favorites';

/**
 * App - Root component wrapping all providers and router
 */
function App() {
  return (
    <ThemeProvider>
      <FavoritesProvider>
        <RecentlyViewedProvider>
          <ToastProvider>
            <BrowserRouter>
              {/* Sticky navigation */}
              <Navbar />

              {/* Page routes */}
              <main>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/movies" element={<Movies />} />
                  <Route path="/movie/:id" element={<MovieDetails />} />
                  <Route path="/favorites" element={<Favorites />} />
                  {/* 404 fallback */}
                  <Route
                    path="*"
                    element={
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', gap: '16px' }}>
                        <div style={{ fontSize: '5rem' }}>🎬</div>
                        <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '2rem' }}>Page Not Found</h2>
                        <p style={{ color: 'var(--text-secondary)' }}>The page you're looking for doesn't exist.</p>
                        <a href="/" style={{ color: 'var(--accent)', fontWeight: 600 }}>← Go Home</a>
                      </div>
                    }
                  />
                </Routes>
              </main>

              {/* Floating back to top */}
              <BackToTop />
            </BrowserRouter>
          </ToastProvider>
        </RecentlyViewedProvider>
      </FavoritesProvider>
    </ThemeProvider>
  );
}

export default App;
