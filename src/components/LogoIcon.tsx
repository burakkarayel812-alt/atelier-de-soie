import React from 'react';
import Image from 'next/image';
import { asset } from '../lib/asset';

interface LogoIconProps {
  className?: string;
  showText?: boolean;
  color?: string;
}

export const LogoIcon: React.FC<LogoIconProps> = ({ 
  className = "w-[120px] h-20", 
  showText = false,
}) => {
  return (
    <div className={`relative inline-flex flex-col items-center justify-center ${className}`}>
      <div className="relative w-full h-full transition-transform duration-300 hover:scale-105">
        <Image
          src={asset("/images/logo.png")}
          alt="Atelier de Soie Logo"
          fill
          priority
          className="object-contain"
        />
      </div>
      {showText && (
        <div className="text-center mt-2">
          <span className="block font-serif tracking-[0.2em] text-sm uppercase font-semibold text-gold-600">
            Atelier de Soie
          </span>
          <span className="block text-[10px] tracking-[0.3em] uppercase text-noir-400">
            — PARIS, 1978 —
          </span>
        </div>
      )}
    </div>
  );
};
