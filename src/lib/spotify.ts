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

export async function getSpotifyAccessToken(): Promise<string> {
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
  return data.access_token;
}

export async function searchTracks(query: string, accessToken: string): Promise<SpotifyTrack[]> {
  const response = await fetch(
    `${SPOTIFY_API_BASE}/search?q=${encodeURIComponent(query)}&type=track&limit=20`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: 'no-store',
    }
  );

  if (!response.ok) {
    throw new Error('Failed to search tracks');
  }

  const data = await response.json();
  return data.tracks.items;
}

export async function getPlaylistByGenre(genre: string, accessToken: string): Promise<SpotifyTrack[]> {
  // Search for playlists by genre
  console.log('🎯 [spotify] Searching playlists for genre:', genre);
  const response = await fetch(
    `${SPOTIFY_API_BASE}/search?q=${encodeURIComponent(genre)}&type=playlist&limit=1`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: 'no-store',
    }
  );

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    console.error('❌ [spotify] Playlist search failed:', response.status, response.statusText, text);
    throw new Error('Failed to get playlists');
  }

  const data = await response.json();
  console.log('✅ [spotify] Playlist search results:', data.playlists?.items?.length ?? 0);
  
  if (!data.playlists?.items?.length || !data.playlists.items[0]) {
    console.warn('ℹ️ [spotify] No playlists found for genre:', genre);
    return [];
  }

  const playlistId = data.playlists.items[0].id;
  if (!playlistId) {
    console.warn('ℹ️ [spotify] Playlist has no id for genre:', genre);
    return [];
  }
  console.log('🎼 [spotify] Using playlist id:', playlistId);

  // Get tracks from the playlist
  const tracksResponse = await fetch(
    `${SPOTIFY_API_BASE}/playlists/${playlistId}/tracks?limit=50`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: 'no-store',
    }
  );

  if (!tracksResponse.ok) {
    const text = await tracksResponse.text().catch(() => '');
    console.error('❌ [spotify] Fetch playlist tracks failed:', tracksResponse.status, tracksResponse.statusText, text);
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

export async function getTopTracks(accessToken: string): Promise<SpotifyTrack[]> {
  // Try multiple search terms to find popular playlists
  const searchTerms = [
    "Today's Top Hits",
    "Hot Hits USA", 
    "Global Top 50",
    "Pop Rising",
    "Top 50 - Global"
  ];

  for (const searchTerm of searchTerms) {
    console.log(`🎯 [spotify] Searching for '${searchTerm}' playlist...`);
    const response = await fetch(
      `${SPOTIFY_API_BASE}/search?q=${encodeURIComponent(searchTerm)}&type=playlist&limit=5`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        cache: 'no-store',
      }
    );

    if (!response.ok) {
      console.warn(`⚠️ [spotify] Search failed for '${searchTerm}':`, response.status);
      continue;
    }

    const data = await response.json();
    console.log(`✅ [spotify] Search results for '${searchTerm}':`, data.playlists?.items?.length ?? 0);
    
    // Find the first valid playlist
    const validPlaylist = data.playlists?.items?.find((playlist: { id?: string; name?: string }) => playlist && playlist.id);
    if (validPlaylist) {
      console.log('🎼 [spotify] Using playlist:', validPlaylist.name, 'id:', validPlaylist.id);
      
      // Get tracks from this playlist
      const tracksResponse = await fetch(
        `${SPOTIFY_API_BASE}/playlists/${validPlaylist.id}/tracks?limit=100`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          cache: 'no-store',
        }
      );

      if (!tracksResponse.ok) {
        console.warn(`⚠️ [spotify] Failed to fetch tracks for '${searchTerm}'`);
        continue;
      }

      const tracksData = await tracksResponse.json();
      console.log('✅ [spotify] Tracks fetched:', tracksData.items?.length ?? 0);
      const tracks = (tracksData.items || [])
        .map((item: { track: SpotifyTrack | null }) => item?.track ?? null)
        .filter((t: SpotifyTrack | null): t is SpotifyTrack => !!(t && t.id));
      console.log('🎯 [spotify] Usable tracks after filter:', tracks.length);
      
      if (tracks.length > 0) {
        return tracks;
      }
    }
  }

  console.warn("ℹ️ [spotify] No valid playlists found with any search terms");
  return [];
}

export async function getPlaylistByQuery(query: string, accessToken: string): Promise<SpotifyTrack[]> {
  console.log(`🎯 [spotify] Searching for '${query}' playlist...`);
  const response = await fetch(
    `${SPOTIFY_API_BASE}/search?q=${encodeURIComponent(query)}&type=playlist&limit=5`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: 'no-store',
    }
  );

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
  
  // Get tracks from this playlist
  const tracksResponse = await fetch(
    `${SPOTIFY_API_BASE}/playlists/${validPlaylist.id}/tracks?limit=50`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: 'no-store',
    }
  );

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
