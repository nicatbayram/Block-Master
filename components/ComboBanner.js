import React, { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withDelay,
  withTiming,
  runOnJS,
  Easing
} from 'react-native-reanimated';
import { COLORS } from '../assets/colors';

const ComboBanner = ({ count, onComplete }) => {
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    // Pop in
    scale.value = withSpring(1.2, { damping: 10, stiffness: 100 });
    opacity.value = withTiming(1, { duration: 200 });
    
    // Stabilize
    scale.value = withDelay(200, withSpring(1, { damping: 12 }));

    // Fade out after a delay
    opacity.value = withDelay(1000, withTiming(0, { duration: 300 }, (finished) => {
      if (finished && onComplete) {
        runOnJS(onComplete)();
      }
    }));
  }, [onComplete]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Text style={styles.text}>{count} Combo!</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: '30%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1100,
    pointerEvents: 'none',
  },
  text: {
    fontSize: 40,
    fontWeight: '800',
    color: COLORS.gold,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 3,
  },
});

export default ComboBanner;
