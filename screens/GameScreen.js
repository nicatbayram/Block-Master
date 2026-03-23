import React, { useRef, useState, useEffect, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGameState } from '../hooks/useGameState';
import { useHighScore } from '../hooks/useHighScore';
import Board, { CELL_SIZE } from '../components/Board';
import PieceTray from '../components/PieceTray';
import HUD from '../components/HUD';
import FloatingScore from '../components/FloatingScore';
import ComboBanner from '../components/ComboBanner';
import ClearEffect from '../components/ClearEffect';
import { canPlacePiece } from '../utils/boardLogic';
import { COLORS } from '../assets/colors';

const GameScreen = ({ navigation }) => {
  const { 
    board, score, comboCount, lastLinesCleared, lastAddedScore, 
    trayPieces, isGameOver, clearingCells,
    handlePlacePiece, resetGame 
  } = useGameState();
  
  const { highScore, saveHighScore } = useHighScore();
  const boardRef = useRef(null);
  const [boardLayout, setBoardLayout] = useState({ x: 0, y: 0 });

  const [ghost, setGhost] = useState(null);
  const [showScore, setShowScore] = useState(null);
  const [showCombo, setShowCombo] = useState(null);

  useEffect(() => {
    if (lastAddedScore > 0) {
      setShowScore({ value: lastAddedScore, id: `score-${Date.now()}` });
    }
    if (comboCount > 1) {
      setShowCombo({ count: comboCount, id: `combo-${Date.now()}` });
    }
  }, [lastAddedScore, comboCount]);

  useEffect(() => {
    if (isGameOver) {
      saveHighScore(score);
      // Small delay so player can see the final state
      setTimeout(() => {
        navigation.navigate('GameOver', { score, isNewRecord: score > highScore });
      }, 500);
    }
  }, [isGameOver, score, highScore, saveHighScore, navigation]);

  const measureBoard = useCallback(() => {
    if (boardRef.current) {
      boardRef.current.measure((x, y, width, height, pageX, pageY) => {
        setBoardLayout({ x: pageX, y: pageY });
      });
    }
  }, []);

  const calculateGridPos = useCallback((absoluteX, absoluteY, piece) => {
    const BOARD_PADDING = 16;
    const GRID_OFFSET = 5;
    
    const boardRelativeX = absoluteX - boardLayout.x - BOARD_PADDING - GRID_OFFSET;
    const boardRelativeY = absoluteY - boardLayout.y - BOARD_PADDING - GRID_OFFSET;

    const fingerCellCol = Math.floor(boardRelativeX / CELL_SIZE);
    const fingerCellRow = Math.floor(boardRelativeY / CELL_SIZE);

    const startRow = fingerCellRow - Math.floor((piece.shape.length - 1) / 2);
    const startCol = fingerCellCol - Math.floor((piece.shape[0].length - 1) / 2);
    
    return { row: startRow, col: startCol };
  }, [boardLayout]);

  const handleDragUpdate = useCallback((absoluteX, absoluteY, piece, index) => {
    const { row, col } = calculateGridPos(absoluteX, absoluteY, piece);
    
    if (canPlacePiece(board, piece.shape, row, col)) {
      setGhost({ piece, row, col });
    } else {
      setGhost(null);
    }
  }, [board, calculateGridPos]);

  const handleDragEnd = useCallback((absoluteX, absoluteY, piece, index) => {
    const { row, col } = calculateGridPos(absoluteX, absoluteY, piece);
    handlePlacePiece(index, row, col);
    setGhost(null);
  }, [calculateGridPos, handlePlacePiece]);

  return (
    <SafeAreaView style={styles.container}>
      <HUD 
        score={score} 
        highScore={highScore} 
        onSettings={() => navigation.navigate('Settings')}
      />
      
      <View style={styles.boardWrapper} ref={boardRef} onLayout={measureBoard}>
         <Board 
           board={board} 
           ghostPiece={ghost?.piece}
           ghostPos={ghost ? { row: ghost.row, col: ghost.col } : null}
           clearingCells={clearingCells}
         />
         
         {clearingCells && (
           <ClearEffect 
             cellsToClear={clearingCells}
             onComplete={() => {}}
           />
         )}
         
         {showScore && (
           <FloatingScore 
             key={showScore.id}
             value={showScore.value} 
             onComplete={() => setShowScore(null)} 
           />
         )}

         {showCombo && (
           <ComboBanner 
             key={showCombo.id}
             count={showCombo.count} 
             onComplete={() => setShowCombo(null)} 
           />
         )}
      </View>

      <View style={styles.trayWrapper}>
         <PieceTray 
           trayPieces={trayPieces} 
           onDragUpdate={handleDragUpdate}
           onDragEnd={handleDragEnd}
         />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  boardWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  trayWrapper: {
    paddingBottom: 10,
    zIndex: 10,
  },
});

export default GameScreen;
