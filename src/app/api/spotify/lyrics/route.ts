import { NextResponse } from 'next/server';


export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const artist = searchParams.get('artist') || '';
  const title = searchParams.get('title') || '';

  if (!artist || !title) {
    return NextResponse.json({ lines: [] });
  }

  const cleanTitle = title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, 'i').replace(/ğ/g, 'g').trim();
  const cleanArtist = artist.toLowerCase().trim();

  try {
    const lrclibUrl = `https://lrclib.net/api/search?artist_name=${encodeURIComponent(cleanArtist)}&track_name=${encodeURIComponent(cleanTitle)}`;
    const lrcRes = await fetch(lrclibUrl, { next: { revalidate: 3600 } });

    if (lrcRes.ok) {
      const lrcData = await lrcRes.json();
      if (lrcData && lrcData.length > 0 && lrcData[0].plainLyrics) {
        const lines = lrcData[0].plainLyrics
          .split('\n')
          .map((l: string) => l.trim())
          .filter((l: string) => l.length > 0 && l.length < 100); // Çok uzun/bozuk satırları eledik
          
        return NextResponse.json({ lines });
      }
    }

    // Yedek Servis
    const lyristRes = await fetch(`https://lyrist.vercel.app/api/${encodeURIComponent(cleanTitle)}/${encodeURIComponent(cleanArtist)}`);
    if (lyristRes.ok) {
      const lyristData = await lyristRes.json();
      if (lyristData.lyrics) {
        const lines = lyristData.lyrics
          .split('\n')
          .map((l: string) => l.trim())
          .filter((l: string) => l.length > 0 && l.length < 100);
        return NextResponse.json({ lines });
      }
    }

    return NextResponse.json({ lines: [] });
  } catch (error) {
    return NextResponse.json({ lines: [] });
  }
}