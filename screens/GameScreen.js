import React, { useRef, useState, useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGameState } from '../hooks/useGameState';
import { useHighScore } from '../hooks/useHighScore';
import Board, { CELL_SIZE } from '../components/Board';
import PieceTray from '../components/PieceTray';
import HUD from '../components/HUD';
import FloatingScore from '../components/FloatingScore';
import ComboBanner from '../components/ComboBanner';
import { canPlacePiece } from '../utils/boardLogic';
import { COLORS } from '../assets/colors';

const GameScreen = ({ navigation }) => {
  const { 
    board, score, comboCount, lastLinesCleared, lastAddedScore, 
    trayPieces, queuePieces, gravityFlipUsed, isGameOver, 
    handlePlacePiece, handleGravityFlip, resetGame 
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
      navigation.navigate('GameOver', { score, isNewRecord: score > highScore });
    }
  }, [isGameOver, score, highScore, saveHighScore, navigation]);

  const measureBoard = () => {
    if (boardRef.current) {
      boardRef.current.measure((x, y, width, height, pageX, pageY) => {
        setBoardLayout({ x: pageX, y: pageY });
      });
    }
  };

  const calculateGridPos = (absoluteX, absoluteY, piece) => {
    const BOARD_PADDING = 20;
    const GRID_OFFSET = 6; // 4px border + 2px padding in Board.js grid
    const LIFT_OFFSET = 80; // Must match Piece.js
    
    // Instead of absolute top-left, let's find the grid cell closest to the finger
    // then center the piece on that cell.
    const boardRelativeX = absoluteX - boardLayout.x - BOARD_PADDING - GRID_OFFSET;
    const boardRelativeY = absoluteY - boardLayout.y - BOARD_PADDING - GRID_OFFSET;

    // Which cell corresponds to the finger position?
    const fingerCellCol = Math.floor(boardRelativeX / CELL_SIZE);
    const fingerCellRow = Math.floor(boardRelativeY / CELL_SIZE);

    // If we want the piece to be centered on the finger,
    // the startRow/Col should be offsets of the fingerCell.
    // For a 1x1, it's just fingerCell.
    // For a 3x3, it's fingerCell - 1.
    const startRow = fingerCellRow - Math.floor((piece.shape.length - 1) / 2);
    const startCol = fingerCellCol - Math.floor((piece.shape[0].length - 1) / 2);
    
    return { row: startRow, col: startCol };
  };

  const handleDragUpdate = (absoluteX, absoluteY, piece, index) => {
    const { row, col } = calculateGridPos(absoluteX, absoluteY, piece);
    
    // Validate if it can be placed to show ghost
    if (canPlacePiece(board, piece.shape, row, col)) {
      setGhost({ piece, row, col });
    } else {
      setGhost(null);
    }
  };

  const handleDragEnd = (absoluteX, absoluteY, piece, index) => {
    const { row, col } = calculateGridPos(absoluteX, absoluteY, piece);
    handlePlacePiece(index, row, col);
    setGhost(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <HUD 
        score={score} 
        highScore={highScore} 
        onBack={() => navigation.goBack()}
        onSettings={() => navigation.navigate('Settings')}
      />
      
      <View style={styles.boardWrapper} ref={boardRef} onLayout={measureBoard}>
         <Board 
           board={board} 
           ghostPiece={ghost?.piece}
           ghostPos={ghost ? { row: ghost.row, col: ghost.col } : null}
         />
         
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
