import { NextResponse } from 'next/server';


export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  if (!query) return NextResponse.json([]);

  try {
    // 1. Spotify'dan Token Al
    const authOptions = {
      method: 'POST',
      headers: {
        'Authorization': 'Basic ' + Buffer.from(process.env.SPOTIFY_CLIENT_ID + ':' + process.env.SPOTIFY_CLIENT_SECRET).toString('base64'),
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: 'grant_type=client_credentials'
    };

    const tokenResponse = await fetch('https://accounts.spotify.com/api/token', authOptions);
    const tokenData = await tokenResponse.json();
    const token = tokenData.access_token;

    // 2. Şarkı Ara
    const searchResponse = await fetch(
      `https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=10`,
      {
        headers: { 'Authorization': `Bearer ${token}` }
      }
    );

    const data = await searchResponse.json();
    
    // Eğer Spotify'dan hata dönerse konsola yazdır
    if (data.error) {
      console.error("Spotify API Hatası:", data.error);
      return NextResponse.json([]);
    }

    return NextResponse.json(data.tracks.items);
  } catch (error) {
    console.error("Sunucu Hatası:", error);
    return NextResponse.json({ error: "Arama yapılamadı" }, { status: 500 });
  }
}