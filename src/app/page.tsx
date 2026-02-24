'use client';

import Link from 'next/link';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Play, Smartphone, Menu, Music, Sparkles } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-black selection:text-white">
      {/* --- Navigasyon --- */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-zinc-100 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Music size={24} />
          <h1 className="text-xl font-bold tracking-tighter uppercase">Rhythm & Wear</h1>
        </div>
        
        <div className="hidden md:flex space-x-10 text-[11px] font-bold uppercase tracking-[0.2em]">
          <Link href="/" className="hover:text-zinc-400 transition">Ana Sayfa</Link>
          <Link href="/tasarla" className="hover:text-zinc-400 transition">Kendi Tasarımını Yap</Link>
          <Link href="/hikayemiz" className="hover:text-zinc-400 transition">Hikayemiz</Link>
        </div>

        <div className="flex items-center space-x-5">
          <Link href="/sepet" className="relative p-1">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
          </Link>
          <Menu size={20} className="md:hidden cursor-pointer" />
        </div>
      </nav>

      {/* --- Hero Bölümü --- */}
      <section className="relative h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0 flex items-center justify-center">
           <div className="w-full h-full bg-[#f5f5f7] flex items-center justify-center">
              <motion.h2 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 0.03, scale: 1 }}
                transition={{ duration: 2 }}
                className="text-[25vw] font-black pointer-events-none select-none text-black"
              >
                MUSIC
              </motion.h2>
           </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 text-center px-4"
        >
          <div className="flex items-center justify-center gap-2 mb-6 text-zinc-500 uppercase tracking-[0.4em] text-[10px] font-bold">
            <Sparkles size={12} />
            <span>Giyilebilir Melodi Deneyimi</span>
          </div>
          <h2 className="text-6xl md:text-[100px] font-bold tracking-tighter leading-[0.9] mb-10 text-black">
            Müziği <br /> <span className="italic text-zinc-400 font-light text-black/40">Üzerinde Taşı.</span>
          </h2>
          <Link href="/tasarla">
            <button className="bg-black text-white px-12 py-5 rounded-full text-[12px] font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all hover:px-14">
              Hemen Tasarla
            </button>
          </Link>
        </motion.div>
      </section>

      {/* --- Ürün Gridi --- */}
      <section className="py-32 px-6 md:px-20 max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <h3 className="text-4xl font-bold tracking-tighter text-black">Haftanın Favorileri</h3>
          <p className="max-w-[300px] text-zinc-500 text-sm leading-relaxed">
            Her tasarım, Spotify QR kodu ile o anın ruhunu saniyeler içinde telefonuna taşır.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-black">
          <ProductCard 
            id="starboy"
            title="Starboy" 
            artist="The Weeknd" 
            price="1.499 TL" 
            image="https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=800"
          />
          <ProductCard 
            id="lost-in-yesterday"
            title="Lost in Yesterday" 
            artist="Tame Impala" 
            price="1.299 TL" 
            image="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800"
          />
          <ProductCard 
            id="after-hours"
            title="After Hours" 
            artist="The Weeknd" 
            price="1.499 TL" 
            image="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=800"
          />
        </div>
      </section>
    </div>
  );
}

function ProductCard({ id, title, artist, price, image }: { id: string, title: string, artist: string, price: string, image: string }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link href={`/urun/${id}`}>
      <motion.div 
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group cursor-pointer"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-[#f5f5f7] rounded-[2rem]">
          <motion.img 
            animate={{ scale: isHovered ? 1.08 : 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            src={image} 
            className="w-full h-full object-cover"
          />
          <AnimatePresence>
            {isHovered && (
              <motion.div 
                initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                animate={{ opacity: 1, backdropFilter: "blur(10px)" }}
                exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                className="absolute inset-0 bg-black/20 flex flex-col justify-center items-center text-white"
              >
                <div className="bg-white text-black p-4 rounded-full mb-4 shadow-2xl scale-110">
                  <Play size={20} fill="black" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Spotify'da Tara</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="mt-8 space-y-2">
          <div className="flex justify-between items-center">
            <h4 className="font-bold text-xl tracking-tight leading-none text-black">{title}</h4>
            <span className="text-zinc-400 text-sm font-medium">{price}</span>
          </div>
          <p className="text-zinc-500 text-[13px] uppercase tracking-widest">{artist}</p>
        </div>
      </motion.div>
    </Link>
  );
}