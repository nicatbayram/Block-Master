import React, { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withDelay,
  runOnJS,
  Easing
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../assets/colors';

const PARTICLE_COUNT = 6;

const StarParticle = ({ angle, delay }) => {
  const distance = useSharedValue(0);
  const opacity = useSharedValue(1);
  const scale = useSharedValue(0);

  useEffect(() => {
    scale.value = withDelay(delay, withTiming(1, { duration: 200 }));
    distance.value = withDelay(delay, withTiming(60, { 
      duration: 800, 
      easing: Easing.out(Easing.quad) 
    }));
    opacity.value = withDelay(delay + 400, withTiming(0, { duration: 400 }));
  }, [delay]);

  const animatedStyle = useAnimatedStyle(() => {
    const translateX = distance.value * Math.cos(angle);
    const translateY = distance.value * Math.sin(angle);
    return {
      opacity: opacity.value,
      transform: [
        { translateX },
        { translateY },
        { scale: scale.value },
        { rotate: `${distance.value * 2}deg` }
      ],
    };
  });

  return (
    <Animated.View style={[styles.particle, animatedStyle]}>
      <Ionicons name="star" size={14} color="#FFD700" />
    </Animated.View>
  );
};

const FloatingScore = ({ value, onComplete }) => {
  const opacity = useSharedValue(1);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(0);

  const particles = useMemo(() => {
    return Array.from({ length: PARTICLE_COUNT }).map((_, i) => ({
      angle: (i * (2 * Math.PI)) / PARTICLE_COUNT,
      delay: Math.random() * 200,
    }));
  }, []);

  useEffect(() => {
    scale.value = withTiming(1, { duration: 300, easing: Easing.back(1.5) });
    translateY.value = withTiming(-120, { duration: 1200 });
    opacity.value = withDelay(800, withTiming(0, { duration: 400 }, (finished) => {
      if (finished && onComplete) {
        runOnJS(onComplete)();
      }
    }));
  }, [onComplete]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateY: translateY.value },
      { scale: scale.value }
    ],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.scoreBox, animatedStyle]}>
        <Animated.Text style={styles.text}>+{value}</Animated.Text>
        {particles.map((p, i) => (
          <StarParticle key={i} angle={p.angle} delay={p.delay} />
        ))}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: '40%',
    left: '45%',
    zIndex: 1000,
    pointerEvents: 'none',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 42,
    fontWeight: '800',
    color: COLORS.orange,
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  particle: {
    position: 'absolute',
  }
});

export default FloatingScore;
