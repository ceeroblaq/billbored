const SPOTIFY_API_BASE = 'https://api.spotify.com/v1';

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: { name: string }[];
  album: {
    name: string;
    images: { url: string }[];
  };
  preview_url: string | null;
  external_urls: {
    spotify: string;
  };
}

export interface SpotifyPlaylist {
  id: string;
  name: string;
  description: string;
  images: { url: string }[];
  tracks: {
    items: { track: SpotifyTrack }[];
  };
}

// Token cache
let cachedToken: string | null = null;
let tokenExpiry: number = 0;

async function fetchNewToken(): Promise<string> {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  console.log('🔍 Checking Spotify credentials...');
  console.log('Client ID:', clientId ? `${clientId.substring(0, 8)}...` : 'MISSING');
  console.log('Client Secret:', clientSecret ? `${clientSecret.substring(0, 8)}...` : 'MISSING');

  if (!clientId || !clientSecret) {
    console.error('❌ Spotify credentials not configured!');
    throw new Error('Spotify credentials not configured');
  }

  console.log('✅ Credentials found, fetching access token...');

  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
    },
    body: 'grant_type=client_credentials',
    cache: 'no-store',
  });

  if (!response.ok) {
    console.error('❌ Failed to get Spotify access token:', response.status, response.statusText);
    throw new Error('Failed to get Spotify access token');
  }

  const data = await response.json();
  console.log('✅ Access token received!');
  
  // Cache the token with expiry (tokens typically last 1 hour, cache for 50 minutes)
  cachedToken = data.access_token;
  tokenExpiry = Date.now() + (data.expires_in - 600) * 1000; // 10 minutes buffer
  
  return data.access_token;
}

export async function getSpotifyAccessToken(): Promise<string> {
  // Return cached token if still valid
  if (cachedToken && Date.now() < tokenExpiry) {
    console.log('✅ Using cached access token');
    return cachedToken;
  }
  
  console.log('🔄 Token expired or missing, fetching new token...');
  return await fetchNewToken();
}

export async function searchTracks(query: string): Promise<SpotifyTrack[]> {
  let token = await getSpotifyAccessToken();
  
  const makeRequest = async (authToken: string) => {
    return await fetch(
      `${SPOTIFY_API_BASE}/search?q=${encodeURIComponent(query)}&type=track&limit=20`,
      {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
        cache: 'no-store',
      }
    );
  };

  let response = await makeRequest(token);

  // If unauthorized, try once more with a fresh token
  if (response.status === 401) {
    console.log('🔄 [spotify] Token expired during search, refreshing...');
    token = await fetchNewToken();
    response = await makeRequest(token);
  }

  if (!response.ok) {
    throw new Error('Failed to search tracks');
  }

  const data = await response.json();
  return data.tracks.items;
}

export async function getPlaylistByGenre(genre: string): Promise<SpotifyTrack[]> {
  return await getPlaylistByQuery(genre);
}

export async function getTopTracks(): Promise<SpotifyTrack[]> {
  // Try multiple search terms to find popular playlists
  const searchTerms = [
    "Today's Top Hits",
    "Hot Hits USA", 
    "Global Top 50",
    "Pop Rising",
    "Top 50 - Global"
  ];

  for (const searchTerm of searchTerms) {
    const tracks = await getPlaylistByQuery(searchTerm);
    if (tracks.length > 0) {
      return tracks;
    }
  }

  console.warn("ℹ️ [spotify] No valid playlists found with any search terms");
  return [];
}

export async function getPlaylistByQuery(query: string, accessToken?: string): Promise<SpotifyTrack[]> {
  // Get fresh token if not provided or if we need to retry
  let token = accessToken || await getSpotifyAccessToken();
  
  const makeRequest = async (authToken: string) => {
    console.log(`🎯 [spotify] Searching for '${query}' playlist...`);
    return await fetch(
      `${SPOTIFY_API_BASE}/search?q=${encodeURIComponent(query)}&type=playlist&limit=5`,
      {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
        cache: 'no-store',
      }
    );
  };

  let response = await makeRequest(token);

  // If unauthorized, try once more with a fresh token
  if (response.status === 401) {
    console.log('🔄 [spotify] Token expired, refreshing...');
    token = await fetchNewToken(); // Force new token
    response = await makeRequest(token);
  }

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    console.error(`❌ [spotify] Search failed for '${query}':`, response.status, response.statusText, text);
    throw new Error('Failed to search playlists');
  }

  const data = await response.json();
  console.log(`✅ [spotify] Search results for '${query}':`, data.playlists?.items?.length ?? 0);
  
  // Find the first valid playlist
  const validPlaylist = data.playlists?.items?.find((playlist: { id?: string; name?: string }) => playlist && playlist.id);
  if (!validPlaylist) {
    console.warn(`ℹ️ [spotify] No valid playlists found for '${query}'`);
    return [];
  }

  console.log('🎼 [spotify] Using playlist:', validPlaylist.name, 'id:', validPlaylist.id);
  
  // Get tracks from this playlist with retry logic
  const makeTracksRequest = async (authToken: string) => {
    return await fetch(
      `${SPOTIFY_API_BASE}/playlists/${validPlaylist.id}/tracks?limit=50`,
      {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
        cache: 'no-store',
      }
    );
  };

  let tracksResponse = await makeTracksRequest(token);

  // If unauthorized, try once more with a fresh token
  if (tracksResponse.status === 401) {
    console.log('🔄 [spotify] Token expired during tracks fetch, refreshing...');
    token = await fetchNewToken(); // Force new token
    tracksResponse = await makeTracksRequest(token);
  }

  if (!tracksResponse.ok) {
    const text = await tracksResponse.text().catch(() => '');
    console.error(`❌ [spotify] Failed to fetch tracks for '${query}':`, tracksResponse.status, tracksResponse.statusText, text);
    throw new Error('Failed to get playlist tracks');
  }

  const tracksData = await tracksResponse.json();
  console.log('✅ [spotify] Tracks fetched:', tracksData.items?.length ?? 0);
  const tracks = (tracksData.items || [])
    .map((item: { track: SpotifyTrack | null }) => item?.track ?? null)
    .filter((t: SpotifyTrack | null): t is SpotifyTrack => !!(t && t.id));
  console.log('🎯 [spotify] Usable tracks after filter:', tracks.length);
  
  return tracks;
}
