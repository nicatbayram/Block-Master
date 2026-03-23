// Block Blast dark theme color palette
// Each block color has highlight (top/left), base, and shadow (bottom/right) for 3D bevel

export const BLOCK_COLORS = [
  { highlight: '#FF6B6B', base: '#E53935', shadow: '#B71C1C' },   // Red
  { highlight: '#69F0AE', base: '#43A047', shadow: '#1B5E20' },   // Green
  { highlight: '#4DD0E1', base: '#00ACC1', shadow: '#006064' },   // Cyan
  { highlight: '#CE93D8', base: '#8E24AA', shadow: '#4A148C' },   // Purple
  { highlight: '#FFF176', base: '#FDD835', shadow: '#F9A825' },   // Yellow
  { highlight: '#FFB74D', base: '#FB8C00', shadow: '#E65100' },   // Orange
  { highlight: '#64B5F6', base: '#1E88E5', shadow: '#0D47A1' },   // Blue
];

export const COLORS = {
  // Main background
  background: '#0A0E27',        // Very dark navy
  
  // Board
  boardBg: '#0D1137',           // Dark navy for board border
  emptyCellBg: '#141A3D',       // Dark blue-gray for empty cells
  emptyCellBorder: '#1A2150',   // Slightly lighter border for empty cells
  gridLines: '#1A2150',         // Subtle grid divider

  // Ghost piece
  ghostPiece: 'rgba(255, 255, 255, 0.15)',
  ghostBorder: 'rgba(255, 255, 255, 0.3)',

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#7B84B3',
  
  // Accents
  gold: '#FFD700',
  orange: '#FF9800',
  white: '#FFFFFF',

  // UI elements  
  cardBg: '#151A3A',
  cardBorder: '#252B52',
  buttonPrimary: '#3B82F6',
  buttonPrimaryHover: '#2563EB',
  destructive: '#EF4444',

  // Clear flash
  clearFlash: '#FFFFFF',
};
