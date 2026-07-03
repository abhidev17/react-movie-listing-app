# 🎬 CineVerse — Movie Discovery Platform

<div align="center">

![CineVerse](https://img.shields.io/badge/CineVerse-Movie%20Discovery-e50914?style=for-the-badge&logo=netflix&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-v6-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![OMDb API](https://img.shields.io/badge/OMDb-API-f5c518?style=for-the-badge&logo=imdb&logoColor=black)

**A premium Netflix + IMDb + Letterboxd inspired movie discovery platform.**  
Search millions of movies, manage your watchlist, and explore cinematic details — all in one place.

[🚀 Live Demo](#) • [📁 GitHub Repo](https://github.com/abhidev17/react-movie-listing-app) • [🐛 Report Bug](https://github.com/abhidev17/react-movie-listing-app/issues)

</div>

---

## 📸 Screenshots

| Home — Hero & Trending | Movie Details | Favorites |
|:---:|:---:|:---:|
| Auto-rotating cinematic hero | IMDb-style full detail layout | Personal watchlist with LocalStorage |

---

## ✨ Features

### 🎯 Core
- 🔍 **Smart Movie Search** — Search movies, series & episodes via OMDb API with real-time autocomplete suggestions
- 🎬 **Cinematic Hero Banner** — Auto-rotating trending movie carousel every 5 seconds
- 🃏 **Movie Cards** — Dark cinematic cards with hover zoom, type badges, and favorite toggle
- 📄 **Full Movie Details** — IMDb-style detail page with poster, ratings, plot, cast, director, awards & box office
- ❤️ **Favorites / Watchlist** — Add/remove movies, persisted across browser sessions via LocalStorage
- 🕒 **Recently Viewed** — Automatically tracks the last 10 movies you visited

### 🎨 UI/UX
- 🌙 **Dark / Light Mode** — Premium theme toggle, saved in LocalStorage (defaults to system preference)
- 💀 **Skeleton Loading** — Smooth skeleton animation while data is fetching
- 🔔 **Toast Notifications** — Instant feedback when adding/removing favorites
- ⬆️ **Back to Top** — Floating scroll-to-top button appears after scrolling
- 📱 **Fully Responsive** — Desktop → Tablet → Mobile layouts with hamburger menu

### 🔎 Discovery
- 🏷️ **Filter by Type** — Filter results by Movie / Series / Episode
- 🔃 **Sort Results** — Sort by Title (A–Z) or Release Year
- 🔥 **Popular Searches** — Quick-pick trending tags on the home page
- 📄 **Pagination** — "Load More" button to fetch additional pages of results

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **React.js** | 18 | UI Framework |
| **Vite** | 8 | Build tool & dev server |
| **React Router DOM** | v6 | Client-side routing (SPA) |
| **Axios** | latest | HTTP requests to OMDb API |
| **OMDb API** | — | Movie data (search + details) |
| **CSS Custom Properties** | — | Design system + dark/light theming |
| **LocalStorage** | Browser API | Favorites, theme, recently viewed |

---

## 📁 Project Structure

```
cineverse/
├── public/
│   └── cineverse-icon.svg          # Favicon
├── src/
│   ├── api/
│   │   └── omdb.js                 # OMDb API functions & constants
│   ├── components/
│   │   ├── Navbar.jsx              # Sticky nav + hamburger + theme toggle
│   │   ├── MovieCard.jsx           # Cinematic card with hover animations
│   │   ├── SearchBar.jsx           # Search input with autocomplete
│   │   ├── Loader.jsx              # Skeleton loader + fullscreen spinner
│   │   ├── FilterBar.jsx           # Type filter pills + sort dropdown
│   │   └── BackToTop.jsx           # Floating scroll-to-top button
│   ├── context/
│   │   ├── ThemeContext.jsx         # Dark/Light mode provider
│   │   ├── FavoritesContext.jsx     # Favorites state + LocalStorage
│   │   ├── RecentlyViewedContext.jsx # Last 10 viewed movies
│   │   └── ToastContext.jsx         # Toast notification system
│   ├── pages/
│   │   ├── Home.jsx                # Hero + trending + search results
│   │   ├── Movies.jsx              # Dedicated browse/search page
│   │   ├── MovieDetails.jsx        # Full detail page  →  /movie/:id
│   │   └── Favorites.jsx           # Watchlist page   →  /favorites
│   ├── App.jsx                     # Root component + routing
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Global design system (600+ lines)
├── index.html                      # HTML template with SEO meta tags
├── vite.config.js
├── package.json
└── README.md
```

---

## 🗺 Routes

| URL | Page | Description |
|---|---|---|
| `/` | Home | Hero banner, trending movies, popular searches, search results |
| `/movies` | Movies | Dedicated search & browse with filters |
| `/movie/:id` | Movie Details | Full IMDb-style detail view |
| `/favorites` | Favorites | Your personal saved watchlist |

---

## 🔑 OMDb API

This project uses the [OMDb API](https://www.omdbapi.com/) to fetch movie data.

The API key is configured in `src/api/omdb.js`:

```js
const API_KEY = 'your_api_key_here';
```

To get your own free API key:
1. Visit [https://www.omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx)
2. Select the **Free** tier (1,000 requests/day)
3. Verify your email and copy the key
4. Replace the key in `src/api/omdb.js`

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/abhidev17/react-movie-listing-app.git

# 2. Navigate into the project
cd react-movie-listing-app

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open **http://localhost:5173** in your browser. 🎉

### Available Scripts

```bash
npm run dev      # Start dev server with hot reload
npm run build    # Build for production (outputs to /dist)
npm run preview  # Preview the production build locally
```

---

## ☁️ Deployment

### ▲ Vercel (Recommended — Zero Config)

1. Push the code to GitHub (already done ✅)
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import `react-movie-listing-app` from GitHub
4. Vercel auto-detects Vite — click **Deploy**
5. Your app is live in ~60 seconds!

### 📄 GitHub Pages

1. Update `vite.config.js` base path:
   ```js
   base: '/react-movie-listing-app/'
   ```
2. Install the deployment package:
   ```bash
   npm install --save-dev gh-pages
   ```
3. Add scripts to `package.json`:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
4. Deploy:
   ```bash
   npm run deploy
   ```

---

## 🎨 Design System

### Color Palette

| Theme | Background | Cards | Accent |
|---|---|---|---|
| **Dark** | `#0f0f0f` | `#181818` | `#e50914` |
| **Light** | `#f8fafc` | `#ffffff` | `#e50914` |

### Typography
- **Display / Headings** — [Outfit](https://fonts.google.com/specimen/Outfit) (Google Fonts)
- **Body / UI** — [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts)

### Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| > 1200px | 5–6 column grid |
| 768px – 1024px | 3–4 column grid |
| 480px – 768px | 2 column grid |
| < 480px | 1 column |

---

## 🤝 Contributing

Contributions are welcome!

```bash
# Fork → Clone → Branch → Commit → Push → PR

git checkout -b feature/your-feature-name
git commit -m "feat: add your feature"
git push origin feature/your-feature-name
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgements

- [OMDb API](https://www.omdbapi.com/) — The Open Movie Database
- Design inspired by **Netflix**, **IMDb**, and **Letterboxd**
- Built as part of the **μLearn Foundation** task: *Building a Movie Listing Application*

---

<div align="center">

Made with ❤️ by [abhidev17](https://github.com/abhidev17)

⭐ **Star this repo if you found it useful!** ⭐

</div>
