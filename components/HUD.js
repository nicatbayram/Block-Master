import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../assets/colors';

const HUD = ({ score, highScore, onBack, onSettings }) => {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={onBack} style={styles.iconButton}>
          <Ionicons name="arrow-back" size={28} color={COLORS.textPrimary} />
        </TouchableOpacity>

        <View style={styles.centerContainer}>
          <Text style={styles.scoreText}>{score}</Text>
        </View>

        <View style={styles.rightContainer}>
          <View style={styles.highScoreBox}>
             <Text style={styles.todayLabel}>Today</Text>
             <Ionicons name="trophy" size={16} color="#FFD700" style={styles.trophyIcon} />
             <Text style={styles.highScoreValue}>{highScore}</Text>
          </View>
          <TouchableOpacity onPress={onSettings} style={[styles.iconButton, { marginLeft: 15 }]}>
            <Ionicons name="settings-sharp" size={24} color="#BDBDBD" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingTop: 10,
    paddingHorizontal: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 80,
  },
  iconButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  centerContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: -1,
  },
  scoreText: {
    fontSize: 56,
    fontWeight: '800',
    color: COLORS.textPrimary,
    fontFamily: 'System', // Bold sans-serif
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  highScoreBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  todayLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginRight: 6,
  },
  trophyIcon: {
    marginRight: 4,
  },
  highScoreValue: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
  }
});

export default HUD;
