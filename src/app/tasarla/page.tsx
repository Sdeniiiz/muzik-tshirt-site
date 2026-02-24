'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, ShoppingBag, Type as TypeIcon, Image as ImageIcon, 
  ChevronLeft, ChevronRight, Loader2, RotateCcw, Palette, Check, 
  Music2, MousePointer2
} from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Track {
  id: string;
  name: string;
  artist: string;
  img: string;
}

const SHIRT_COLORS = [
  { id: 'white', color: '#FFFFFF', label: 'Beyaz' },
  { id: 'black', color: '#121212', label: 'Siyah' },
  { id: 'gray', color: '#71717a', label: 'Gri' },
];

const FONTS = [
  { id: 'font-sans', name: 'Modern Sans', family: 'ui-sans-serif, system-ui' },
  { id: 'font-serif', name: 'Klasik Serif', family: 'ui-serif, Georgia' },
  { id: 'font-mono', name: 'Retro Mono', family: 'ui-monospace, SFMono-Regular' },
  { id: 'font-black', name: 'Heavy Impact', family: 'Inter, sans-serif', fontWeight: '900' },
];

export default function TasarlaPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [viewSide, setViewSide] = useState<'front' | 'back'>('front');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Track[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedSong, setSelectedSong] = useState<Track | null>(null);
  
  // --- DESIGN STATE ---
  const [tshirtColor, setTshirtColor] = useState('white');
  const [showImage, setShowImage] = useState(true);
  const [showLyrics, setShowLyrics] = useState(true); 
  const [lyricMode, setLyricMode] = useState<'manual' | 'auto'>('manual');
  const [selectedLyrics, setSelectedLyrics] = useState('DESIGN YOUR STORY');
  const [songLines, setSongLines] = useState<string[]>([]);
  const [isLoadingLyrics, setIsLoadingLyrics] = useState(false);
  
  const [fontSize, setFontSize] = useState(14);
  const [textColor, setTextColor] = useState('#000000'); 
  const [selectedFont, setSelectedFont] = useState(FONTS[0]);
  const [position, setPosition] = useState('center');

  // Spotify Arama
  const searchSpotify = useCallback(async (query: string) => {
    if (!query || query.length < 3) return;
    setIsSearching(true);
    try {
      const response = await fetch(`/api/spotify/search?q=${encodeURIComponent(query)}`);
      const data = await response.json();
      const tracks = Array.isArray(data) ? data : (data.tracks || data.items || []);
      setSearchResults(tracks.slice(0, 10).map((t: any) => ({
        id: t.id,
        name: t.name,
        artist: t.artists?.[0]?.name || t.artist || 'Bilinmeyen',
        img: t.album?.images?.[0]?.url || t.img || '/placeholder-album.jpg'
      })));
    } catch (e) { setSearchResults([]); } finally { setIsSearching(false); }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => searchSpotify(searchQuery), 500);
    return () => clearTimeout(timer);
  }, [searchQuery, searchSpotify]);

  // Sözleri Çek
  useEffect(() => {
    if (!selectedSong) return;
    const fetchLyrics = async () => {
      setIsLoadingLyrics(true);
      try {
        const res = await fetch(`/api/spotify/lyrics?artist=${encodeURIComponent(selectedSong.artist)}&title=${encodeURIComponent(selectedSong.name)}`);
        const data = await res.json();
        setSongLines(data.lines || []);
        if (data.lines?.length > 0) setSelectedLyrics(data.lines[0]);
      } catch (e) { setSelectedLyrics("Sözler bulunamadı."); } finally { setIsLoadingLyrics(false); }
    };
    fetchLyrics();
  }, [selectedSong]);

  const getPrintStyles = (pos: string) => {
    switch (pos) {
      case 'left-chest': return { top: '32%', left: '68%', width: '16%' };
      case 'right-chest': return { top: '32%', left: '32%', width: '16%' };
      case 'back-large': return { top: '45%', left: '50%', width: '55%' };
      default: return { top: '48%', left: '50%', width: '42%' };
    }
  };

  useEffect(() => {
    if (position === 'back-large') setViewSide('back');
    else if (viewSide === 'back' && position !== 'back-large') setViewSide('front');
  }, [position]);

  return (
    <div className="flex h-screen w-full bg-[#fcfcfe] overflow-hidden pt-16 font-sans text-zinc-900">
      
      {/* SIDEBAR: ASLA GENİŞLEMEYEN YAPI */}
      <aside className="relative flex flex-col w-[400px] min-w-[400px] max-w-[400px] border-r border-zinc-200 bg-white h-full z-30 shadow-2xl overflow-hidden shrink-0">
        
        <div className="p-6 border-b shrink-0 flex justify-between items-center bg-white">
          <div>
            <h1 className="text-2xl font-black italic tracking-tighter leading-none text-black uppercase">Rhythm & Wear</h1>
            <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-[0.2em] mt-1.5 flex items-center gap-1">
              <Music2 size={10}/> Studio Edition
            </p>
          </div>
          {step === 2 && (
            <button onClick={() => {setStep(1); setSelectedSong(null);}} className="p-2.5 hover:bg-zinc-100 rounded-full transition-all text-zinc-400 hover:text-black active:scale-90">
              <RotateCcw size={20} />
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-10 overflow-x-hidden custom-scrollbar">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div key="s1" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1">Şarkını Bul</label>
                  <div className="relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-black transition-colors" size={18} />
                    <input 
                      type="text" 
                      className="w-full bg-zinc-100 p-4 pl-12 rounded-2xl outline-none border border-transparent focus:border-zinc-200 focus:bg-white transition-all text-sm font-medium" 
                      placeholder="Şarkı ara..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)} 
                    />
                    {isSearching && <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 animate-spin text-zinc-400" size={18} />}
                  </div>
                </div>

                <div className="space-y-2">
                  {searchResults.map((s) => (
                    <button key={s.id} onClick={() => {setSelectedSong(s); setStep(2);}} className="w-full flex items-center gap-4 p-3 hover:bg-zinc-50 rounded-2xl transition-all group shrink-0 min-w-0 border border-transparent hover:border-zinc-100 text-left">
                      <img src={s.img} className="w-12 h-12 rounded-xl object-cover shadow-sm group-hover:shadow-md transition-all" alt="" />
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-sm truncate text-zinc-900">{s.name}</p>
                        <p className="text-[10px] text-zinc-400 font-black truncate uppercase tracking-tighter">{s.artist}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div key="s2" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-10 pb-20">
                
                {/* GÖRÜNÜRLÜK */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1">Görünürlük</label>
                  <div className="flex gap-2 p-1.5 bg-zinc-100 rounded-2xl border border-zinc-200/50">
                    <button onClick={() => setShowImage(!showImage)} className={`flex-1 py-3 rounded-xl text-[10px] font-black transition-all flex items-center justify-center gap-2 ${showImage ? 'bg-black text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-800'}`}>GÖRSEL</button>
                    <button onClick={() => setShowLyrics(!showLyrics)} className={`flex-1 py-3 rounded-xl text-[10px] font-black transition-all flex items-center justify-center gap-2 ${showLyrics ? 'bg-black text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-800'}`}>SÖZLER</button>
                  </div>
                </div>

                {/* SÖZ EDİTÖRÜ - KRİTİK TRUNCATE YAPISI KORUNDU */}
                {showLyrics && (
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <div className="flex gap-1 bg-zinc-100 p-1 rounded-xl border shrink-0">
                        <button onClick={() => setLyricMode('manual')} className={`flex-1 py-2 rounded-lg text-[10px] font-black transition-all ${lyricMode === 'manual' ? 'bg-white shadow-sm text-black' : 'text-zinc-400'}`}>MANUEL</button>
                        <button onClick={() => setLyricMode('auto')} className={`flex-1 py-2 rounded-lg text-[10px] font-black transition-all ${lyricMode === 'auto' ? 'bg-white shadow-sm text-black' : 'text-zinc-400'}`}>ŞARKIDAN</button>
                      </div>

                      {lyricMode === 'manual' ? (
                        <textarea className="w-full p-4 bg-zinc-50 border border-zinc-200 rounded-2xl text-sm font-bold min-h-[100px] outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all" value={selectedLyrics} onChange={(e) => setSelectedLyrics(e.target.value)} />
                      ) : (
                        <div className="max-h-48 overflow-y-auto space-y-1.5 p-2 bg-zinc-50 rounded-xl border border-zinc-200 overflow-x-hidden w-full custom-scrollbar min-w-0">
                          {isLoadingLyrics ? <Loader2 className="animate-spin mx-auto text-zinc-300 my-8" /> : 
                            songLines.map((line, i) => (
                              <button 
                                key={i} 
                                onClick={() => setSelectedLyrics(line)} 
                                className={`w-full text-left p-3 rounded-xl text-[11px] font-bold transition-all border-2 flex items-center min-w-0
                                  ${selectedLyrics === line ? 'bg-black text-white border-black shadow-md' : 'bg-white text-zinc-500 border-transparent hover:border-zinc-200'}`}
                              >
                                <span className="truncate block w-full">{line}</span>
                              </button>
                            ))
                          }
                        </div>
                      )}
                    </div>

                    {/* TİPOGRAFİ */}
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1">Tipografi</label>
                      <div className="grid grid-cols-2 gap-2">
                        {FONTS.map(f => (
                          <button key={f.id} onClick={() => setSelectedFont(f)} 
                            style={{ fontFamily: f.family, fontWeight: f.fontWeight || 'normal' }}
                            className={`p-3.5 border-2 rounded-xl text-xs transition-all ${selectedFont.id === f.id ? 'border-black bg-zinc-900 text-white shadow-lg' : 'border-zinc-100 text-zinc-500 hover:border-zinc-300'}`}>
                            {f.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* ÖZEL RENK SEÇİCİ - GÖRSELDEKİ GİBİ DÜZELTİLDİ */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-center px-1">
                        <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest flex items-center gap-2"><Palette size={14}/> Yazı Rengi</label>
                        <div className="px-2 py-0.5 rounded bg-zinc-100 text-[10px] font-mono font-bold uppercase border border-zinc-200">{textColor}</div>
                      </div>
                      <div className="flex items-center gap-4 p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
                        <div className="relative w-12 h-12 shrink-0 overflow-hidden rounded-full shadow-lg border-4 border-white group">
                           <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="absolute inset-0 w-[200%] h-[200%] -top-1/2 -left-1/2 cursor-pointer" />
                           <div style={{ backgroundColor: textColor }} className="w-full h-full pointer-events-none" />
                        </div>
                        <div className="text-left min-w-0 flex-1">
                           <p className="text-[10px] font-bold text-zinc-800 uppercase">Özel Palet</p>
                           <p className="text-[9px] text-zinc-400 font-medium">Sonsuz renk seçeneği için tıkla</p>
                        </div>
                      </div>
                    </div>

                    {/* BOYUT SLIDER */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-center px-1">
                        <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Boyut</span>
                        <span className="text-[10px] font-mono font-bold bg-zinc-100 px-2 py-1 rounded-md">{fontSize}px</span>
                      </div>
                      <input type="range" min="8" max="28" value={fontSize} onChange={(e) => setFontSize(parseInt(e.target.value))} className="w-full accent-black h-1.5 bg-zinc-100 rounded-lg appearance-none cursor-pointer" />
                    </div>
                  </div>
                )}

                {/* KONUM */}
                <div className="space-y-3 shrink-0 pt-6 border-t">
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest text-center">Konumlandırma</p>
                  <div className="grid grid-cols-2 gap-2">
                    {['center', 'left-chest', 'right-chest', 'back-large'].map(pos => (
                      <button key={pos} onClick={() => setPosition(pos)} className={`p-3.5 rounded-xl border-2 text-[10px] font-black uppercase transition-all ${position === pos ? 'bg-black text-white border-black shadow-lg' : 'bg-white text-zinc-400 border-zinc-100 hover:border-zinc-300'}`}>{pos.replace('-', ' ')}</button>
                    ))}
                  </div>
                </div>

                {/* TİŞÖRT RENGİ */}
                <div className="space-y-4 pt-6 border-t">
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest text-center">Tişört Rengi</p>
                  <div className="flex justify-center gap-6">
                    {SHIRT_COLORS.map(c => (
                      <button key={c.id} onClick={() => setTshirtColor(c.id)} className={`w-12 h-12 rounded-full border-4 transition-all relative ${tshirtColor === c.id ? 'border-black scale-110 shadow-xl' : 'border-zinc-100'}`}>
                        <div style={{ backgroundColor: c.color }} className="w-full h-full rounded-full border border-black/5" />
                        {tshirtColor === c.id && <Check size={14} className={`absolute inset-0 m-auto ${c.id === 'white' ? 'text-black' : 'text-white'}`} />}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        {/* SEPETE EKLE */}
        <div className="p-6 border-t shrink-0 bg-white shadow-[0_-20px_40px_rgba(0,0,0,0.03)] z-10">
          <button onClick={() => router.push('/sepet')} className="w-full bg-black text-white py-5 rounded-[1.5rem] font-black text-[11px] tracking-[0.25em] uppercase active:scale-95 hover:opacity-90 transition-all shadow-xl flex items-center justify-center gap-3">
            <ShoppingBag size={18} /> SEPETE EKLE - ₺149,99
          </button>
        </div>
      </aside>

      {/* --- ANA ÖNİZLEME: BEYAZ TİŞÖRT DÜZELTİLDİ --- */}
      <main className="flex-1 h-full bg-[#fcfcfe] relative flex flex-col items-center justify-center p-12 overflow-hidden bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:32px_32px]">
        
        <div className="absolute top-10 flex gap-1 bg-white/90 backdrop-blur-xl p-1.5 rounded-2xl shadow-2xl border border-zinc-200/50 z-20">
          <button onClick={() => setViewSide('front')} className={`px-10 py-3 rounded-xl text-[10px] font-black transition-all ${viewSide === 'front' ? 'bg-black text-white shadow-xl' : 'text-zinc-400 hover:text-black'}`}>ÖN GÖRÜNÜM</button>
          <button onClick={() => setViewSide('back')} className={`px-10 py-3 rounded-xl text-[10px] font-black transition-all ${viewSide === 'back' ? 'bg-black text-white shadow-xl' : 'text-zinc-400 hover:text-black'}`}>ARKA GÖRÜNÜM</button>
        </div>

        <div className="relative w-full h-full max-w-[580px] max-h-[750px] flex items-center justify-center">
          <motion.div animate={{ rotateY: viewSide === 'front' ? 0 : 180 }} transition={{ type: "spring", stiffness: 50, damping: 15 }} style={{ transformStyle: 'preserve-3d' }} className="relative w-full h-full flex items-center justify-center">
            
            {/* TIŞÖRT SVG: BEYAZDA BELİRGİN OLMASI İÇİN STROKE VE FİLTRE EKLENDİ */}
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_45px_80px_rgba(0,0,0,0.12)] transition-all duration-500" 
              style={{ 
                fill: tshirtColor === 'black' ? '#1a1a1b' : tshirtColor === 'gray' ? '#71717a' : '#FFFFFF',
                filter: tshirtColor === 'white' ? 'drop-shadow(0 0 2px rgba(0,0,0,0.05))' : 'none'
              }}>
              <path 
                d="M20,15 L35,10 Q50,20 65,10 L80,15 L95,40 L85,45 L80,40 L80,95 L20,95 L20,45 L15,40 Z" 
                stroke={tshirtColor === 'white' ? '#e5e5e7' : 'transparent'}
                strokeWidth="0.2"
              />
            </svg>
            
            <div style={{ transform: viewSide === 'back' ? 'rotateY(180deg)' : 'none', backfaceVisibility: 'hidden', position: 'absolute', inset: 0 }} className="z-10 pointer-events-none flex items-center justify-center">
              <div 
                className="absolute flex flex-col items-center justify-center transition-all duration-500 gap-3 px-2 w-full"
                style={{
                  top: getPrintStyles(position).top,
                  left: getPrintStyles(position).left,
                  width: getPrintStyles(position).width,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                {showImage && selectedSong && (
                  <motion.img initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} src={selectedSong.img} className="w-full h-auto rounded-sm shadow-2xl border border-white/10" />
                )}
                {showLyrics && (
                  <p className="w-full leading-tight uppercase text-center break-words transition-all duration-300" 
                    style={{ 
                      fontSize: `${fontSize * 0.9}px`, 
                      color: textColor,
                      fontFamily: selectedFont.family,
                      fontWeight: selectedFont.fontWeight || 'bold'
                    }}>
                    {selectedLyrics}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 flex flex-col items-center gap-2 text-zinc-300">
            <p className="text-[10px] font-black uppercase tracking-[0.6em]">Rhythm & Wear Studio</p>
        </div>
      </main>
    </div>
  );
}