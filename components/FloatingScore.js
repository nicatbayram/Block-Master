import React, { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withDelay,
  withSpring,
  runOnJS,
  Easing
} from 'react-native-reanimated';

const PARTICLE_COUNT = 8;

const StarParticle = ({ angle, delay }) => {
  const distance = useSharedValue(0);
  const opacity = useSharedValue(1);
  const scale = useSharedValue(0);

  useEffect(() => {
    scale.value = withDelay(delay, withTiming(1.2, { duration: 150 }));
    distance.value = withDelay(delay, withTiming(50 + Math.random() * 30, { 
      duration: 600, 
      easing: Easing.out(Easing.quad) 
    }));
    opacity.value = withDelay(delay + 300, withTiming(0, { duration: 300 }));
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
      ],
    };
  });

  return (
    <Animated.View style={[styles.particle, animatedStyle]}>
      <View style={styles.particleDot} />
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
      delay: Math.random() * 150,
    }));
  }, []);

  useEffect(() => {
    scale.value = withSpring(1.2, { damping: 8, stiffness: 200 });
    scale.value = withDelay(200, withSpring(1, { damping: 12 }));
    translateY.value = withTiming(-100, { duration: 1000, easing: Easing.out(Easing.quad) });
    opacity.value = withDelay(700, withTiming(0, { duration: 300 }, (finished) => {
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
    top: '35%',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 1000,
    pointerEvents: 'none',
  },
  scoreBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 48,
    fontWeight: '900',
    color: '#FFD700',
    textShadowColor: 'rgba(255, 215, 0, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  particle: {
    position: 'absolute',
  },
  particleDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFD700',
  },
});

export default FloatingScore;
