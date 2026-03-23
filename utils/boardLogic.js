export const BOARD_SIZE = 8;

export const createEmptyBoard = () => {
  return Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(0));
};

export const canPlacePiece = (board, pieceShape, startRow, startCol) => {
  for (let r = 0; r < pieceShape.length; r++) {
    for (let c = 0; c < pieceShape[r].length; c++) {
      if (pieceShape[r][c] === 1) {
        const boardR = startRow + r;
        const boardC = startCol + c;
        if (boardR < 0 || boardR >= BOARD_SIZE || boardC < 0 || boardC >= BOARD_SIZE) {
          return false;
        }
        if (board[boardR][boardC] !== 0) {
          return false;
        }
      }
    }
  }
  return true;
};

export const placePiece = (board, pieceShape, startRow, startCol, colorIndex) => {
  const newBoard = board.map(row => [...row]);
  let blocksPlaced = 0;
  const placedCells = [];

  for (let r = 0; r < pieceShape.length; r++) {
    for (let c = 0; c < pieceShape[r].length; c++) {
      if (pieceShape[r][c] === 1) {
        const br = startRow + r;
        const bc = startCol + c;
        newBoard[br][bc] = colorIndex; // Store color index (1-7)
        blocksPlaced++;
        placedCells.push({ row: br, col: bc });
      }
    }
  }

  return { newBoard, blocksPlaced, placedCells };
};

export const checkAndClearLines = (board) => {
  const rowsToClear = new Set();
  const colsToClear = new Set();

  // Check rows
  for (let r = 0; r < BOARD_SIZE; r++) {
    let rowFull = true;
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (board[r][c] === 0) { rowFull = false; break; }
    }
    if (rowFull) rowsToClear.add(r);
  }

  // Check columns
  for (let c = 0; c < BOARD_SIZE; c++) {
    let colFull = true;
    for (let r = 0; r < BOARD_SIZE; r++) {
      if (board[r][c] === 0) { colFull = false; break; }
    }
    if (colFull) colsToClear.add(c);
  }

  const linesCleared = rowsToClear.size + colsToClear.size;
  
  // Collect cells to clear (for animation)
  const cellsToClear = [];
  rowsToClear.forEach(r => {
    for (let c = 0; c < BOARD_SIZE; c++) cellsToClear.push({ row: r, col: c });
  });
  colsToClear.forEach(c => {
    for (let r = 0; r < BOARD_SIZE; r++) {
      if (!rowsToClear.has(r)) { // Avoid duplicates
        cellsToClear.push({ row: r, col: c });
      }
    }
  });

  // Actually clear
  const newBoard = board.map(row => [...row]);
  rowsToClear.forEach(r => {
    for (let c = 0; c < BOARD_SIZE; c++) newBoard[r][c] = 0;
  });
  colsToClear.forEach(c => {
    for (let r = 0; r < BOARD_SIZE; r++) newBoard[r][c] = 0;
  });

  return {
    newBoard,
    linesCleared,
    cellsToClear,
    clearedRows: Array.from(rowsToClear),
    clearedCols: Array.from(colsToClear),
  };
};

export const checkGameOver = (board, availablePieces) => {
  if (!availablePieces || availablePieces.length === 0) return true;

  for (const piece of availablePieces) {
    if (!piece || !piece.shape) continue;
    
    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        if (canPlacePiece(board, piece.shape, r, c)) {
          return false;
        }
      }
    }
  }

  return true;
};
