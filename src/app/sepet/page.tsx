'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ArrowRight, ChevronLeft, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
  // Ürünleri state içine alarak dinamik yönetimi sağladık
  const [items, setItems] = useState([
    { id: 1, name: 'Starboy Oversize Tee', artist: 'The Weeknd', price: 1499, size: 'M', color: 'Beyaz', qty: 1, img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400' },
  ]);

  // Miktar artırma/azaltma fonksiyonu
  const updateQty = (id: number, delta: number) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ));
  };

  // Ürün silme fonksiyonu
  const removeItem = (id: number) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const subtotal = items.reduce((acc, item) => acc + (item.price * item.qty), 0);

  return (
    <div className="min-h-screen bg-[#FBFBFD] pt-24 pb-20 px-6 md:px-20 text-black">
      <div className="max-w-5xl mx-auto">
        {/* Üst Kısım */}
        <div className="flex items-center justify-between mb-12">
          <Link href="/" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 hover:text-black transition-colors">
            <ChevronLeft size={14} /> Alışverişe Devam Et
          </Link>
          <h1 className="text-3xl font-bold tracking-tighter flex items-center gap-4">
            Sepetim <span className="text-zinc-300 font-light text-xl">/ {items.length} Ürün</span>
          </h1>
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Ürün Listesi */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    key={item.id} 
                    className="bg-white p-6 rounded-[2.5rem] border border-zinc-100 flex gap-8 items-center group shadow-sm hover:shadow-md transition-shadow"
                  >
                    {/* Ürün Görseli */}
                    <div className="w-28 h-36 flex-shrink-0 overflow-hidden rounded-2xl bg-[#f5f5f7]">
                       <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>

                    {/* Detaylar */}
                    <div className="flex-1 space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-xl tracking-tight leading-none">{item.name}</h3>
                          <p className="text-[10px] text-zinc-400 uppercase tracking-widest mt-2 font-bold">{item.artist}</p>
                        </div>
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="text-zinc-200 hover:text-red-500 transition-colors p-2"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                        <span className="bg-zinc-50 px-3 py-1 rounded-full">Beden: {item.size}</span>
                        <span className="bg-zinc-50 px-3 py-1 rounded-full">Renk: {item.color}</span>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        {/* Miktar Kontrolü */}
                        <div className="flex items-center gap-4 bg-zinc-50 rounded-full px-4 py-2 border border-zinc-100">
                          <button onClick={() => updateQty(item.id, -1)} className="p-1 hover:scale-120 transition-transform"><Minus size={14} /></button>
                          <span className="text-sm font-black w-4 text-center">{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)} className="p-1 hover:scale-120 transition-transform"><Plus size={14} /></button>
                        </div>
                        <span className="font-bold text-xl tracking-tighter">{(item.price * item.qty).toLocaleString()} TL</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Sipariş Özeti */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-black text-white p-10 rounded-[3rem] shadow-2xl space-y-8 sticky top-32"
            >
              <h3 className="font-bold text-2xl tracking-tighter">Sipariş Özeti</h3>
              
              <div className="space-y-4 border-b border-white/10 pb-8 text-zinc-400">
                <div className="flex justify-between text-sm uppercase tracking-widest">
                  <span>Ara Toplam</span> 
                  <span className="text-white font-bold">{subtotal.toLocaleString()} TL</span>
                </div>
                <div className="flex justify-between text-sm uppercase tracking-widest">
                  <span>Kargo</span> 
                  <span className="text-green-400 font-black text-[10px]">Ücretsiz</span>
                </div>
              </div>

              <div className="flex justify-between items-end">
                <span className="text-xs uppercase tracking-[0.3em] font-bold text-zinc-500">Ödenecek Tutar</span>
                <span className="text-4xl font-black tracking-tighter italic">{subtotal.toLocaleString()} TL</span>
              </div>

              <Link 
                href="/odeme" 
                className="w-full bg-white text-black py-6 rounded-full font-bold uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-3 hover:bg-zinc-200 transition-all active:scale-[0.98]"
              >
                Ödemeye Geç <ArrowRight size={16} />
              </Link>

              <div className="flex items-center justify-center gap-4 pt-4 opacity-30 grayscale invert">
                 {/* Ödeme Logoları (Simbolik) */}
                 <div className="w-8 h-5 bg-white/20 rounded-sm"></div>
                 <div className="w-8 h-5 bg-white/20 rounded-sm"></div>
                 <div className="w-8 h-5 bg-white/20 rounded-sm"></div>
              </div>
            </motion.div>
          </div>
        ) : (
          <div className="py-40 text-center flex flex-col items-center gap-6">
            <div className="w-20 h-20 bg-zinc-100 rounded-full flex items-center justify-center text-zinc-300">
              <ShoppingCart size={32} />
            </div>
            <h2 className="text-2xl font-bold tracking-tight">Sepetin şu an boş görünüyor.</h2>
            <Link href="/" className="bg-black text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-all">
              Koleksiyonu Keşfet
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}