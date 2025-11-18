import { getCountryByCode } from '@/lib/countries';
import { getPlaylistByQuery } from '@/lib/spotify';
import ChartCard from '@/components/ChartCard';

interface CountryPageProps {
  params: Promise<{ code: string }>;
}

export default async function CountryPage({ params }: CountryPageProps) {
  const { code } = await params;
  const country = getCountryByCode(code);

  if (!country) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-red-500 to-gray-700 bg-clip-text text-transparent">Unknown Country</h1>
        <p className="text-gray-300 mb-6">We don't have charts for this code yet.</p>
      </div>
    );
  }

  let playlistTracks = await getPlaylistByQuery(country.searchQuery);

  if ((!playlistTracks || playlistTracks.length === 0) && country.altQueries && country.altQueries.length) {
    for (const alt of country.altQueries) {
      playlistTracks = await getPlaylistByQuery(alt);
      if (playlistTracks && playlistTracks.length > 0) break;
    }
  }

  const tracks = playlistTracks?.slice(0, 50) || [];

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="mb-10 text-center">
        <h1 className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
          {country.emoji} {country.name} Charts
        </h1>
        {country.description && (
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">{country.description}</p>
        )}
      </div>

      {tracks.length === 0 && (
        <div className="text-center text-gray-400 mb-8">
          <p>No playlist data found for this country yet. Check back soon!</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tracks.map((track, index) => (
          <ChartCard key={track.id} track={track} position={index + 1} previousPosition={undefined} />
        ))}
      </div>
    </div>
  );
}
