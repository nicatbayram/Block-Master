import React from 'react';
import { StyleSheet, View } from 'react-native';
import { COLORS } from '../assets/colors';

const Cell = ({ size, filled, isGhost, isActive }) => {
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {filled && (
         <View style={[
           styles.block,
           isGhost ? styles.ghost : (isActive ? styles.active : styles.placed),
         ]} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 1, 
  },
  block: {
    flex: 1,
    borderRadius: 4,
  },
  placed: {
    backgroundColor: COLORS.placedBlock,
    borderTopWidth: 3,
    borderTopColor: '#81C784', // Lighter green for top highlight
    borderLeftWidth: 3,
    borderLeftColor: '#81C784',
    borderBottomWidth: 3,
    borderBottomColor: '#388E3C', // Darker green for bottom shadow
    borderRightWidth: 3,
    borderRightColor: '#388E3C',
    elevation: 3,
  },
  active: {
    backgroundColor: COLORS.accentBlue,
    borderTopWidth: 3,
    borderTopColor: '#64B5F6', // Lighter blue
    borderLeftWidth: 3,
    borderLeftColor: '#64B5F6',
    borderBottomWidth: 3,
    borderBottomColor: '#1976D2', // Darker blue
    borderRightWidth: 3,
    borderRightColor: '#1976D2',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  ghost: {
    backgroundColor: COLORS.ghostPiece,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: 'rgba(76, 175, 80, 0.4)',
  }
});

export default React.memo(Cell);
