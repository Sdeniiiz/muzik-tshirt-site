'use client';

import React, { useState } from 'react';
import { CreditCard, Lock, Truck, ChevronLeft, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const [isCompleted, setIsCompleted] = useState(false);

  const handleComplete = () => {
    setIsCompleted(true);
    // 2 saniye sonra ana sayfaya yönlendirebilirsin
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center text-center px-6">
        <CheckCircle2 size={80} className="text-green-500 mb-6" />
        <h1 className="text-4xl font-bold tracking-tighter mb-4">Siparişiniz Alındı!</h1>
        <p className="text-zinc-500 mb-10 max-w-sm">Rhythm & Wear'ı tercih ettiğiniz için teşekkürler. Melodiniz yola çıkmak üzere hazırlanıyor.</p>
        <Link href="/" className="bg-black text-white px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-all">
          Ana Sayfaya Dön
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-24 pb-20 px-6 md:px-20 text-black">
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* SOL: BİLGİ FORMU */}
        <div className="space-y-12">
          <Link href="/sepet" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 hover:text-black transition-colors">
            <ChevronLeft size={14} /> Sepete Dön
          </Link>

          {/* Teslimat Bölümü */}
          <section className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 bg-zinc-100 rounded-full flex items-center justify-center text-sm font-bold">1</div>
              <h2 className="text-2xl font-bold tracking-tight flex items-center gap-3">
                <Truck size={20} /> Teslimat Bilgileri
              </h2>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1 space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 ml-1">Ad</label>
                <input type="text" className="w-full bg-zinc-50 border border-zinc-100 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black transition-all" />
              </div>
              <div className="col-span-1 space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 ml-1">Soyad</label>
                <input type="text" className="w-full bg-zinc-50 border border-zinc-100 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black transition-all" />
              </div>
              <div className="col-span-2 space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 ml-1">E-posta Adresi</label>
                <input type="email" className="w-full bg-zinc-50 border border-zinc-100 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black transition-all" />
              </div>
              <div className="col-span-2 space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 ml-1">Teslimat Adresi</label>
                <textarea className="w-full bg-zinc-50 border border-zinc-100 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black h-32 transition-all resize-none"></textarea>
              </div>
            </div>
          </section>

          {/* Ödeme Bölümü */}
          <section className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 bg-zinc-100 rounded-full flex items-center justify-center text-sm font-bold">2</div>
              <h2 className="text-2xl font-bold tracking-tight flex items-center gap-3">
                <CreditCard size={20} /> Ödeme Yöntemi
              </h2>
            </div>

            <div className="space-y-4">
              <div className="bg-zinc-900 p-8 rounded-[2rem] text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 space-y-8">
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-8 bg-zinc-700/50 rounded-md animate-pulse"></div>
                    <span className="text-xs font-bold tracking-[0.2em] opacity-50 uppercase">Kredi Kartı</span>
                  </div>
                  <input 
                    type="text" 
                    placeholder="**** **** **** ****" 
                    className="bg-transparent text-2xl w-full focus:outline-none tracking-[0.2em] font-light placeholder:text-zinc-700" 
                  />
                  <div className="flex justify-between">
                    <input type="text" placeholder="AA/YY" className="bg-transparent text-xs focus:outline-none w-16 uppercase tracking-widest" />
                    <input type="text" placeholder="CVV" className="bg-transparent text-xs focus:outline-none w-12 text-right uppercase tracking-widest" />
                  </div>
                </div>
                {/* Kart Süsü */}
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-zinc-800 rounded-full blur-3xl opacity-50"></div>
              </div>
              <p className="text-[10px] text-zinc-400 text-center uppercase tracking-widest">Tüm ödemeler iyzico altyapısıyla korunmaktadır.</p>
            </div>
          </section>
        </div>

        {/* SAĞ: SİPARİŞ ÖZETİ */}
        <div className="sticky top-32">
          <div className="bg-[#f5f5f7] p-10 rounded-[3rem]">
            <div className="mb-10 flex flex-col items-center text-center">
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm">
                  <Lock size={24} className="text-black" />
               </div>
               <h3 className="font-bold text-xl tracking-tight">Güvenli Ödeme</h3>
               <p className="text-[10px] text-zinc-500 mt-2 uppercase tracking-widest font-bold">256-bit SSL Şifreleme</p>
            </div>

            <div className="space-y-6 border-b border-zinc-200 pb-8 mb-8">
              <div className="flex justify-between items-center group">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center font-bold text-xs shadow-sm group-hover:scale-105 transition-transform">1x</div>
                  <div>
                    <p className="text-sm font-bold tracking-tight">Starboy Oversize Tee</p>
                    <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">M / Beyaz</p>
                  </div>
                </div>
                <span className="text-sm font-black italic">1.499 TL</span>
              </div>
            </div>

            <div className="space-y-4 mb-10">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-zinc-400">
                <span>Ara Toplam</span> 
                <span className="text-black">1.499 TL</span>
              </div>
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-zinc-400">
                <span>Kargo</span> 
                <span className="text-green-600">Ücretsiz</span>
              </div>
              <div className="flex justify-between font-black text-3xl pt-6 border-t border-zinc-200 tracking-tighter">
                <span>Toplam</span> 
                <span>1.499 TL</span>
              </div>
            </div>

            <button 
              onClick={handleComplete}
              className="w-full bg-black text-white py-7 rounded-full font-bold uppercase tracking-[0.2em] text-[10px] shadow-2xl hover:bg-zinc-800 transition-all active:scale-[0.98]"
            >
              Siparişi Tamamla
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}