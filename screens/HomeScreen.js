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
import { useHighScore } from '../hooks/useHighScore';
import { COLORS } from '../assets/colors';

const HomeScreen = ({ navigation }) => {
  const { highScore } = useHighScore();
  const titleScale = useSharedValue(0);
  const buttonOpacity = useSharedValue(0);
  const buttonTranslateY = useSharedValue(30);

  useEffect(() => {
    titleScale.value = withSpring(1, { damping: 8, stiffness: 100 });
    buttonOpacity.value = withDelay(300, withTiming(1, { duration: 400 }));
    buttonTranslateY.value = withDelay(300, withSpring(0, { damping: 12 }));
  }, []);

  const titleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: titleScale.value }],
  }));

  const buttonStyle = useAnimatedStyle(() => ({
    opacity: buttonOpacity.value,
    transform: [{ translateY: buttonTranslateY.value }],
  }));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Animated.View style={[styles.titleContainer, titleStyle]}>
          <Text style={styles.titleBlock}>BLOCK</Text>
          <Text style={styles.titleBlast}>BLAST</Text>
        </Animated.View>
        
        <View style={styles.scoreBoard}>
           <Text style={styles.crownIcon}>👑</Text>
           <Text style={styles.highScoreLabel}>BEST SCORE</Text>
           <Text style={styles.highScoreValue}>{highScore}</Text>
        </View>

        <Animated.View style={[styles.buttonContainer, buttonStyle]}>
          <TouchableOpacity 
             style={styles.playButton} 
             onPress={() => navigation.navigate('Game')}
             activeOpacity={0.8}
          >
            <Text style={styles.playButtonText}>▶  PLAY</Text>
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
    paddingTop: 100,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  titleContainer: {
    marginBottom: 50,
    alignItems: 'center',
  },
  titleBlock: {
    fontSize: 58,
    fontWeight: '900',
    color: COLORS.textPrimary,
    letterSpacing: 8,
    textShadowColor: 'rgba(59, 130, 246, 0.5)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 15,
  },
  titleBlast: {
    fontSize: 58,
    fontWeight: '900',
    color: '#3B82F6',
    letterSpacing: 8,
    textShadowColor: 'rgba(59, 130, 246, 0.6)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 20,
    marginTop: -8,
  },
  scoreBoard: {
    alignItems: 'center',
    marginBottom: 60,
    backgroundColor: COLORS.cardBg,
    paddingHorizontal: 40,
    paddingVertical: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  crownIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  highScoreLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 2,
    marginBottom: 4,
  },
  highScoreValue: {
    fontSize: 42,
    fontWeight: '900',
    color: COLORS.gold,
    textShadowColor: 'rgba(255, 215, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  playButton: {
    backgroundColor: '#3B82F6',
    width: '75%',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  playButtonText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 3,
  },
});

export default HomeScreen;
