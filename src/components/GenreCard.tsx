'use client';

import Link from 'next/link';
import { Genre } from '@/lib/genres';

interface GenreCardProps {
  genre: Genre;
}

export default function GenreCard({ genre }: GenreCardProps) {
  return (
    <Link href={`/genre/${genre.id}`}>
      <div className={`group relative bg-gradient-to-br ${genre.color} rounded-2xl p-8 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl cursor-pointer overflow-hidden`}>
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.3),transparent)]"></div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <div className="text-6xl mb-3 group-hover:scale-110 transition-transform">
            {genre.emoji}
          </div>
          <h3 className="text-2xl font-black text-white uppercase tracking-tight">
            {genre.name}
          </h3>
          <p className="text-white/80 text-sm mt-2 font-medium">
            Explore {genre.name} Charts
          </p>
        </div>

        {/* Decorative elements */}
        <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
        <div className="absolute -left-4 -top-4 w-24 h-24 bg-white/10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
      </div>
    </Link>
  );
}
