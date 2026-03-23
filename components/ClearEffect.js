import React, { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  runOnJS,
  Easing,
} from 'react-native-reanimated';
import { CELL_SIZE } from './Board';
import { COLORS, BLOCK_COLORS } from '../assets/colors';

const PARTICLE_COUNT = 4;

const Particle = ({ cellRow, cellCol, particleIndex, boardOffset }) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(1);
  const scale = useSharedValue(1);

  const angle = (particleIndex / PARTICLE_COUNT) * Math.PI * 2 + Math.random() * 0.5;
  const distance = 20 + Math.random() * 30;

  useEffect(() => {
    const delay = Math.random() * 100;
    translateX.value = withDelay(delay, withTiming(Math.cos(angle) * distance, { duration: 400, easing: Easing.out(Easing.quad) }));
    translateY.value = withDelay(delay, withTiming(Math.sin(angle) * distance, { duration: 400, easing: Easing.out(Easing.quad) }));
    scale.value = withDelay(delay, withTiming(0, { duration: 400 }));
    opacity.value = withDelay(delay + 200, withTiming(0, { duration: 200 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
    opacity: opacity.value,
  }));

  const x = cellCol * CELL_SIZE + CELL_SIZE / 2;
  const y = cellRow * CELL_SIZE + CELL_SIZE / 2;

  return (
    <Animated.View
      style={[
        styles.particle,
        { left: x, top: y },
        animatedStyle,
      ]}
    />
  );
};

const ClearEffect = ({ cellsToClear, onComplete }) => {
  const flashOpacity = useSharedValue(0);

  useEffect(() => {
    // Flash in -> flash out
    flashOpacity.value = withSequence(
      withTiming(1, { duration: 100 }),
      withDelay(150, withTiming(0, { duration: 200 }, (finished) => {
        if (finished && onComplete) {
          runOnJS(onComplete)();
        }
      }))
    );
  }, []);

  const flashStyle = useAnimatedStyle(() => ({
    opacity: flashOpacity.value,
  }));

  const particles = useMemo(() => {
    const result = [];
    if (!cellsToClear) return result;
    cellsToClear.forEach(({ row, col }, i) => {
      for (let p = 0; p < PARTICLE_COUNT; p++) {
        result.push(
          <Particle
            key={`particle-${row}-${col}-${p}`}
            cellRow={row}
            cellCol={col}
            particleIndex={p}
          />
        );
      }
    });
    return result;
  }, [cellsToClear]);

  if (!cellsToClear || cellsToClear.length === 0) return null;

  return (
    <View style={styles.container} pointerEvents="none">
      {/* White flash overlay on clearing cells */}
      {cellsToClear.map(({ row, col }) => (
        <Animated.View
          key={`flash-${row}-${col}`}
          style={[
            styles.flashCell,
            {
              left: col * CELL_SIZE + 3,
              top: row * CELL_SIZE + 3,
              width: CELL_SIZE - 2,
              height: CELL_SIZE - 2,
            },
            flashStyle,
          ]}
        />
      ))}
      {/* Particles */}
      {particles}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 100,
  },
  flashCell: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 4,
  },
  particle: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFD700',
    marginLeft: -3,
    marginTop: -3,
  },
});

export default ClearEffect;
