// Block Blast scoring:
// - 1 point per block placed
// - 10 points per line cleared
// - Multiplier for multiple lines cleared at once

export const BASE_LINE_SCORE = 10;
export const BLOCK_SCORE = 1;

export const calculateScore = (blocksPlaced, linesCleared) => {
  let score = blocksPlaced * BLOCK_SCORE;

  if (linesCleared > 0) {
    // Exponential bonus for clearing multiple lines at once
    let multiplier = 1;
    if (linesCleared === 2) multiplier = 3;
    else if (linesCleared === 3) multiplier = 6;
    else if (linesCleared >= 4) multiplier = 10;

    score += (linesCleared * BASE_LINE_SCORE * multiplier);
  }

  return score;
};

// Motivational text based on combo count
export const getComboText = (comboCount) => {
  if (comboCount >= 8) return 'UNBELIEVABLE!';
  if (comboCount >= 6) return 'INCREDIBLE!';
  if (comboCount >= 5) return 'AMAZING!';
  if (comboCount >= 4) return 'PERFECT!';
  if (comboCount >= 3) return 'GREAT!';
  if (comboCount >= 2) return 'NICE!';
  return '';
};
