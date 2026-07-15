'use client';

import React, { useState, useEffect } from 'react';
import StartScreen from '../components/StartScreen';
import GameDashboard from '../components/GameDashboard';
import GameBoard from '../components/GameBoard';
import WinModal from '../components/WinModal';
import { playWin } from '../utils/sound';

export default function Home() {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'win'>('start');
  const [gridSize, setGridSize] = useState<number>(4);
  const [moves, setMoves] = useState<number>(0);
  const [timer, setTimer] = useState<number>(0);
  const [bestScore, setBestScore] = useState<number | null>(null);
  const [gameKey, setGameKey] = useState<number>(0);

  // Load best score when difficulty or game state changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const score = localStorage.getItem(`flipgame_best_${gridSize}`);
      setBestScore(score ? parseInt(score, 10) : null);
    }
  }, [gridSize, gameState]);

  // Game timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (gameState === 'playing') {
      interval = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [gameState]);

  const handleStartGame = (size: number) => {
    setGridSize(size);
    setMoves(0);
    setTimer(0);
    setGameKey((prev) => prev + 1);
    setGameState('playing');
  };

  const handleWin = () => {
    setGameState('win');
    playWin();

    // Save best score if applicable
    if (typeof window !== 'undefined') {
      const currentBest = localStorage.getItem(`flipgame_best_${gridSize}`);
      const best = currentBest ? parseInt(currentBest, 10) : null;
      if (best === null || moves < best) {
        localStorage.setItem(`flipgame_best_${gridSize}`, moves.toString());
        setBestScore(moves);
      }
    }
  };

  const handleReset = () => {
    setMoves(0);
    setTimer(0);
    setGameKey((prev) => prev + 1);
    setGameState('playing');
  };

  const handleBackToMenu = () => {
    setGameState('start');
  };

  return (
    <main className="min-h-screen bg-[#080710] text-slate-100 flex flex-col items-center justify-start p-4 md:p-8 relative overflow-x-hidden">
      {/* Background glow graphics */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-pink-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-5xl z-10">
        {gameState === 'start' && (
          <StartScreen onStartGame={handleStartGame} />
        )}

        {(gameState === 'playing' || gameState === 'win') && (
          <>
            <GameDashboard
              moves={moves}
              timer={timer}
              bestScore={bestScore}
              gridSize={gridSize}
              onReset={handleReset}
              onBack={handleBackToMenu}
            />
            <GameBoard
              gridSize={gridSize}
              moves={moves}
              setMoves={setMoves}
              onWin={handleWin}
              gameKey={gameKey}
            />
          </>
        )}

        {gameState === 'win' && (
          <WinModal
            moves={moves}
            timer={timer}
            gridSize={gridSize}
            onRestart={handleReset}
          />
        )}
      </div>
    </main>
  );
}
