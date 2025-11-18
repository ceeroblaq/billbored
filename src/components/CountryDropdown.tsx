'use client';

import { useRouter } from 'next/navigation';
import { countries } from '@/lib/countries';
import { useState, useRef, useEffect } from 'react';

export default function CountryDropdown() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Filter countries based on search term
  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCountrySelect = (countryCode: string, countryName: string) => {
    setSelectedCountry(countryName);
    setSearchTerm('');
    setIsOpen(false);
    router.push(`/country/${countryCode}`);
  };

  const handleInputFocus = () => {
    setIsOpen(true);
    setSearchTerm('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
    } else if (e.key === 'Enter' && filteredCountries.length > 0) {
      const firstCountry = filteredCountries[0];
      handleCountrySelect(firstCountry.code, firstCountry.name);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="sr-only" htmlFor="country-search">Search Countries</label>
      
      {/* Search Input */}
      <div className="relative">
        <input
          ref={inputRef}
          id="country-search"
          type="text"
          value={isOpen ? searchTerm : selectedCountry || ''}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={handleInputFocus}
          onKeyDown={handleKeyDown}
          placeholder="🌍 Search countries..."
          className="bg-black/40 backdrop-blur px-3 py-2 pr-8 rounded-xl border border-purple-500/40 text-sm font-semibold text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 w-40 transition-all focus:w-48"
          autoComplete="off"
        />
        
        {/* Search/Chevron Icon */}
        <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-gray-400">
          {isOpen ? (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          )}
        </div>
      </div>

      {/* Dropdown Results */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-black/95 backdrop-blur-xl border border-purple-500/40 rounded-xl shadow-2xl shadow-purple-500/20 max-h-80 overflow-y-auto z-50 min-w-64">
          {filteredCountries.length > 0 ? (
            <div className="py-1">
              {filteredCountries.slice(0, 20).map((country) => (
                <button
                  key={country.code}
                  onClick={() => handleCountrySelect(country.code, country.name)}
                  className="w-full text-left px-3 py-2 text-sm text-gray-200 hover:bg-purple-500/20 hover:text-purple-300 flex items-center gap-2 transition-colors"
                >
                  <span className="text-base">{country.emoji}</span>
                  <span className="font-medium">{country.name}</span>
                </button>
              ))}
              {filteredCountries.length > 20 && (
                <div className="px-3 py-2 text-xs text-gray-500 border-t border-purple-500/20">
                  {filteredCountries.length - 20} more countries...
                </div>
              )}
            </div>
          ) : (
            <div className="px-3 py-4 text-sm text-gray-500 text-center">
              No countries found for "{searchTerm}"
            </div>
          )}
        </div>
      )}
    </div>
  );
}
