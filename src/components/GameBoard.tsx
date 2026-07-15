'use client';

import React, { useEffect, useState } from 'react';
import { CRICKETERS, Cricketer } from '../utils/cricketers';
import Card from './Card';
import { playMatch, playMismatch, playFlip } from '../utils/sound';

interface CardData {
  uniqueId: string;
  cricketer: Cricketer;
  isFlipped: boolean;
  isMatched: boolean;
}

interface GameBoardProps {
  gridSize: number;
  moves: number;
  setMoves: React.Dispatch<React.SetStateAction<number>>;
  onWin: () => void;
  gameKey: number; // Used to trigger board resets
}

export default function GameBoard({ gridSize, moves, setMoves, onWin, gameKey }: GameBoardProps) {
  const [cards, setCards] = useState<CardData[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [lockBoard, setLockBoard] = useState(false);

  // Initialize and shuffle cards
  useEffect(() => {
    const totalCards = gridSize * gridSize;
    const numPairs = totalCards / 2;

    // Shuffle the source array and pick numPairs cricketers
    const shuffledSource = [...CRICKETERS].sort(() => Math.random() - 0.5);
    const selectedCricketers = shuffledSource.slice(0, numPairs);

    // Duplicate and map to CardData
    const gamePairs = [...selectedCricketers, ...selectedCricketers]
      .sort(() => Math.random() - 0.5)
      .map((cricketer, index) => ({
        uniqueId: `${cricketer.id}-${index}-${Math.random()}`,
        cricketer,
        isFlipped: false,
        isMatched: false,
      }));

    setCards(gamePairs);
    setFlippedIndices([]);
    setLockBoard(false);
  }, [gridSize, gameKey]);

  const handleCardClick = (clickedIdx: number) => {
    if (lockBoard || cards[clickedIdx].isFlipped || cards[clickedIdx].isMatched) return;

    // Flip the selected card
    const updatedCards = [...cards];
    updatedCards[clickedIdx].isFlipped = true;
    setCards(updatedCards);

    const newFlipped = [...flippedIndices, clickedIdx];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1);
      const [firstIdx, secondIdx] = newFlipped;

      if (cards[firstIdx].cricketer.id === cards[secondIdx].cricketer.id) {
        // MATCH FOUND
        setTimeout(() => {
          setCards((prev) => {
            const temp = [...prev];
            temp[firstIdx].isMatched = true;
            temp[secondIdx].isMatched = true;
            
            // Check if all cards matched
            if (temp.every((c) => c.isMatched)) {
              onWin();
            }
            return temp;
          });
          playMatch();
          setFlippedIndices([]);
        }, 300);
      } else {
        // MISMATCH
        setLockBoard(true);
        setTimeout(() => {
          setCards((prev) => {
            const temp = [...prev];
            temp[firstIdx].isFlipped = false;
            temp[secondIdx].isFlipped = false;
            return temp;
          });
          playMismatch();
          setFlippedIndices([]);
          setLockBoard(false);
        }, 1100);
      }
    }
  };

  // Determine standard grid columns layout dynamically
  const getGridColsClass = () => {
    if (gridSize === 4) return 'grid-cols-4';
    if (gridSize === 6) return 'grid-cols-6';
    return 'grid-cols-8';
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex items-center justify-center p-2">
      <div
        className={`grid ${getGridColsClass()} gap-2 sm:gap-3 w-full`}
        style={{
          // Extra scaling safety for very large grids (8x8) on smaller screens
          maxWidth: gridSize === 8 ? '850px' : gridSize === 6 ? '700px' : '500px',
        }}
      >
        {cards.map((card, idx) => (
          <Card
            key={card.uniqueId}
            card={card}
            onClick={() => handleCardClick(idx)}
          />
        ))}
      </div>
    </div>
  );
}
