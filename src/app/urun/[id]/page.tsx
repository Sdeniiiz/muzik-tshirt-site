'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Star, ShieldCheck, Truck, Music4, ChevronRight, ArrowLeft, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { PRODUCTS } from '@/constant/products';

export default function ProductDetail() {
  const router = useRouter();
  const params = useParams();
  const [selectedSize, setSelectedSize] = useState('M');
  const [activeImg, setActiveImg] = useState(0);

  const product = PRODUCTS.find(p => p.id === params.id) || PRODUCTS[0];

  // Spotify bağlantısı (Link yapısı)
  const spotifyUrl = `https://open.spotify.com/track/7mxvYv9uQ0jF0S0Ssz6N3S0${product.spotifyTrackId}`;

  const handleAddToCart = () => {
    router.push('/sepet');
  };

  return (
    <div className="min-h-screen bg-white pt-24 pb-12 px-6 md:px-20 text-black">
      <div className="max-w-7xl mx-auto flex items-center justify-between mb-8">
        <Link href="/" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-black">
          <ArrowLeft size={14} /> Geri Dön
        </Link>
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-zinc-400">
          <Link href="/" className="hover:text-black">Koleksiyon</Link> 
          <ChevronRight size={10} /> 
          <span className="text-black font-bold">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* SOL: Ürün Görselleri */}
        <div className="space-y-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-[#f5f5f7]">
            <motion.img 
              key={activeImg}
              src={product.images[activeImg]} 
              className="w-full h-full object-cover" 
            />
          </motion.div>
          <div className="grid grid-cols-2 gap-4">
            {product.images.map((img, idx) => (
              <div key={idx} onClick={() => setActiveImg(idx)} className={`aspect-square rounded-3xl overflow-hidden cursor-pointer border-2 ${activeImg === idx ? 'border-black' : 'border-transparent opacity-60'}`}>
                <img src={img} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* SAĞ: Ürün Bilgileri */}
        <div className="flex flex-col pt-4">
          <div className="mb-8 text-left">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-4">{product.name}</h1>
            <p className="text-zinc-500 uppercase tracking-widest text-xs mb-6 font-semibold">{product.edition}</p>
            <span className="text-4xl font-light tracking-tighter">{product.price}</span>
          </div>

          {/* --- YENİLENMİŞ SPOTIFY GÖMÜLÜ OYNATICI (PLAYER) --- */}
          <div className="space-y-4 mb-10">
            <div className="bg-zinc-950 rounded-[2.5rem] p-6 shadow-2xl border border-zinc-800">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-zinc-800">
                   <img src={product.images[0]} alt="Now Playing" className="w-full h-full object-cover opacity-80" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="text-[10px] uppercase tracking-widest text-green-500 font-bold animate-pulse">Şu an çalıyor</p>
                  <h4 className="text-white font-bold truncate text-sm">No.1 - Sinekler Soğukta Salak</h4>
                </div>
                <Music4 className="text-green-500" size={20} />
              </div>

              {/* Gerçek Spotify Player Embed */}
              <div className="relative w-full overflow-hidden rounded-2xl bg-black">
                <iframe 
                  style={{ borderRadius: "12px" }}
                  src={`https://open.spotify.com/embed/track/${product.spotifyTrackId}?utm_source=generator&theme=0`} 
                  width="100%" 
                  height="152" 
                  frameBorder="0" 
                  allowFullScreen={true}
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                  loading="lazy"
                  className="bg-transparent"
                ></iframe>
              </div>
              
              <motion.a 
                href={spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-green-500 transition-colors"
              >
                Spotify Uygulamasında Aç <ExternalLink size={12} />
              </motion.a>
            </div>
          </div>

          <button onClick={handleAddToCart} className="w-full bg-black text-white py-7 rounded-full font-bold uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-3 hover:bg-zinc-800 transition-all active:scale-95">
            <ShoppingBag size={18} /> Sepete Ekle
          </button>
        </div>
      </div>
    </div>
  );
}