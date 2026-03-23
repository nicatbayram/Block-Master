import React, { useMemo } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Cell from './Cell';
import { BOARD_SIZE } from '../utils/boardLogic';
import { COLORS } from '../assets/colors';

const { width } = Dimensions.get('window');
const BOARD_PADDING = 16;
const BOARD_TOTAL_WIDTH = width - BOARD_PADDING * 2;
export const CELL_SIZE = Math.floor(BOARD_TOTAL_WIDTH / BOARD_SIZE);

const Board = ({ board, ghostPiece, ghostPos, clearingCells }) => {
  const clearingSet = useMemo(() => {
    const set = new Set();
    if (clearingCells) {
      clearingCells.forEach(({ row, col }) => set.add(`${row}-${col}`));
    }
    return set;
  }, [clearingCells]);

  const isGhostCell = (r, c) => {
    if (!ghostPiece || !ghostPos) return false;
    const { row: startRow, col: startCol } = ghostPos;
    const pieceRow = r - startRow;
    const pieceCol = c - startCol;
    
    if (pieceRow >= 0 && pieceRow < ghostPiece.shape.length &&
        pieceCol >= 0 && pieceCol < ghostPiece.shape[0].length) {
      return ghostPiece.shape[pieceRow][pieceCol] === 1;
    }
    return false;
  };

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {board.map((row, r) => (
          <View key={`row-${r}`} style={styles.row}>
            {row.map((cellValue, c) => {
              const showGhost = isGhostCell(r, c) && cellValue === 0;
              const isFilled = cellValue !== 0;
              const isClearing = clearingSet.has(`${r}-${c}`);
              
              return (
                <Cell
                  key={`cell-${r}-${c}`}
                  size={CELL_SIZE}
                  filled={isFilled || showGhost}
                  colorIndex={isFilled ? cellValue : (showGhost ? (ghostPiece?.colorIndex || 1) : 0)}
                  isGhost={showGhost}
                  isClearing={isClearing && isFilled}
                />
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: BOARD_PADDING,
    alignItems: 'center',
    justifyContent: 'center',
  },
  grid: {
    backgroundColor: COLORS.boardBg,
    borderRadius: 12,
    padding: 3,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  row: {
    flexDirection: 'row',
  },
});

export default React.memo(Board);
