import { getSpotifyAccessToken, getTopTracks, type SpotifyTrack } from '@/lib/spotify';
import ChartCard from '@/components/ChartCard';
import Link from 'next/link';
import { Suspense } from 'react';
import LoadingSpinner from '@/components/LoadingSpinner';

async function HotChart() {
  let tracks: SpotifyTrack[] = [];
  let hasError = false;
  try {
    const accessToken = await getSpotifyAccessToken();
    tracks = await getTopTracks(accessToken);
  } catch (err) {
    hasError = true;
    console.error('❌ Failed to fetch HotChart data:', err);
  }

  if (hasError) {
    return (
      <div className="bg-red-500/10 border border-red-500 rounded-lg p-6 text-center">
        <p className="text-red-400 font-bold mb-2">⚠️ Unable to load chart</p>
        <p className="text-gray-400 text-sm">
          Something went wrong fetching tracks. Check server logs for details.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6">
      {tracks
        .filter((t) => !!t && !!t.id)
        .slice(0, 100)
        .map((track, index) => (
        <ChartCard
          key={track.id}
          track={track}
          rank={index + 1}
          previousRank={index > 0 ? index : undefined}
        />
        ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-cyan-500/20 blur-3xl -z-10"></div>
        
        <h1 className="text-6xl md:text-8xl font-black mb-4 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient font-[family-name:var(--font-righteous)]">
          HOT 100
        </h1>
        <p className="text-xl text-gray-300 mb-6">
          The biggest hits powered by Spotify 🔥
        </p>
        
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/charts"
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold px-8 py-3 rounded-full uppercase tracking-wide transition-all hover:scale-105 shadow-lg"
          >
            Explore All Charts
          </Link>
          <a
            href="#chart"
            className="bg-white/10 hover:bg-white/20 backdrop-blur text-white font-bold px-8 py-3 rounded-full uppercase tracking-wide transition-all hover:scale-105 border border-white/20"
          >
            View Chart
          </a>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {[
          { label: 'Total Tracks', value: '100', icon: '🎵' },
          { label: 'Updated', value: 'Daily', icon: '🔄' },
          { label: 'Genres', value: '10+', icon: '🎸' },
          { label: 'On Fire', value: '🔥🔥🔥', icon: '💯' },
        ].map((stat, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-xl p-6 text-center hover:scale-105 transition-transform"
          >
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-black text-white mb-1">{stat.value}</div>
            <div className="text-xs text-gray-400 uppercase tracking-wide">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Chart Section */}
      <div id="chart" className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-black text-white uppercase tracking-tight">
            This Week&apos;s Chart
          </h2>
          <div className="text-sm text-gray-400">
            Updated: {new Date().toLocaleDateString()}
          </div>
        </div>

        <Suspense fallback={<LoadingSpinner />}>
          <HotChart />
        </Suspense>
      </div>
    </div>
  );
}
