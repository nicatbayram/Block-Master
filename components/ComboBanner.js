import React, { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withDelay,
  withTiming,
  withSequence,
  runOnJS,
} from 'react-native-reanimated';
import { getComboText } from '../utils/scoreCalculator';

const COMBO_COLORS = ['#4CAF50', '#2196F3', '#FF9800', '#E91E63', '#9C27B0', '#FFD700', '#00BCD4'];

const ComboBanner = ({ count, onComplete }) => {
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);
  const rotate = useSharedValue(0);

  const comboText = getComboText(count);
  const color = COMBO_COLORS[Math.min(count - 2, COMBO_COLORS.length - 1)] || '#FFD700';

  useEffect(() => {
    // Pop in with overshoot
    scale.value = withSpring(1.3, { damping: 6, stiffness: 150 });
    opacity.value = withTiming(1, { duration: 150 });
    
    // Settle + slight vibration
    scale.value = withDelay(200, withSequence(
      withSpring(0.95, { damping: 10 }),
      withSpring(1.05, { damping: 10 }),
      withSpring(1, { damping: 12 }),
    ));

    // Subtle rotation shake
    rotate.value = withDelay(100, withSequence(
      withTiming(-3, { duration: 50 }),
      withTiming(3, { duration: 50 }),
      withTiming(-2, { duration: 50 }),
      withTiming(2, { duration: 50 }),
      withTiming(0, { duration: 50 }),
    ));

    // Fade out
    opacity.value = withDelay(1200, withTiming(0, { duration: 300 }, (finished) => {
      if (finished && onComplete) {
        runOnJS(onComplete)();
      }
    }));
  }, [onComplete]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { scale: scale.value },
      { rotate: `${rotate.value}deg` },
    ],
  }));

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      {comboText ? (
        <Text style={[styles.motivationalText, { color }]}>{comboText}</Text>
      ) : null}
      <Text style={[styles.comboText, { color }]}>{count}x Combo!</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: '22%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1100,
    pointerEvents: 'none',
  },
  motivationalText: {
    fontSize: 32,
    fontWeight: '900',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 4,
    marginBottom: 4,
  },
  comboText: {
    fontSize: 22,
    fontWeight: '800',
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
});

export default ComboBanner;
