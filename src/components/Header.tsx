'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import CountryDropdown from './CountryDropdown';

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-purple-500/30 shadow-lg shadow-purple-500/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group">
            <div className="flex items-center gap-3">
              <div className="text-4xl group-hover:scale-110 transition-transform">
                🎵
              </div>
              <div>
                <h1 className="text-3xl font-black bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent group-hover:from-cyan-400 group-hover:via-purple-400 group-hover:to-pink-400 transition-all duration-500">
                  BILLBORED
                </h1>
                <p className="text-xs text-gray-400 font-medium">
                  Your Music Chart Hub
                </p>
              </div>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link 
              href="/"
              className={`font-bold text-sm uppercase tracking-wide transition-all hover:text-purple-400 ${
                pathname === '/' ? 'text-purple-400' : 'text-gray-300'
              }`}
            >
              Hot 100
            </Link>
            <Link 
              href="/charts"
              className={`font-bold text-sm uppercase tracking-wide transition-all hover:text-pink-400 ${
                pathname === '/charts' || pathname.startsWith('/chart/') ? 'text-pink-400' : 'text-gray-300'
              }`}
            >
              All Charts
            </Link>
            <Link 
              href="/genres"
              className={`font-bold text-sm uppercase tracking-wide transition-all hover:text-cyan-400 ${
                pathname === '/genres' || pathname.startsWith('/genre/') ? 'text-cyan-400' : 'text-gray-300'
              }`}
            >
              Genres
            </Link>
            <CountryDropdown />
            <a
              href="https://open.spotify.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-500 text-white font-bold px-4 py-2 rounded-full text-sm uppercase tracking-wide transition-all hover:scale-105 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
              </svg>
              Spotify
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-300 hover:text-purple-400 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
