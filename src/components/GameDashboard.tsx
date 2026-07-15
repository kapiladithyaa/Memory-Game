'use client';

import React, { useEffect, useState } from 'react';
import { isMuted, setMuted, playFlip } from '../utils/sound';

interface GameDashboardProps {
  moves: number;
  timer: number;
  bestScore: number | null;
  gridSize: number;
  onReset: () => void;
  onBack: () => void;
}

export default function GameDashboard({
  moves,
  timer,
  bestScore,
  gridSize,
  onReset,
  onBack,
}: GameDashboardProps) {
  const [muted, setMutedState] = useState(false);

  useEffect(() => {
    setMutedState(isMuted());
  }, []);

  const toggleMuted = () => {
    const newState = !muted;
    setMuted(newState);
    setMutedState(newState);
    playFlip();
  };

  const formatTime = (secs: number): string => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-6 p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-md flex flex-wrap items-center justify-between gap-4 select-none">
      <div className="flex items-center gap-3">
        <button
          onClick={() => { playFlip(); onBack(); }}
          className="p-2 text-sm font-semibold rounded-lg border border-slate-700 bg-slate-800/50 hover:bg-slate-700 text-slate-350 hover:text-white transition-all cursor-pointer"
        >
          ← Menu
        </button>
        <button
          onClick={toggleMuted}
          className="p-2 text-sm font-semibold rounded-lg border border-slate-750 bg-slate-800/30 hover:bg-slate-700 text-slate-300 transition-all cursor-pointer"
          aria-label="Toggle sound mute"
        >
          {muted ? '🔇 Muted' : '🔊 Sound'}
        </button>
      </div>

      <div className="flex items-center gap-6 md:gap-8 flex-1 justify-center">
        {/* Timer */}
        <div className="text-center">
          <p className="text-xs uppercase tracking-wider text-slate-500 font-mono">Time</p>
          <p className="text-xl md:text-2xl font-black text-cyan-400 font-mono drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">
            {formatTime(timer)}
          </p>
        </div>

        {/* Moves */}
        <div className="text-center">
          <p className="text-xs uppercase tracking-wider text-slate-500 font-mono">Moves</p>
          <p className="text-xl md:text-2xl font-black text-pink-400 font-mono drop-shadow-[0_0_8px_rgba(244,114,182,0.4)]">
            {moves}
          </p>
        </div>

        {/* Best Score */}
        <div className="text-center">
          <p className="text-xs uppercase tracking-wider text-slate-500 font-mono">Best (L-Score)</p>
          <p className="text-xl md:text-2xl font-black text-purple-400 font-mono drop-shadow-[0_0_8px_rgba(192,132,252,0.4)]">
            {bestScore === null ? '--' : bestScore}
          </p>
        </div>
      </div>

      <div>
        <button
          onClick={() => { playFlip(); onReset(); }}
          className="px-4 py-2 text-sm font-bold text-slate-950 bg-gradient-to-r from-pink-300 to-purple-300 rounded-lg hover:from-pink-400 hover:to-purple-400 shadow-[0_0_12px_rgba(244,114,182,0.3)] hover:shadow-[0_0_18px_rgba(244,114,182,0.5)] transition-all cursor-pointer"
        >
          Reset Match 🔄
        </button>
      </div>
    </div>
  );
}
