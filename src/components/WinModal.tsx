'use client';

import React from 'react';
import { playFlip } from '../utils/sound';

interface WinModalProps {
  moves: number;
  timer: number;
  gridSize: number;
  onRestart: () => void;
}

export default function WinModal({ moves, timer, gridSize, onRestart }: WinModalProps) {
  const formatTime = (secs: number): string => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Determine a playful cricket commentary title based on difficulty & number of moves
  const getCommentary = () => {
    const totalCards = gridSize * gridSize;
    const minPossibleMoves = totalCards / 2;
    const efficiency = minPossibleMoves / moves;

    if (efficiency >= 0.75) return { title: 'Sensational Double-Century! 🏏🔥', subtitle: 'Flawless performance, like Virat chasing in a final!' };
    if (efficiency >= 0.5) return { title: 'Glorious Century! 🏆🏏', subtitle: 'Top-class timing and placement. A stellar innings!' };
    if (efficiency >= 0.35) return { title: 'Solid Half-Century! 👏', subtitle: 'Good building of the innings. Solid technique!' };
    return { title: 'Survived the Spell! 😅', subtitle: 'A bit of edge play, but you carried your bat through!' };
  };

  const commentary = getCommentary();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in select-none">
      <div className="relative w-full max-w-md p-8 bg-slate-900 border border-slate-800 rounded-3xl text-center shadow-[0_0_30px_rgba(244,114,182,0.15)] overflow-hidden">
        {/* Dynamic Glowing Accents */}
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-pink-500/10 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-2xl"></div>

        <div className="relative z-10">
          <span className="text-6xl block mb-4 animate-bounce">🏆</span>
          
          <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-300 to-cyan-300 mb-2">
            {commentary.title}
          </h2>
          <p className="text-slate-400 text-sm mb-6 px-2 font-mono">
            {commentary.subtitle}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8 bg-slate-950/50 p-4 rounded-2xl border border-slate-850">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-500 font-mono">Total Moves</p>
              <p className="text-2xl font-black text-pink-400 font-mono mt-1">{moves}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-500 font-mono">Time Taken</p>
              <p className="text-2xl font-black text-cyan-400 font-mono mt-1">{formatTime(timer)}</p>
            </div>
          </div>

          <button
            onClick={() => {
              playFlip();
              onRestart();
            }}
            className="w-full py-4 text-base font-black text-slate-950 bg-gradient-to-r from-pink-300 via-purple-300 to-cyan-300 rounded-xl hover:from-pink-400 hover:to-cyan-400 shadow-[0_0_20px_rgba(192,132,252,0.3)] hover:shadow-[0_0_30px_rgba(192,132,252,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
          >
            Play Another Innings 🏏
          </button>
        </div>
      </div>
    </div>
  );
}
