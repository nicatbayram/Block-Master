import React from 'react';
import { View, StyleSheet } from 'react-native';
import Piece, { PIECE_SCALE } from './Piece';
import { CELL_SIZE } from './Board';
import { COLORS } from '../assets/colors';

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
    paddingVertical: 12,
    alignItems: 'center',
  },
  trayContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 8,
    minHeight: CELL_SIZE * 3 * PIECE_SCALE + 12,
    backgroundColor: COLORS.cardBg,
    borderTopWidth: 1,
    borderTopColor: COLORS.cardBorder,
    paddingTop: 12,
    zIndex: 10,
  },
  slot: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
});

export default PieceTray;
