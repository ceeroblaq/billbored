# 🎵 BILLBORED

Billboard-inspired music charts powered by Spotify. Explore global / country charts, genres, moods & trending playlists with a fast Next.js + Tailwind UI.

## ✨ Features

- Hot 100 (playlist-driven)
- Genre browsing & dynamic genre pages
- Chart categories (viral, rising, moods, curated)
- Country dropdown (USA, UK, Global, Canada, Japan, Korea, Australia, Germany, France)
- Resilient playlist search with multi-term fallbacks
- Defensive null filtering for playlist items
- SSR via Next.js App Router + TypeScript
- Tailwind-driven responsive UI with animated gradients

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Spotify Developer Account

### 1. Spotify Credentials
Create an app in the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard) and copy Client ID & Secret.

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create `.env.local`:
```env
SPOTIFY_CLIENT_ID=your_client_id_here
SPOTIFY_CLIENT_SECRET=your_client_secret_here
```

### 4. Run Dev Server
```bash
npm run dev
```
Visit `http://localhost:3000`.

## 🧠 Architecture
- `src/lib/spotify.ts`: Token fetch + playlist search helpers
- `src/lib/genres.ts`: Genre + chart category definitions
- `src/lib/countries.ts`: Country chart metadata & fallback queries
- Dynamic routes: `/genre/[id]`, `/chart/[id]`, `/country/[code]`

## 🔍 Fallback Logic
Country & category pages attempt the primary `searchQuery`; if empty, they iterate `altQueries` to find the first playlist with valid tracks.

## 🛣 Roadmap
- Add personalized OAuth (Release Radar truly personalized)
- Expand regional charts (Latin America, India, Nordics, Africa)
- Cache layer (edge / Redis) for playlist results
- Improved ranking heuristics across differing playlist formats
- Mobile menu with country selection & search

## 📝 Contributing
PRs welcome for new playlists, UI polish, accessibility and performance tweaks.

## 📄 License
MIT (see LICENSE if added).

