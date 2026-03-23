import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  withTiming,
  withSequence,
} from 'react-native-reanimated';
import { COLORS } from '../assets/colors';

const GameOverScreen = ({ navigation, route }) => {
  const { score, isNewRecord } = route.params || {};
  
  const titleScale = useSharedValue(0);
  const scoreScale = useSharedValue(0);
  const buttonsOpacity = useSharedValue(0);
  const recordScale = useSharedValue(0);

  useEffect(() => {
    titleScale.value = withSpring(1, { damping: 8, stiffness: 100 });
    scoreScale.value = withDelay(200, withSpring(1, { damping: 10 }));
    buttonsOpacity.value = withDelay(500, withTiming(1, { duration: 400 }));
    if (isNewRecord) {
      recordScale.value = withDelay(400, withSequence(
        withSpring(1.3, { damping: 6 }),
        withSpring(1, { damping: 8 }),
      ));
    }
  }, []);

  const titleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: titleScale.value }],
  }));

  const scoreStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scoreScale.value }],
  }));

  const buttonsStyle = useAnimatedStyle(() => ({
    opacity: buttonsOpacity.value,
  }));

  const recordStyle = useAnimatedStyle(() => ({
    transform: [{ scale: recordScale.value }],
  }));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Animated.View style={titleStyle}>
          <Text style={styles.title}>GAME OVER</Text>
        </Animated.View>
        
        {isNewRecord && (
          <Animated.View style={[styles.recordContainer, recordStyle]}>
            <Text style={styles.recordText}>🎉 NEW RECORD! 🎉</Text>
          </Animated.View>
        )}

        <Animated.View style={[styles.scoreContainer, scoreStyle]}>
          <Text style={styles.scoreLabel}>FINAL SCORE</Text>
          <Text style={styles.scoreValue}>{score}</Text>
        </Animated.View>

        <Animated.View style={[styles.buttonContainer, buttonsStyle]}>
          <TouchableOpacity 
             style={styles.playAgainButton} 
             onPress={() => navigation.replace('Game')}
             activeOpacity={0.8}
          >
            <Text style={styles.playAgainText}>▶  PLAY AGAIN</Text>
          </TouchableOpacity>

          <TouchableOpacity 
             style={styles.homeButton} 
             onPress={() => navigation.navigate('Home')}
             activeOpacity={0.8}
          >
            <Text style={styles.homeText}>HOME</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 44,
    fontWeight: '900',
    color: COLORS.textPrimary,
    marginBottom: 16,
    letterSpacing: 4,
    textShadowColor: 'rgba(239, 68, 68, 0.4)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 15,
  },
  recordContainer: {
    marginBottom: 20,
  },
  recordText: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.gold,
    textShadowColor: 'rgba(255, 215, 0, 0.4)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  scoreContainer: {
    alignItems: 'center',
    marginBottom: 50,
    backgroundColor: COLORS.cardBg,
    paddingHorizontal: 50,
    paddingVertical: 24,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  scoreLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '700',
    letterSpacing: 3,
    marginBottom: 8,
  },
  scoreValue: {
    fontSize: 52,
    fontWeight: '900',
    color: COLORS.textPrimary,
    textShadowColor: 'rgba(59, 130, 246, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    gap: 14,
  },
  playAgainButton: {
    backgroundColor: '#3B82F6',
    width: '75%',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  playAgainText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 2,
  },
  homeButton: {
    width: '75%',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    backgroundColor: COLORS.cardBg,
  },
  homeText: {
    color: COLORS.textSecondary,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 2,
  },
});

export default GameOverScreen;
