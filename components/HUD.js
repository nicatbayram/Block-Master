import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../assets/colors';

const HUD = ({ score, highScore, onSettings }) => {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        {/* High Score - left */}
        <View style={styles.highScoreBox}>
          <Text style={styles.crownIcon}>👑</Text>
          <Text style={styles.highScoreValue}>{highScore}</Text>
        </View>

        {/* Score - center */}
        <View style={styles.centerContainer}>
          <Text style={styles.scoreText}>{score}</Text>
        </View>

        {/* Settings - right */}
        <TouchableOpacity onPress={onSettings} style={styles.iconButton}>
          <Ionicons name="settings-sharp" size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingTop: 8,
    paddingHorizontal: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 70,
  },
  highScoreBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  crownIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  highScoreValue: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.gold,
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
    fontSize: 52,
    fontWeight: '900',
    color: COLORS.textPrimary,
    textShadowColor: 'rgba(59, 130, 246, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  iconButton: {
    padding: 10,
    borderRadius: 14,
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
});

export default HUD;
