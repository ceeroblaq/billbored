'use client';

import Link from 'next/link';
import { ChartCategory } from '@/lib/genres';

interface ChartCategoryCardProps {
  category: ChartCategory;
}

export default function ChartCategoryCard({ category }: ChartCategoryCardProps) {
  return (
    <Link href={`/chart/${category.id}`}>
      <div className={`group relative bg-gradient-to-br ${category.color} rounded-2xl p-6 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl cursor-pointer overflow-hidden`}>
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.3),transparent)]"></div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
            {category.emoji}
          </div>
          <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">
            {category.name}
          </h3>
          <p className="text-white/80 text-sm font-medium">
            {category.description}
          </p>
        </div>

        {/* Decorative elements */}
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
        <div className="absolute -left-2 -top-2 w-16 h-16 bg-white/10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
      </div>
    </Link>
  );
}