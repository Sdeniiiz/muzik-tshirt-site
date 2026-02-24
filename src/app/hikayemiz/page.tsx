'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Music, Heart, Globe, Sparkles } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20 px-6 md:px-20 text-black">
      <div className="max-w-3xl mx-auto space-y-16">
        
        {/* Başlık */}
        <section className="text-center space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="flex justify-center mb-4 text-zinc-400"
          >
            <Music size={32} strokeWidth={1} />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">Bir Melodiyi <br />Giymek.</h1>
          <p className="text-zinc-500 text-lg leading-relaxed italic">
            "Sadece bir tişört değil, taşınabilir bir hatıra."
          </p>
        </section>

        {/* Hikaye Metni */}
        <section className="prose prose-zinc leading-relaxed space-y-8 text-zinc-800">
          <p>
            Rhythm & Wear, müziğin sadece kulaklarda değil, yaşamın her anında hissedilmesi gerektiği inancıyla doğdu. Bizim için bir şarkı sadece ses dalgalarından ibaret değildir; bir duyguyu, bir dönemi ve bir karakteri temsil eder.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 py-10">
            <div className="space-y-4">
              <Sparkles className="text-zinc-400" size={24} />
              <h3 className="font-bold text-xl">Teknoloji & Tasarım</h3>
              <p className="text-sm text-zinc-500">Spotify QR kod entegrasyonu ile moda ve dijital dünyayı birleştiriyoruz. Her tasarımımız, senin hikayene açılan bir kapıdır.</p>
            </div>
            <div className="space-y-4">
              <Heart className="text-zinc-400" size={24} />
              <h3 className="font-bold text-xl">Premium Yaklaşım</h3>
              <p className="text-sm text-zinc-500">%100 pamuk dokular ve minimalist estetik ile uzun ömürlü, zamansız parçalar üretiyoruz.</p>
            </div>
          </div>
          <p>
            Bu platform, yazılım dünyasındaki öğrenme yolculuğumuzun ve yapay zeka ile içerik üretimindeki tutkumuzun bir sonucudur. Her bir kod satırı ve her bir tasarım, modern dünyanın ritmine ayak uydurmak için titizlikle hazırlandı.
          </p>
        </section>

        {/* Portföy Vurgusu (Opsiyonel) */}
        <section className="bg-zinc-50 p-10 rounded-[3rem] text-center space-y-4">
          <Globe size={24} className="mx-auto text-zinc-400" />
          <h3 className="font-bold uppercase tracking-widest text-[10px]">Vizyonumuz</h3>
          <p className="text-sm text-zinc-600">Yapay zeka destekli içerik üretimi ve modern web teknolojileri ile sosyal medya yönetiminde yeni bir standart belirliyoruz.</p>
        </section>
      </div>
    </div>
  );
}