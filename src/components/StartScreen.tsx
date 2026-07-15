'use client';

import React from 'react';
import { playFlip } from '../utils/sound';

interface StartScreenProps {
  onStartGame: (gridSize: number) => void;
}

export default function StartScreen({ onStartGame }: StartScreenProps) {
  const options = [
    {
      size: 4,
      name: 'Gully Cricket (Easy)',
      desc: '4x4 Grid • 8 Pairs',
      tagline: 'Warm-up with a quick batting practice!',
      bgColor: 'hover:border-emerald-400 hover:shadow-[0_0_15px_rgba(52,211,153,0.5)]',
      textColor: 'text-emerald-400',
    },
    {
      size: 6,
      name: 'County Stadium (Medium)',
      desc: '6x6 Grid • 18 Pairs',
      tagline: 'Step up to the big league. Eyes on the ball!',
      bgColor: 'hover:border-pink-400 hover:shadow-[0_0_15px_rgba(244,114,182,0.5)]',
      textColor: 'text-pink-400',
    },
    {
      size: 8,
      name: 'World Cup Final (Hard)',
      desc: '8x8 Grid • 32 Pairs',
      tagline: 'Ultimate memory test. Legendary status awaits!',
      bgColor: 'hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(34,211,238,0.5)]',
      textColor: 'text-cyan-400',
    },
  ];

  const handleSelect = (size: number) => {
    playFlip();
    onStartGame(size);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-8 text-center select-none">
      {/* Glow Title */}
      <div className="relative mb-8 group">
        <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 opacity-75 blur-xl group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
        <div className="relative px-8 py-6 bg-slate-950 ring-1 ring-slate-800 rounded-2xl">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-300 via-purple-300 to-cyan-300">
            FLIPWICKET!
          </h1>
          <p className="mt-2 text-sm sm:text-lg font-medium text-slate-400 font-mono">
            🏏 Cricketer Memory Match Champ 🏆
          </p>
        </div>
      </div>

      <p className="max-w-md mb-10 text-slate-300 text-base sm:text-lg leading-relaxed">
        Test your cricket memory power! Flip cards to match legendary cricketers and their signature stats. Can you score a double-century with zero errors?
      </p>

      <div className="grid w-full max-w-xl gap-4">
        {options.map((opt) => (
          <button
            key={opt.size}
            onClick={() => handleSelect(opt.size)}
            className={`w-full p-6 text-left bg-slate-900/60 border border-slate-800 rounded-xl transition-all duration-300 transform hover:-translate-y-1 ${opt.bgColor} cursor-pointer group`}
          >
            <div className="flex justify-between items-center">
              <span className={`text-xl sm:text-2xl font-bold transition-colors ${opt.textColor}`}>
                {opt.name}
              </span>
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-slate-850 text-slate-400 font-mono border border-slate-700">
                {opt.desc}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-400 group-hover:text-slate-200 transition-colors">
              {opt.tagline}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
