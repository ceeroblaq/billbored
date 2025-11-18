import { genres } from '@/lib/genres';
import GenreCard from '@/components/GenreCard';

export default function GenresPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent font-[family-name:var(--font-righteous)]">
          EXPLORE GENRES
        </h1>
        <p className="text-xl text-gray-300">
          Dive into your favorite music styles 🎧
        </p>
      </div>

      {/* Genre Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {genres.map((genre) => (
          <GenreCard key={genre.id} genre={genre} />
        ))}
      </div>

      {/* CTA Section */}
      <div className="mt-16 text-center bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-2xl p-8 border border-purple-500/30">
        <h3 className="text-2xl font-black text-white mb-3">
          Can&apos;t find your vibe?
        </h3>
        <p className="text-gray-300 mb-6">
          More genres and categories coming soon! 🚀
        </p>
      </div>
    </div>
  );
}
