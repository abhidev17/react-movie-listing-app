# 🎬 CineVerse - Movie Discovery Platform

> A premium Netflix + IMDb + Letterboxd inspired movie discovery platform built with React.js and the OMDb API.

![CineVerse Banner](https://via.placeholder.com/1280x400/0f0f0f/e50914?text=CineVerse+%7C+Movie+Discovery+Platform)

---

## ✨ Features

- 🔍 **Movie Search** — Search millions of movies, series and episodes via OMDb API
- 🎬 **Hero Banner** — Auto-rotating trending movie carousel with cinematic background
- 🃏 **Movie Cards** — Beautiful dark cinematic cards with hover zoom animations
- 📄 **Movie Details** — Full IMDb-style detail page with ratings, plot, cast, awards
- ❤️ **Favorites / Watchlist** — Save and manage your favorites (persisted via LocalStorage)
- 🕒 **Recently Viewed** — Track the last 10 movies you visited
- 🌙 **Dark / Light Mode** — Premium theme toggle with LocalStorage persistence
- 🔎 **Filter & Sort** — Filter by Movie/Series/Episode, sort by Year or Title
- 📑 **Popular Searches** — Quick pick tags for popular titles
- ⚡ **Skeleton Loading** — Smooth skeleton animation while fetching data
- 🔔 **Toast Notifications** — Feedback messages for favorites actions
- ⬆️ **Back to Top** — Floating scroll-to-top button
- 📱 **Fully Responsive** — Desktop grid → Tablet 3-col → Mobile 1-col

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **React.js 18** | UI Framework |
| **Vite** | Build tool & dev server |
| **React Router DOM v6** | Client-side routing |
| **Axios** | HTTP requests |
| **OMDb API** | Movie data source |
| **CSS Custom Properties** | Design system & theming |
| **LocalStorage** | Favorites & preferences persistence |

---

## 📁 Project Structure

```
cineverse/
├── public/
│   └── cineverse-icon.svg
├── src/
│   ├── api/
│   │   └── omdb.js              # OMDb API functions
│   ├── components/
│   │   ├── Navbar.jsx           # Sticky top navigation
│   │   ├── MovieCard.jsx        # Cinematic movie card
│   │   ├── SearchBar.jsx        # Search with suggestions
│   │   ├── Loader.jsx           # Skeleton + spinner loaders
│   │   ├── FilterBar.jsx        # Type filter + sort controls
│   │   └── BackToTop.jsx        # Scroll to top button
│   ├── context/
│   │   ├── ThemeContext.jsx      # Dark/Light mode
│   │   ├── FavoritesContext.jsx  # Favorites management
│   │   ├── RecentlyViewedContext.jsx
│   │   └── ToastContext.jsx     # Toast notifications
│   ├── pages/
│   │   ├── Home.jsx             # Hero + trending + search
│   │   ├── Movies.jsx           # Browse/search page
│   │   ├── MovieDetails.jsx     # Full detail page (/movie/:id)
│   │   └── Favorites.jsx        # Saved movies (/favorites)
│   ├── App.jsx                  # Root component + routing
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global design system
├── index.html
├── vite.config.js
└── package.json
```

---

## 🔑 OMDb API Setup

1. Visit [https://www.omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx)
2. Register for a free API key
3. Open `src/api/omdb.js`
4. Replace `ae890c2a` with your API key:

```js
const API_KEY = 'YOUR_API_KEY_HERE';
```

> ⚠️ The free tier allows **1,000 requests/day**. For production, upgrade to a paid plan.

---

## 🚀 Installation & Running

```bash
# Clone the repository
git clone https://github.com/yourusername/cineverse.git
cd cineverse

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🏗 Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

---

## ☁️ Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project
3. Select the GitHub repo
4. Vercel auto-detects Vite — click **Deploy**

### GitHub Pages

1. Update `vite.config.js`:
   ```js
   base: '/cineverse/'
   ```
2. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```
3. Add to `package.json` scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
4. Deploy:
   ```bash
   npm run deploy
   ```

---

## 📱 Responsive Design

| Breakpoint | Layout |
|---|---|
| Desktop (>1200px) | 5-6 column grid |
| Tablet (768-1024px) | 3-4 column grid |
| Mobile (480-768px) | 2 column grid |
| Mobile (<480px) | 1 column |

---

## 🎨 Design System

### Dark Theme (Default)
- Background: `#0f0f0f`
- Cards: `#181818`
- Accent: `#e50914` (Netflix Red)

### Light Theme
- Background: `#f8fafc`
- Cards: `#ffffff`
- Accent: `#e50914`

---

## 📸 Screenshots

| Home - Hero | Movie Details | Favorites |
|---|---|---|
| Trending carousel with search | Full IMDb-style layout | Personal watchlist |

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

MIT License — feel free to use this for your portfolio or μLearn submission!

---

## 🙏 Acknowledgements

- [OMDb API](https://www.omdbapi.com/) for movie data
- Design inspired by Netflix, IMDb, and Letterboxd
- Built for the μLearn Foundation task: **Building a Movie Listing Application**

---

*Made with ❤️ and 🎬 by [Your Name]*
