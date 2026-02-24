/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface TShirtProps {
  color: string;
  side: 'front' | 'back';
  children?: React.ReactNode;
  position?: string;
}

export const TShirt: React.FC<TShirtProps> = ({ color, side, children, position = 'center' }) => {
  // Tişört üzerindeki baskı alanlarını milimetrik olarak burada tanımlıyoruz
  const getPositionClasses = (pos: string) => {
    switch (pos) {
      case 'left-chest': // Giyen kişiye göre sol (Önizlemede sağ)
        return 'top-[28%] left-[68%] -translate-x-1/2 -translate-y-1/2 w-[18%]';
      case 'right-chest': // Giyen kişiye göre sağ (Önizlemede sol)
        return 'top-[28%] left-[32%] -translate-x-1/2 -translate-y-1/2 w-[18%]';
      case 'back-large': // Arka büyük baskı
        return 'top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%]';
      case 'center': // Tam orta
      default:
        return 'top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45%]';
    }
  };

  return (
    <div className="relative w-full max-w-[480px] aspect-[4/5] flex items-center justify-center mx-auto">
      {/* Detaylı T-Shirt SVG */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)] transition-colors duration-500"
        style={{ fill: color }}
      >
        {side === 'front' ? (
          // Ön Yüz Çizimi (Yaka daha aşağıda)
          <path d="M20,10 L35,5 Q50,15 65,5 L80,10 L95,35 L80,40 L80,95 L20,95 L20,40 L5,35 Z" />
        ) : (
          // Arka Yüz Çizimi (Yaka daha yukarıda)
          <path d="M20,10 L35,8 Q50,10 65,8 L80,10 L95,35 L80,40 L80,95 L20,95 L20,40 L5,35 Z" />
        )}
      </svg>
      
      {/* Baskı Alanı - backfaceVisibility: hidden ile dönme efektinde netlik sağlıyoruz */}
      <div 
        style={{ backfaceVisibility: 'hidden' }}
        className={`absolute ${getPositionClasses(position)} flex flex-col items-center justify-center text-center pointer-events-none`}
      >
        {children}
      </div>
    </div>
  );
};