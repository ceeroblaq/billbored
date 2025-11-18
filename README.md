# 🎵 BILLBORED

A funky, sporty music chart website inspired by Billboard, powered by the Spotify API. Browse hot tracks, explore genres, and discover your next favorite song!

## ✨ Features

- **Hot 100 Chart**: View the top 100 trending tracks from Spotify
- **Genre Browse**: Explore 10+ music genres with custom-styled category pages
- **Spotify Integration**: Direct links to play tracks on Spotify
- **Responsive Design**: Beautiful, funky UI with gradient colors and smooth animations
- **Server-Side Rendering**: Fast performance with Next.js App Router

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- A Spotify Developer account

### 1. Get Spotify API Credentials

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Create a new app
3. Copy your **Client ID** and **Client Secret**

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Edit `.env.local` and add your Spotify credentials:

```env
NEXT_PUBLIC_SPOTIFY_CLIENT_ID=your_client_id_here
SPOTIFY_CLIENT_SECRET=your_client_secret_here
NEXT_PUBLIC_REDIRECT_URI=http://localhost:3000/api/callback
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
