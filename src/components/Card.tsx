'use client';

import React from 'react';
import { Cricketer } from '../utils/cricketers';
import { playFlip } from '../utils/sound';

interface CardProps {
  card: {
    uniqueId: string;
    cricketer: Cricketer;
    isFlipped: boolean;
    isMatched: boolean;
  };
  onClick: () => void;
}

export default function Card({ card, onClick }: CardProps) {
  const { cricketer, isFlipped, isMatched } = card;

  const handleCardClick = () => {
    if (!isFlipped && !isMatched) {
      playFlip();
      onClick();
    }
  };

  // Helper to render cricketer category SVG icons
  const renderIcon = (type: Cricketer['iconType']) => {
    const baseClass = "w-10 h-10 stroke-current stroke-2 fill-none";
    switch (type) {
      case 'bat':
        return (
          <svg viewBox="0 0 24 24" className={baseClass}>
            <path d="M18 3l3 3L8 19l-4 1 1-4L18 3z" />
            <path d="M14 7l3 3" />
            <circle cx="5" cy="19" r="1" fill="currentColor" />
          </svg>
        );
      case 'ball':
        return (
          <svg viewBox="0 0 24 24" className={baseClass}>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 3a9 9 0 0 0 0 18" strokeDasharray="2 2" />
            <path d="M12 3c4.5 0 8 4.5 8 9s-3.5 9-8 9" />
            <path d="M12 3c-4.5 0-8 4.5-8 9s3.5 9 8 9" />
          </svg>
        );
      case 'gloves':
        return (
          <svg viewBox="0 0 24 24" className={baseClass}>
            <path d="M6 18V9a3 3 0 0 1 6 0v9M12 18V8a3 3 0 0 1 6 0v10" />
            <path d="M6 12h12v6H6z" />
            <path d="M4 18h16a2 2 0 0 1 2 2v1H2v-1a2 2 0 0 1 2-2z" />
          </svg>
        );
      case 'shield':
        return (
          <svg viewBox="0 0 24 24" className={baseClass}>
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        );
      case 'trophy':
        return (
          <svg viewBox="0 0 24 24" className={baseClass}>
            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
            <path d="M6 4h12v8c0 3-3 6-6 6s-6-3-6-6V4z" />
            <path d="M12 18v3M9 21h6" />
          </svg>
        );
      case 'stumps':
        return (
          <svg viewBox="0 0 24 24" className={baseClass}>
            <path d="M6 3h12M8 3v18M12 3v18M16 3v18" />
          </svg>
        );
    }
  };

  return (
    <div
      onClick={handleCardClick}
      className="w-full aspect-[3/4] cursor-pointer perspective-1000 select-none group"
    >
      <div
        className={`w-full h-full relative transition-transform duration-500 transform-style-3d ${
          isFlipped || isMatched ? 'rotate-y-180' : ''
        }`}
      >
        {/* Back Face (Unflipped card - Neon themed) */}
        <div className="absolute inset-0 w-full h-full rounded-xl bg-slate-950 border-2 border-slate-800 flex flex-col items-center justify-center backface-hidden group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.55)] transition-all duration-300">
          {/* Neon inner border */}
          <div className="w-[90%] h-[92%] rounded-lg border border-slate-800/80 flex flex-col items-center justify-center bg-slate-900/50 p-2 relative overflow-hidden">
            {/* Background glowing pattern */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 bg-gradient-to-tr from-pink-500/10 to-cyan-500/10 rounded-full blur-xl"></div>
            
            <span className="text-3xl sm:text-4xl text-slate-700 group-hover:text-cyan-400 group-hover:scale-110 transition-all duration-300">
              🏏
            </span>
            <div className="mt-2 text-[9px] sm:text-[11px] font-mono tracking-widest text-slate-500 group-hover:text-pink-400/80 transition-colors uppercase font-bold">
              FlipWicket
            </div>
          </div>
        </div>

        {/* Front Face (Flipped/Matched card - Pastel themed) */}
        <div
          className={`absolute inset-0 w-full h-full rounded-xl p-3 border-2 flex flex-col justify-between backface-hidden rotate-y-180 ${cricketer.color} ${cricketer.textColor} ${cricketer.glow}`}
        >
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider font-semibold opacity-75">
                {cricketer.role}
              </span>
              <h3 className="text-sm sm:text-base font-black leading-tight truncate max-w-[110px] sm:max-w-[130px]">
                {cricketer.name}
              </h3>
            </div>
            <div className="opacity-80">
              {renderIcon(cricketer.iconType)}
            </div>
          </div>

          {/* Nickname / Badge */}
          <div className="my-auto text-center">
            <span className="px-2 py-0.5 text-[9px] sm:text-[10px] font-mono font-bold rounded bg-black/10 inline-block truncate max-w-full">
              "{cricketer.nickname}"
            </span>
          </div>

          {/* Stat / Footer */}
          <div className="mt-auto border-t border-black/10 pt-1.5 flex flex-col justify-center items-center">
            <span className="text-[8px] sm:text-[9px] font-mono tracking-wide uppercase opacity-75">
              {cricketer.statLabel}
            </span>
            <span className="text-xs sm:text-sm font-black tracking-tight">
              {cricketer.statValue}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
