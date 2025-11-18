import { chartCategories } from '@/lib/genres';
import ChartCategoryCard from '@/components/ChartCategoryCard';
import GenreCard from '@/components/GenreCard';
import { genres } from '@/lib/genres';

export default function ChartsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent font-[family-name:var(--font-righteous)]">
          ALL CHARTS
        </h1>
        <p className="text-xl text-gray-300">
          Explore charts by country, trending hits, and fresh releases 🌟
        </p>
      </div>

      {/* Chart Categories */}
      <div className="mb-16">
        <h2 className="text-3xl font-black text-white mb-8 uppercase tracking-tight">
          🔥 Popular Charts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {chartCategories.map((category) => (
            <ChartCategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>

      {/* Genres */}
      <div className="mb-16">
        <h2 className="text-3xl font-black text-white mb-8 uppercase tracking-tight">
          🎵 By Genre
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {genres.map((genre) => (
            <GenreCard key={genre.id} genre={genre} />
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-2xl p-8 border border-purple-500/30">
        <h3 className="text-2xl font-black text-white mb-3">
          Can&apos;t find your vibe? 
        </h3>
        <p className="text-gray-300 mb-6">
          More charts and countries coming soon! 🚀
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-sm">
          <span className="bg-white/10 px-3 py-1 rounded-full">🇯🇵 Japan</span>
          <span className="bg-white/10 px-3 py-1 rounded-full">🇰🇷 Korea</span>
          <span className="bg-white/10 px-3 py-1 rounded-full">🇦🇺 Australia</span>
          <span className="bg-white/10 px-3 py-1 rounded-full">🇩🇪 Germany</span>
          <span className="bg-white/10 px-3 py-1 rounded-full">🇫🇷 France</span>
        </div>
      </div>
    </div>
  );
}