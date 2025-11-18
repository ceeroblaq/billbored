import { notFound } from 'next/navigation';
import { getGenreById } from '@/lib/genres';
import { getSpotifyAccessToken, getPlaylistByGenre, SpotifyTrack } from '@/lib/spotify';
import ChartCard from '@/components/ChartCard';
import Link from 'next/link';
import { Suspense } from 'react';
import LoadingSpinner from '@/components/LoadingSpinner';

interface GenrePageProps {
  params: Promise<{
    id: string;
  }>;
}

async function GenreChart({ genreName }: { genreName: string }) {
  let tracks: SpotifyTrack[] = [];
  let error = null;

  try {
    const accessToken = await getSpotifyAccessToken();
    tracks = await getPlaylistByGenre(genreName, accessToken);
  } catch (err) {
    error = err;
  }

  if (error) {
    return (
      <div className="bg-red-500/10 border border-red-500 rounded-lg p-6 text-center">
        <p className="text-red-400 font-bold mb-2">⚠️ Unable to load chart</p>
        <p className="text-gray-400 text-sm">
          Please configure your Spotify API credentials in .env.local
        </p>
      </div>
    );
  }

  if (tracks.length === 0) {
    return (
      <div className="bg-yellow-500/10 border border-yellow-500 rounded-lg p-6 text-center">
        <p className="text-yellow-400 font-bold mb-2">📭 No tracks found</p>
        <p className="text-gray-400 text-sm">
          Try exploring other genres or check back later!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6">
      {tracks.slice(0, 50).map((track, index) => (
        <ChartCard
          key={track.id}
          track={track}
          rank={index + 1}
        />
      ))}
    </div>
  );
}

export default async function GenrePage({ params }: GenrePageProps) {
  const { id } = await params;
  const genre = getGenreById(id);

  if (!genre) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Genre Header */}
      <div className="mb-12">
        <Link
          href="/genres"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Genres
        </Link>

        <div className={`bg-gradient-to-br ${genre.color} rounded-2xl p-8 relative overflow-hidden`}>
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.3),transparent)]"></div>
          </div>
          
          <div className="relative z-10">
            <div className="text-6xl mb-4">{genre.emoji}</div>
            <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight mb-3 font-[family-name:var(--font-righteous)]">
              {genre.name}
            </h1>
            <p className="text-white/90 text-lg">
              Top {genre.name} tracks on Spotify
            </p>
          </div>

          <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-white/10 rounded-full"></div>
          <div className="absolute -left-8 -top-8 w-32 h-32 bg-white/10 rounded-full"></div>
        </div>
      </div>

      {/* Chart */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-black text-white uppercase tracking-tight">
            Top 50 {genre.name} Tracks
          </h2>
          <div className="text-sm text-gray-400">
            Updated: {new Date().toLocaleDateString()}
          </div>
        </div>

        <Suspense fallback={<LoadingSpinner />}>
          <GenreChart genreName={genre.name} />
        </Suspense>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  const { genres } = await import('@/lib/genres');
  return genres.map((genre) => ({
    id: genre.id,
  }));
}
