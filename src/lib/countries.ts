import worldCountries from 'world-countries';

export interface CountryChart {
  code: string; // ISO country code or slug
  name: string; // Display name
  emoji: string; // Flag emoji
  searchQuery: string; // Primary playlist search query
  color: string; // Tailwind gradient segment classes
  description?: string; // Optional description
  altQueries?: string[]; // Fallback queries if primary search fails
}

// Helper to get flag emoji from country code
function getFlagEmoji(countryCode: string): string {
  const country = worldCountries.find(c => 
    c.cca2.toLowerCase() === countryCode.toLowerCase() ||
    c.cca3.toLowerCase() === countryCode.toLowerCase()
  );
  return country?.flag || '🌍';
}

// Comprehensive countries with music chart presence
export const countries: CountryChart[] = [
  // Special entries
  {
    code: 'global',
    name: 'Global',
    emoji: '🌍',
    searchQuery: 'Top 50 - Global',
    color: 'from-purple-600 to-blue-600',
    description: 'Worldwide chart dominators',
    altQueries: ['Global Top 50', 'Top Hits Global']
  },
  
  // North America
  {
    code: 'us',
    name: 'United States',
    emoji: getFlagEmoji('US'),
    searchQuery: 'Top 50 - USA',
    color: 'from-blue-600 to-red-600',
    description: 'Hottest tracks in the United States',
    altQueries: ['Hot Hits USA', 'USA Top 50', 'Top Hits USA']
  },
  {
    code: 'ca',
    name: 'Canada',
    emoji: getFlagEmoji('CA'),
    searchQuery: 'Top 50 - Canada',
    color: 'from-red-600 to-white',
    description: 'Canadian chart favorites',
    altQueries: ['Canada Top 50', 'Top Hits Canada']
  },
  {
    code: 'mx',
    name: 'Mexico',
    emoji: getFlagEmoji('MX'),
    searchQuery: 'Top 50 - Mexico',
    color: 'from-green-500 to-red-600',
    description: 'Mexican chart favorites',
    altQueries: ['Mexico Top 50', 'Top Hits Mexico']
  },
  
  // Europe
  {
    code: 'gb',
    name: 'United Kingdom',
    emoji: getFlagEmoji('GB'),
    searchQuery: 'Top 50 - United Kingdom',
    color: 'from-blue-700 to-red-700',
    description: 'Chart toppers from the United Kingdom',
    altQueries: ['UK Top 50', 'Top 50 UK', 'Top Hits UK']
  },
  {
    code: 'de',
    name: 'Germany',
    emoji: getFlagEmoji('DE'),
    searchQuery: 'Top 50 - Germany',
    color: 'from-red-700 to-yellow-500',
    description: 'Top tracks in Germany',
    altQueries: ['Germany Top 50', 'Top Hits Germany']
  },
  {
    code: 'fr',
    name: 'France',
    emoji: getFlagEmoji('FR'),
    searchQuery: 'Top 50 - France',
    color: 'from-blue-600 to-red-600',
    description: 'French chart favourites',
    altQueries: ['France Top 50', 'Top Hits France']
  },
  {
    code: 'es',
    name: 'Spain',
    emoji: getFlagEmoji('ES'),
    searchQuery: 'Top 50 - Spain',
    color: 'from-red-500 to-yellow-500',
    description: 'Spanish chart hits',
    altQueries: ['Spain Top 50', 'Top Hits Spain']
  },
  {
    code: 'it',
    name: 'Italy',
    emoji: getFlagEmoji('IT'),
    searchQuery: 'Top 50 - Italy',
    color: 'from-green-500 to-red-500',
    description: 'Italian chart favorites',
    altQueries: ['Italy Top 50', 'Top Hits Italy']
  },
  {
    code: 'nl',
    name: 'Netherlands',
    emoji: getFlagEmoji('NL'),
    searchQuery: 'Top 50 - Netherlands',
    color: 'from-red-500 to-blue-500',
    description: 'Dutch chart hits',
    altQueries: ['Netherlands Top 50', 'Top Hits Netherlands']
  },
  {
    code: 'se',
    name: 'Sweden',
    emoji: getFlagEmoji('SE'),
    searchQuery: 'Top 50 - Sweden',
    color: 'from-blue-500 to-yellow-500',
    description: 'Swedish chart favorites',
    altQueries: ['Sweden Top 50', 'Top Hits Sweden']
  },
  {
    code: 'no',
    name: 'Norway',
    emoji: getFlagEmoji('NO'),
    searchQuery: 'Top 50 - Norway',
    color: 'from-red-500 to-blue-600',
    description: 'Norwegian chart hits',
    altQueries: ['Norway Top 50', 'Top Hits Norway']
  },
  {
    code: 'dk',
    name: 'Denmark',
    emoji: getFlagEmoji('DK'),
    searchQuery: 'Top 50 - Denmark',
    color: 'from-red-500 to-white',
    description: 'Danish chart favorites',
    altQueries: ['Denmark Top 50', 'Top Hits Denmark']
  },
  {
    code: 'fi',
    name: 'Finland',
    emoji: getFlagEmoji('FI'),
    searchQuery: 'Top 50 - Finland',
    color: 'from-blue-500 to-white',
    description: 'Finnish chart hits',
    altQueries: ['Finland Top 50', 'Top Hits Finland']
  },
  {
    code: 'pl',
    name: 'Poland',
    emoji: getFlagEmoji('PL'),
    searchQuery: 'Top 50 - Poland',
    color: 'from-red-500 to-white',
    description: 'Polish chart favorites',
    altQueries: ['Poland Top 50', 'Top Hits Poland']
  },
  {
    code: 'ch',
    name: 'Switzerland',
    emoji: getFlagEmoji('CH'),
    searchQuery: 'Top 50 - Switzerland',
    color: 'from-red-500 to-white',
    description: 'Swiss chart hits',
    altQueries: ['Switzerland Top 50', 'Top Hits Switzerland']
  },
  {
    code: 'at',
    name: 'Austria',
    emoji: getFlagEmoji('AT'),
    searchQuery: 'Top 50 - Austria',
    color: 'from-red-500 to-white',
    description: 'Austrian chart favorites',
    altQueries: ['Austria Top 50', 'Top Hits Austria']
  },
  {
    code: 'be',
    name: 'Belgium',
    emoji: getFlagEmoji('BE'),
    searchQuery: 'Top 50 - Belgium',
    color: 'from-red-500 to-yellow-500',
    description: 'Belgian chart hits',
    altQueries: ['Belgium Top 50', 'Top Hits Belgium']
  },
  {
    code: 'ie',
    name: 'Ireland',
    emoji: getFlagEmoji('IE'),
    searchQuery: 'Top 50 - Ireland',
    color: 'from-green-500 to-white',
    description: 'Irish chart favorites',
    altQueries: ['Ireland Top 50', 'Top Hits Ireland']
  },
  {
    code: 'pt',
    name: 'Portugal',
    emoji: getFlagEmoji('PT'),
    searchQuery: 'Top 50 - Portugal',
    color: 'from-green-500 to-red-500',
    description: 'Portuguese chart hits',
    altQueries: ['Portugal Top 50', 'Top Hits Portugal']
  },
  {
    code: 'gr',
    name: 'Greece',
    emoji: getFlagEmoji('GR'),
    searchQuery: 'Top 50 - Greece',
    color: 'from-blue-500 to-white',
    description: 'Greek chart favorites',
    altQueries: ['Greece Top 50', 'Top Hits Greece']
  },
  {
    code: 'cz',
    name: 'Czech Republic',
    emoji: getFlagEmoji('CZ'),
    searchQuery: 'Top 50 - Czech Republic',
    color: 'from-blue-500 to-red-500',
    description: 'Czech chart hits',
    altQueries: ['Czech Top 50', 'Top Hits Czech']
  },
  {
    code: 'hu',
    name: 'Hungary',
    emoji: getFlagEmoji('HU'),
    searchQuery: 'Top 50 - Hungary',
    color: 'from-red-500 to-green-500',
    description: 'Hungarian chart favorites',
    altQueries: ['Hungary Top 50', 'Top Hits Hungary']
  },
  {
    code: 'ro',
    name: 'Romania',
    emoji: getFlagEmoji('RO'),
    searchQuery: 'Top 50 - Romania',
    color: 'from-blue-500 to-red-500',
    description: 'Romanian chart hits',
    altQueries: ['Romania Top 50', 'Top Hits Romania']
  },
  
  // Asia-Pacific
  {
    code: 'jp',
    name: 'Japan',
    emoji: getFlagEmoji('JP'),
    searchQuery: 'Top 50 - Japan',
    color: 'from-red-500 to-white',
    description: 'Trending tracks across Japan',
    altQueries: ['Japan Top 50', 'Top Hits Japan']
  },
  {
    code: 'kr',
    name: 'South Korea',
    emoji: getFlagEmoji('KR'),
    searchQuery: 'Top 50 - Korea',
    color: 'from-red-500 to-blue-500',
    description: 'K-Pop & Korean hits',
    altQueries: ['Top Hits Korea', 'Korea Top 50', 'K-Pop Charts']
  },
  {
    code: 'cn',
    name: 'China',
    emoji: getFlagEmoji('CN'),
    searchQuery: 'Top 50 - China',
    color: 'from-red-500 to-yellow-500',
    description: 'Chinese chart hits',
    altQueries: ['China Top 50', 'Top Hits China']
  },
  {
    code: 'in',
    name: 'India',
    emoji: getFlagEmoji('IN'),
    searchQuery: 'Top 50 - India',
    color: 'from-orange-500 to-green-500',
    description: 'Indian chart hits',
    altQueries: ['India Top 50', 'Top Hits India']
  },
  {
    code: 'au',
    name: 'Australia',
    emoji: getFlagEmoji('AU'),
    searchQuery: 'Top 50 - Australia',
    color: 'from-yellow-500 to-blue-600',
    description: "Australia's chart leaders",
    altQueries: ['Australia Top 50', 'Top Hits Australia']
  },
  {
    code: 'nz',
    name: 'New Zealand',
    emoji: getFlagEmoji('NZ'),
    searchQuery: 'Top 50 - New Zealand',
    color: 'from-blue-500 to-red-500',
    description: 'New Zealand chart favorites',
    altQueries: ['New Zealand Top 50', 'Top Hits New Zealand']
  },
  {
    code: 'sg',
    name: 'Singapore',
    emoji: getFlagEmoji('SG'),
    searchQuery: 'Top 50 - Singapore',
    color: 'from-red-500 to-white',
    description: 'Singaporean chart hits',
    altQueries: ['Singapore Top 50', 'Top Hits Singapore']
  },
  {
    code: 'my',
    name: 'Malaysia',
    emoji: getFlagEmoji('MY'),
    searchQuery: 'Top 50 - Malaysia',
    color: 'from-red-500 to-blue-500',
    description: 'Malaysian chart favorites',
    altQueries: ['Malaysia Top 50', 'Top Hits Malaysia']
  },
  {
    code: 'th',
    name: 'Thailand',
    emoji: getFlagEmoji('TH'),
    searchQuery: 'Top 50 - Thailand',
    color: 'from-red-500 to-blue-500',
    description: 'Thai chart hits',
    altQueries: ['Thailand Top 50', 'Top Hits Thailand']
  },
  {
    code: 'id',
    name: 'Indonesia',
    emoji: getFlagEmoji('ID'),
    searchQuery: 'Top 50 - Indonesia',
    color: 'from-red-500 to-white',
    description: 'Indonesian chart favorites',
    altQueries: ['Indonesia Top 50', 'Top Hits Indonesia']
  },
  {
    code: 'ph',
    name: 'Philippines',
    emoji: getFlagEmoji('PH'),
    searchQuery: 'Top 50 - Philippines',
    color: 'from-blue-500 to-red-500',
    description: 'Filipino chart hits',
    altQueries: ['Philippines Top 50', 'Top Hits Philippines']
  },
  {
    code: 'vn',
    name: 'Vietnam',
    emoji: getFlagEmoji('VN'),
    searchQuery: 'Top 50 - Vietnam',
    color: 'from-red-500 to-yellow-500',
    description: 'Vietnamese chart favorites',
    altQueries: ['Vietnam Top 50', 'Top Hits Vietnam']
  },
  {
    code: 'tw',
    name: 'Taiwan',
    emoji: getFlagEmoji('TW'),
    searchQuery: 'Top 50 - Taiwan',
    color: 'from-blue-500 to-red-500',
    description: 'Taiwanese chart hits',
    altQueries: ['Taiwan Top 50', 'Top Hits Taiwan']
  },
  {
    code: 'hk',
    name: 'Hong Kong',
    emoji: getFlagEmoji('HK'),
    searchQuery: 'Top 50 - Hong Kong',
    color: 'from-red-500 to-white',
    description: 'Hong Kong chart favorites',
    altQueries: ['Hong Kong Top 50', 'Top Hits Hong Kong']
  },
  
  // Latin America
  {
    code: 'br',
    name: 'Brazil',
    emoji: getFlagEmoji('BR'),
    searchQuery: 'Top 50 - Brazil',
    color: 'from-green-500 to-yellow-500',
    description: 'Brazilian chart hits',
    altQueries: ['Brazil Top 50', 'Top Hits Brazil']
  },
  {
    code: 'ar',
    name: 'Argentina',
    emoji: getFlagEmoji('AR'),
    searchQuery: 'Top 50 - Argentina',
    color: 'from-blue-500 to-white',
    description: 'Argentinian chart favorites',
    altQueries: ['Argentina Top 50', 'Top Hits Argentina']
  },
  {
    code: 'cl',
    name: 'Chile',
    emoji: getFlagEmoji('CL'),
    searchQuery: 'Top 50 - Chile',
    color: 'from-blue-500 to-red-500',
    description: 'Chilean chart hits',
    altQueries: ['Chile Top 50', 'Top Hits Chile']
  },
  {
    code: 'co',
    name: 'Colombia',
    emoji: getFlagEmoji('CO'),
    searchQuery: 'Top 50 - Colombia',
    color: 'from-yellow-500 to-blue-500',
    description: 'Colombian chart favorites',
    altQueries: ['Colombia Top 50', 'Top Hits Colombia']
  },
  {
    code: 'pe',
    name: 'Peru',
    emoji: getFlagEmoji('PE'),
    searchQuery: 'Top 50 - Peru',
    color: 'from-red-500 to-white',
    description: 'Peruvian chart hits',
    altQueries: ['Peru Top 50', 'Top Hits Peru']
  },
  {
    code: 'uy',
    name: 'Uruguay',
    emoji: getFlagEmoji('UY'),
    searchQuery: 'Top 50 - Uruguay',
    color: 'from-blue-500 to-white',
    description: 'Uruguayan chart favorites',
    altQueries: ['Uruguay Top 50', 'Top Hits Uruguay']
  },
  {
    code: 'ec',
    name: 'Ecuador',
    emoji: getFlagEmoji('EC'),
    searchQuery: 'Top 50 - Ecuador',
    color: 'from-yellow-500 to-blue-500',
    description: 'Ecuadorian chart hits',
    altQueries: ['Ecuador Top 50', 'Top Hits Ecuador']
  },
  {
    code: 'bo',
    name: 'Bolivia',
    emoji: getFlagEmoji('BO'),
    searchQuery: 'Top 50 - Bolivia',
    color: 'from-red-500 to-yellow-500',
    description: 'Bolivian chart favorites',
    altQueries: ['Bolivia Top 50', 'Top Hits Bolivia']
  },
  {
    code: 'py',
    name: 'Paraguay',
    emoji: getFlagEmoji('PY'),
    searchQuery: 'Top 50 - Paraguay',
    color: 'from-red-500 to-blue-500',
    description: 'Paraguayan chart hits',
    altQueries: ['Paraguay Top 50', 'Top Hits Paraguay']
  },
  {
    code: 've',
    name: 'Venezuela',
    emoji: getFlagEmoji('VE'),
    searchQuery: 'Top 50 - Venezuela',
    color: 'from-yellow-500 to-red-500',
    description: 'Venezuelan chart favorites',
    altQueries: ['Venezuela Top 50', 'Top Hits Venezuela']
  },
  {
    code: 'gt',
    name: 'Guatemala',
    emoji: getFlagEmoji('GT'),
    searchQuery: 'Top 50 - Guatemala',
    color: 'from-blue-500 to-white',
    description: 'Guatemalan chart hits',
    altQueries: ['Guatemala Top 50', 'Top Hits Guatemala']
  },
  {
    code: 'cr',
    name: 'Costa Rica',
    emoji: getFlagEmoji('CR'),
    searchQuery: 'Top 50 - Costa Rica',
    color: 'from-blue-500 to-red-500',
    description: 'Costa Rican chart favorites',
    altQueries: ['Costa Rica Top 50', 'Top Hits Costa Rica']
  },
  {
    code: 'pa',
    name: 'Panama',
    emoji: getFlagEmoji('PA'),
    searchQuery: 'Top 50 - Panama',
    color: 'from-blue-500 to-red-500',
    description: 'Panamanian chart hits',
    altQueries: ['Panama Top 50', 'Top Hits Panama']
  },
  {
    code: 'do',
    name: 'Dominican Republic',
    emoji: getFlagEmoji('DO'),
    searchQuery: 'Top 50 - Dominican Republic',
    color: 'from-blue-500 to-red-500',
    description: 'Dominican chart favorites',
    altQueries: ['Dominican Republic Top 50', 'Top Hits Dominican']
  },
  
  // Middle East & Africa
  {
    code: 'za',
    name: 'South Africa',
    emoji: getFlagEmoji('ZA'),
    searchQuery: 'Top 50 - South Africa',
    color: 'from-green-500 to-yellow-500',
    description: 'South African chart hits',
    altQueries: ['South Africa Top 50', 'Top Hits South Africa']
  },
  {
    code: 'eg',
    name: 'Egypt',
    emoji: getFlagEmoji('EG'),
    searchQuery: 'Top 50 - Egypt',
    color: 'from-red-500 to-white',
    description: 'Egyptian chart favorites',
    altQueries: ['Egypt Top 50', 'Top Hits Egypt']
  },
  {
    code: 'ma',
    name: 'Morocco',
    emoji: getFlagEmoji('MA'),
    searchQuery: 'Top 50 - Morocco',
    color: 'from-red-500 to-green-500',
    description: 'Moroccan chart hits',
    altQueries: ['Morocco Top 50', 'Top Hits Morocco']
  },
  {
    code: 'ng',
    name: 'Nigeria',
    emoji: getFlagEmoji('NG'),
    searchQuery: 'Top 50 - Nigeria',
    color: 'from-green-500 to-white',
    description: 'Nigerian chart favorites',
    altQueries: ['Nigeria Top 50', 'Top Hits Nigeria']
  },
  {
    code: 'ke',
    name: 'Kenya',
    emoji: getFlagEmoji('KE'),
    searchQuery: 'Top 50 - Kenya',
    color: 'from-red-500 to-green-500',
    description: 'Kenyan chart hits',
    altQueries: ['Kenya Top 50', 'Top Hits Kenya']
  },
  {
    code: 'ae',
    name: 'United Arab Emirates',
    emoji: getFlagEmoji('AE'),
    searchQuery: 'Top 50 - UAE',
    color: 'from-red-500 to-green-500',
    description: 'UAE chart favorites',
    altQueries: ['UAE Top 50', 'Top Hits UAE']
  },
  {
    code: 'sa',
    name: 'Saudi Arabia',
    emoji: getFlagEmoji('SA'),
    searchQuery: 'Top 50 - Saudi Arabia',
    color: 'from-green-500 to-white',
    description: 'Saudi chart hits',
    altQueries: ['Saudi Arabia Top 50', 'Top Hits Saudi']
  },
  {
    code: 'il',
    name: 'Israel',
    emoji: getFlagEmoji('IL'),
    searchQuery: 'Top 50 - Israel',
    color: 'from-blue-500 to-white',
    description: 'Israeli chart favorites',
    altQueries: ['Israel Top 50', 'Top Hits Israel']
  },
  {
    code: 'tr',
    name: 'Turkey',
    emoji: getFlagEmoji('TR'),
    searchQuery: 'Top 50 - Turkey',
    color: 'from-red-500 to-white',
    description: 'Turkish chart hits',
    altQueries: ['Turkey Top 50', 'Top Hits Turkey']
  }
];

export function getCountryByCode(code: string): CountryChart | undefined {
  return countries.find(c => c.code === code);
}
