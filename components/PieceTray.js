import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Piece, { PIECE_SCALE } from './Piece';
import { CELL_SIZE } from './Board';
import { COLORS } from '../assets/colors';

const MiniPiece = ({ piece }) => {
  if (!piece || !piece.shape) return <View style={styles.miniPiecePlaceholder} />;
  
  const MINI_CELL_SIZE = CELL_SIZE * 0.4;

  return (
    <View style={styles.miniPieceContainer}>
      {piece.shape.map((row, r) => (
        <View key={`${piece.id}-mini-row-${r}`} style={styles.row}>
          {row.map((cellFilled, c) => (
             <View key={`${piece.id}-mini-cell-${r}-${c}`} style={{ width: MINI_CELL_SIZE, height: MINI_CELL_SIZE }}>
               {cellFilled === 1 && (
                  <View style={[styles.miniCell, { backgroundColor: COLORS.placedBlock }]} />
               )}
             </View>
          ))}
        </View>
      ))}
    </View>
  );
};

const PieceTray = ({ trayPieces, onDragUpdate, onDragEnd }) => {
  return (
    <View style={styles.container}>
      <View style={styles.trayContainer}>
        {trayPieces.map((piece, i) => (
          <View key={`tray-slot-${i}`} style={styles.slot}>
            <Piece 
               piece={piece} 
               index={i} 
               onDragUpdate={onDragUpdate} 
               onDragEnd={onDragEnd} 
            />
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: 10,
    alignItems: 'center',
  },
  trayContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 10,
    height: CELL_SIZE * 3 * PIECE_SCALE + 16, // Max potential piece height
    zIndex: 10,
  },
  slot: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  queueContainer: {
    width: '90%',
    alignItems: 'flex-start',
    marginBottom: 10,
    backgroundColor: COLORS.emptyCell,
    borderRadius: 8,
    padding: 8,
  },
  queueLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  queuePieces: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '40%', // Take up little space
  },
  miniPieceContainer: {
    // scale to be smaller
  },
  miniPiecePlaceholder: {
    width: CELL_SIZE * 0.4 * 3,
  },
  row: {
    flexDirection: 'row',
  },
  miniCell: {
    flex: 1,
    margin: 0.5,
    borderRadius: 2,
  }
});

export default PieceTray;
