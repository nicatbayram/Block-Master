import { BLOCK_COLORS } from '../assets/colors';

export const SHAPES = {
  // 1-cell
  DOT: { blocks: [[1]] },
  
  // 2-cell
  LINE_2_H: { blocks: [[1, 1]] },
  LINE_2_V: { blocks: [[1], [1]] },
  
  // 3-cell lines
  LINE_3_H: { blocks: [[1, 1, 1]] },
  LINE_3_V: { blocks: [[1], [1], [1]] },
  
  // 4-cell
  SQUARE: { blocks: [[1, 1], [1, 1]] },
  LINE_4_H: { blocks: [[1, 1, 1, 1]] },
  LINE_4_V: { blocks: [[1], [1], [1], [1]] },
  
  // 5-cell lines  
  LINE_5_H: { blocks: [[1, 1, 1, 1, 1]] },
  LINE_5_V: { blocks: [[1], [1], [1], [1], [1]] },
  
  // L-shapes (2x2 corner)
  L_SHAPE_1: { blocks: [[1, 0], [1, 1]] },
  L_SHAPE_2: { blocks: [[0, 1], [1, 1]] },
  L_SHAPE_3: { blocks: [[1, 1], [1, 0]] },
  L_SHAPE_4: { blocks: [[1, 1], [0, 1]] },
  
  // Big L-shapes (3x3 corner)
  BIG_L_1: { blocks: [[1, 0, 0], [1, 0, 0], [1, 1, 1]] },
  BIG_L_2: { blocks: [[0, 0, 1], [0, 0, 1], [1, 1, 1]] },
  BIG_L_3: { blocks: [[1, 1, 1], [1, 0, 0], [1, 0, 0]] },
  BIG_L_4: { blocks: [[1, 1, 1], [0, 0, 1], [0, 0, 1]] },
  
  // T-shapes
  T_SHAPE_U: { blocks: [[1, 1, 1], [0, 1, 0]] },
  T_SHAPE_D: { blocks: [[0, 1, 0], [1, 1, 1]] },
  T_SHAPE_L: { blocks: [[1, 0], [1, 1], [1, 0]] },
  T_SHAPE_R: { blocks: [[0, 1], [1, 1], [0, 1]] },
  
  // 3x3 square
  BIG_SQUARE: { blocks: [[1, 1, 1], [1, 1, 1], [1, 1, 1]] },
  
  // Z-shapes
  Z_SHAPE_1: { blocks: [[1, 1, 0], [0, 1, 1]] },
  Z_SHAPE_2: { blocks: [[0, 1, 1], [1, 1, 0]] },
};

const SHAPE_KEYS = Object.keys(SHAPES);

export const generateRandomPiece = () => {
  const randomIndex = Math.floor(Math.random() * SHAPE_KEYS.length);
  const key = SHAPE_KEYS[randomIndex];
  const colorIndex = Math.floor(Math.random() * BLOCK_COLORS.length) + 1; // 1-7
  
  return {
    id: Math.random().toString(36).substring(2, 9),
    shape: SHAPES[key].blocks,
    colorIndex,
  };
};

export const generateInitialTray = () => {
  return [generateRandomPiece(), generateRandomPiece(), generateRandomPiece()];
};

export const generateInitialQueue = () => {
  return [generateRandomPiece(), generateRandomPiece(), generateRandomPiece()];
};
