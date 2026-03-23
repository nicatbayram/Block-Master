import { useState, useCallback, useRef } from 'react';
import { createEmptyBoard, canPlacePiece, placePiece, checkAndClearLines, checkGameOver } from '../utils/boardLogic';
import { generateInitialTray, generateRandomPiece } from '../utils/pieceGenerator';
import { calculateScore } from '../utils/scoreCalculator';

const CLEAR_ANIMATION_DELAY = 350; // ms to show clearing animation

export const useGameState = () => {
  const [board, setBoard] = useState(createEmptyBoard());
  const [score, setScore] = useState(0);
  const [trayPieces, setTrayPieces] = useState(generateInitialTray());
  const [comboCount, setComboCount] = useState(0);
  const [lastLinesCleared, setLastLinesCleared] = useState(0);
  const [lastAddedScore, setLastAddedScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [clearingCells, setClearingCells] = useState(null);
  const clearTimeoutRef = useRef(null);

  const handlePlacePiece = useCallback((trayIndex, row, col) => {
    const piece = trayPieces[trayIndex];
    if (!piece) return false;

    if (!canPlacePiece(board, piece.shape, row, col)) {
      return false;
    }

    const { newBoard: boardAfterPlace, blocksPlaced } = placePiece(board, piece.shape, row, col, piece.colorIndex);
    const { newBoard: clearedBoard, linesCleared, cellsToClear } = checkAndClearLines(boardAfterPlace);
    
    // Update combo
    let newCombo = comboCount;
    if (linesCleared > 0) {
      newCombo += 1;
    } else {
      newCombo = 0;
    }
    setComboCount(newCombo);
    setLastLinesCleared(linesCleared);

    // Calculate score
    const baseScore = calculateScore(blocksPlaced, linesCleared);
    const bonus = newCombo > 1 ? baseScore * (newCombo - 1) : 0;
    const totalAdded = baseScore + bonus;
    
    setScore(prev => prev + totalAdded);
    setLastAddedScore(totalAdded);

    // Update tray
    const newTray = [...trayPieces];
    newTray[trayIndex] = null;
    
    const allEmpty = newTray.every(p => p === null);
    let nextTray = newTray;
    if (allEmpty) {
      nextTray = [generateRandomPiece(), generateRandomPiece(), generateRandomPiece()];
    }
    setTrayPieces(nextTray);

    // Handle clearing animation
    if (linesCleared > 0 && cellsToClear && cellsToClear.length > 0) {
      // Show intermediate board (with pieces placed but not yet cleared)
      setBoard(boardAfterPlace);
      setClearingCells(cellsToClear);

      // Clear the timeout if one is already pending
      if (clearTimeoutRef.current) clearTimeout(clearTimeoutRef.current);

      clearTimeoutRef.current = setTimeout(() => {
        setBoard(clearedBoard);
        setClearingCells(null);
        
        // Check game over after clearing
        const activePieces = nextTray.filter(p => p !== null);
        if (activePieces.length > 0 && checkGameOver(clearedBoard, activePieces)) {
          setIsGameOver(true);
        }
      }, CLEAR_ANIMATION_DELAY);
    } else {
      setBoard(clearedBoard);
      
      // Check game over
      const activePieces = nextTray.filter(p => p !== null);
      if (activePieces.length > 0 && checkGameOver(clearedBoard, activePieces)) {
        setIsGameOver(true);
      }
    }

    return true;
  }, [board, trayPieces, comboCount]);

  const resetGame = useCallback(() => {
    if (clearTimeoutRef.current) clearTimeout(clearTimeoutRef.current);
    setBoard(createEmptyBoard());
    setScore(0);
    setComboCount(0);
    setLastAddedScore(0);
    setLastLinesCleared(0);
    setTrayPieces(generateInitialTray());
    setIsGameOver(false);
    setClearingCells(null);
  }, []);

  return {
    board,
    score,
    comboCount,
    lastLinesCleared,
    lastAddedScore,
    trayPieces,
    isGameOver,
    clearingCells,
    handlePlacePiece,
    resetGame,
  };
};
