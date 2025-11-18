export interface Genre {
  id: string;
  name: string;
  color: string;
  emoji: string;
}

export interface ChartCategory {
  id: string;
  name: string;
  description: string;
  color: string;
  emoji: string;
  searchQuery: string;
}

export const genres: Genre[] = [
  { id: 'pop', name: 'Pop', color: 'from-pink-500 to-purple-600', emoji: '🎤' },
  { id: 'hip-hop', name: 'Hip-Hop', color: 'from-yellow-400 to-orange-600', emoji: '🎧' },
  { id: 'rock', name: 'Rock', color: 'from-red-500 to-gray-800', emoji: '🎸' },
  { id: 'electronic', name: 'Electronic', color: 'from-cyan-400 to-blue-600', emoji: '🎹' },
  { id: 'r&b', name: 'R&B', color: 'from-purple-500 to-indigo-600', emoji: '🎵' },
  { id: 'country', name: 'Country', color: 'from-amber-500 to-brown-600', emoji: '🤠' },
  { id: 'latin', name: 'Latin', color: 'from-red-500 to-yellow-500', emoji: '💃' },
  { id: 'jazz', name: 'Jazz', color: 'from-blue-500 to-purple-700', emoji: '🎺' },
  { id: 'indie', name: 'Indie', color: 'from-green-400 to-teal-600', emoji: '🌿' },
  { id: 'reggae', name: 'Reggae', color: 'from-green-500 to-yellow-500', emoji: '🌴' },
];

export const chartCategories: ChartCategory[] = [
  // Country Charts
  { 
    id: 'top-50-usa', 
    name: 'Top 50 - USA', 
    description: 'Hottest tracks in the United States',
    color: 'from-blue-600 to-red-600', 
    emoji: '🇺🇸', 
    searchQuery: 'Top 50 - USA' 
  },
  { 
    id: 'top-50-uk', 
    name: 'Top 50 - UK', 
    description: 'Chart toppers from the United Kingdom',
    color: 'from-blue-700 to-red-700', 
    emoji: '🇬🇧', 
    searchQuery: 'Top 50 - United Kingdom' 
  },
  { 
    id: 'top-50-global', 
    name: 'Top 50 - Global', 
    description: 'Worldwide chart dominators',
    color: 'from-purple-600 to-blue-600', 
    emoji: '🌍', 
    searchQuery: 'Top 50 - Global' 
  },
  { 
    id: 'top-50-canada', 
    name: 'Top 50 - Canada', 
    description: 'Canadian chart favorites',
    color: 'from-red-600 to-white', 
    emoji: '🇨🇦', 
    searchQuery: 'Top 50 - Canada' 
  },
  
  // Rising & Trending
  { 
    id: 'viral-50-global', 
    name: 'Viral 50 - Global', 
    description: 'Songs spreading like wildfire',
    color: 'from-orange-500 to-red-600', 
    emoji: '🔥', 
    searchQuery: 'Viral 50 - Global' 
  },
  { 
    id: 'pop-rising', 
    name: 'Pop Rising', 
    description: 'Next big pop sensations',
    color: 'from-pink-500 to-purple-600', 
    emoji: '📈', 
    searchQuery: 'Pop Rising' 
  },
  { 
    id: 'rap-caviar', 
    name: 'RapCaviar', 
    description: 'Hip-hop\'s elite playlist',
    color: 'from-yellow-500 to-black', 
    emoji: '👑', 
    searchQuery: 'RapCaviar' 
  },
  
  // New Releases & Fresh
  { 
    id: 'new-music-friday', 
    name: 'New Music Friday', 
    description: 'Fresh drops every Friday',
    color: 'from-green-500 to-teal-600', 
    emoji: '🆕', 
    searchQuery: 'New Music Friday' 
  },
  { 
    id: 'release-radar', 
    name: 'Release Radar', 
    description: 'Latest from your favorite artists',
    color: 'from-indigo-500 to-purple-600', 
    emoji: '📡', 
    searchQuery: 'Release Radar' 
  },
  
  // Mood & Vibes
  { 
    id: 'todays-top-hits', 
    name: 'Today\'s Top Hits', 
    description: 'Current chart dominators',
    color: 'from-gradient-to-r from-pink-400 to-yellow-400', 
    emoji: '⭐', 
    searchQuery: 'Today\'s Top Hits' 
  },
  { 
    id: 'hot-hits-usa', 
    name: 'Hot Hits USA', 
    description: 'America\'s hottest tracks',
    color: 'from-red-500 to-blue-600', 
    emoji: '🌟', 
    searchQuery: 'Hot Hits USA' 
  },
  { 
    id: 'beast-mode', 
    name: 'Beast Mode', 
    description: 'High-energy workout anthems',
    color: 'from-orange-600 to-red-700', 
    emoji: '💪', 
    searchQuery: 'Beast Mode' 
  }
];

export function getGenreById(id: string): Genre | undefined {
  return genres.find(genre => genre.id === id);
}

export function getChartCategoryById(id: string): ChartCategory | undefined {
  return chartCategories.find(category => category.id === id);
}
