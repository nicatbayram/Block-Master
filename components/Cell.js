import React from 'react';
import { StyleSheet, View } from 'react-native';
import { COLORS, BLOCK_COLORS } from '../assets/colors';

const Cell = ({ size, filled, colorIndex, isGhost, isClearing }) => {
  if (!filled && !isGhost) {
    // Empty cell - recessed dark look
    return (
      <View style={[styles.container, { width: size, height: size }]}>
        <View style={styles.emptyCell} />
      </View>
    );
  }

  if (isGhost) {
    return (
      <View style={[styles.container, { width: size, height: size }]}>
        <View style={styles.ghostCell} />
      </View>
    );
  }

  // Filled cell - 3D beveled colored block
  const colorSet = BLOCK_COLORS[(colorIndex - 1) % BLOCK_COLORS.length] || BLOCK_COLORS[0];

  if (isClearing) {
    return (
      <View style={[styles.container, { width: size, height: size }]}>
        <View style={[styles.block, styles.clearingBlock]} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <View style={[
        styles.block,
        {
          backgroundColor: colorSet.base,
          borderTopColor: colorSet.highlight,
          borderLeftColor: colorSet.highlight,
          borderBottomColor: colorSet.shadow,
          borderRightColor: colorSet.shadow,
        }
      ]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 1.5,
  },
  emptyCell: {
    flex: 1,
    backgroundColor: COLORS.emptyCellBg,
    borderRadius: 4,
    borderWidth: 0.5,
    borderColor: COLORS.emptyCellBorder,
  },
  ghostCell: {
    flex: 1,
    backgroundColor: COLORS.ghostPiece,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: COLORS.ghostBorder,
  },
  block: {
    flex: 1,
    borderRadius: 5,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  clearingBlock: {
    backgroundColor: '#FFFFFF',
    borderTopColor: '#FFFFFF',
    borderLeftColor: '#FFFFFF',
    borderBottomColor: '#DDDDDD',
    borderRightColor: '#DDDDDD',
  },
});

export default React.memo(Cell, (prev, next) => {
  return prev.filled === next.filled && 
         prev.colorIndex === next.colorIndex && 
         prev.isGhost === next.isGhost &&
         prev.isClearing === next.isClearing &&
         prev.size === next.size;
});
