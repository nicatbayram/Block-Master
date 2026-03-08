import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Cell from './Cell';
import { BOARD_SIZE } from '../utils/boardLogic';
import { COLORS } from '../assets/colors';

const { width } = Dimensions.get('window');
const BOARD_PADDING = 20;
// Calculate cell size to fit screen perfectly, but subtracting some padding
const BOARD_TOTAL_WIDTH = width - BOARD_PADDING * 2;
export const CELL_SIZE = Math.floor(BOARD_TOTAL_WIDTH / BOARD_SIZE);

const Board = ({ board, ghostPiece, ghostPos }) => {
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
            {row.map((cellState, c) => {
               const showGhost = isGhostCell(r, c) && cellState === 0;
                // Sudoku shading: Corners and center are white, the rest is grey
                const subgridR = Math.floor(r / 3);
                const subgridC = Math.floor(c / 3);
                
                // Corners are (0,0), (0,2), (2,0), (2,2). Center is (1,1).
                const isCornerOrCenter = 
                  (subgridR === 0 && subgridC === 0) ||
                  (subgridR === 0 && subgridC === 2) ||
                  (subgridR === 2 && subgridC === 0) ||
                  (subgridR === 2 && subgridC === 2) ||
                  (subgridR === 1 && subgridC === 1);

                const backgroundColor = isCornerOrCenter ? COLORS.subgridWhite : COLORS.subgridGrey;
                
                return (
                 <View 
                   key={`cell-${r}-${c}`} 
                   style={[
                     styles.cellBackground,
                     { backgroundColor },
                     // Borders for subgrid divisions
                     (c + 1) % 3 === 0 && c !== 8 && { borderRightWidth: 1.5, borderRightColor: COLORS.gridLines },
                     (r + 1) % 3 === 0 && r !== 8 && { borderBottomWidth: 1.5, borderBottomColor: COLORS.gridLines }
                   ]}
                 >
                    <Cell 
                      size={CELL_SIZE} 
                      filled={cellState === 1 || showGhost} 
                      isGhost={showGhost} 
                      isActive={false} 
                    />
                 </View>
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
     backgroundColor: COLORS.gridLines,
     borderRadius: 8,
     padding: 1, 
     borderWidth: 1,
     borderColor: COLORS.gridLines, 
     overflow: 'hidden',
     elevation: 5, // Tiny shadow
     shadowColor: '#000',
     shadowOffset: { width: 0, height: 2 },
     shadowOpacity: 0.1,
     shadowRadius: 4,
   },
   row: {
     flexDirection: 'row',
   },
   cellBackground: {
     borderWidth: 0.5,
     borderColor: COLORS.gridLines,
   }
 });

export default Board;
