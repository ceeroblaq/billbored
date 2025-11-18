'use client';

import { SpotifyTrack } from '@/lib/spotify';
import Image from 'next/image';
import { useState } from 'react';

interface ChartCardProps {
  track: SpotifyTrack;
  rank: number;
  previousRank?: number;
}

export default function ChartCard({ track, rank, previousRank }: ChartCardProps) {
  const [imageError, setImageError] = useState(false);
  
  const getRankChange = () => {
    if (!previousRank) return null;
    const change = previousRank - rank;
    if (change > 0) return { direction: 'up', value: change };
    if (change < 0) return { direction: 'down', value: Math.abs(change) };
    return { direction: 'same', value: 0 };
  };

  const rankChange = getRankChange();

  return (
    <div className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-4 hover:scale-105 transition-all duration-300 border border-gray-700 hover:border-purple-500 shadow-lg hover:shadow-purple-500/50">
      {/* Rank Badge */}
      <div className="absolute -top-3 -left-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-black text-2xl w-12 h-12 rounded-full flex items-center justify-center shadow-lg border-4 border-gray-900 z-10">
        {rank}
      </div>

      {/* Rank Change Indicator */}
      {rankChange && (
        <div className={`absolute -top-2 -right-2 px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1 z-10 ${
          rankChange.direction === 'up' ? 'bg-green-500 text-white' :
          rankChange.direction === 'down' ? 'bg-red-500 text-white' :
          'bg-gray-500 text-white'
        }`}>
          {rankChange.direction === 'up' && '↑'}
          {rankChange.direction === 'down' && '↓'}
          {rankChange.direction === 'same' && '•'}
          {rankChange.value > 0 && rankChange.value}
        </div>
      )}

      <div className="flex gap-4 items-start mt-2">
        {/* Album Art */}
        <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow">
          {track.album.images[0] && !imageError ? (
            <Image
              src={track.album.images[0].url}
              alt={track.album.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-4xl">
              🎵
            </div>
          )}
        </div>

        {/* Track Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-lg text-white truncate group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-400 group-hover:to-purple-400 transition-all">
            {track.name}
          </h3>
          <p className="text-gray-400 text-sm truncate">
            {track.artists.map(a => a.name).join(', ')}
          </p>
          <p className="text-gray-500 text-xs mt-1 truncate">
            {track.album.name}
          </p>

          {/* Spotify Link */}
          <a
            href={track.external_urls.spotify}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 mt-2 text-xs bg-green-600 hover:bg-green-500 text-white px-3 py-1 rounded-full transition-colors"
          >
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
            </svg>
            Play on Spotify
          </a>
        </div>
      </div>
    </div>
  );
}
