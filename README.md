# Block Master

**Block Master** is a premium, addictive puzzle game for mobile devices. It blends the classic mechanics of block puzzle games with the strategic logic of Sudoku. Players place diverse block shapes onto a 9x9 grid, aiming to clear lines and 3x3 subgrids to achieve the highest score.

## 🚀 Features

- **Sudoku-Style Mechanics**: Clear blocks by completing horizontal rows, vertical columns, or dedicated 3x3 Sudoku subgrids.
- **Premium 3D Aesthetics**: Beautifully designed 3D blocks with realistic bevels and lighting.
- **Dynamic Feedback**:
    - **Star Particle Bursts**: Radiant animations when clearing lines or subgrids.
    - **Combo System**: Consecutive clears trigger "Combo Banners" with score multipliers.
- **Smooth Gameplay**:
    - **Soft Drag Experience**: Responsive drag-and-drop with an 80px visual lift above the finger.
    - **Phantom Preview**: A subtle shadow indicates exactly where the piece will land.
    - **3-Piece Tray System**: New pieces are generated only after all three current pieces are placed.
- **High Score Tracking**: Keeps track of your daily best and session records.
- **Modern UI**: Polished Home, Game, Settings, and Game Over screens with a clean, responsive layout.

## 🛠️ Technology Stack

- **Framework**: [React Native](https://reactnative.dev/)
- **Runtime**: [Expo](https://expo.dev/)
- **Animations**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- **Gestures**: [React Native Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/)
- **Navigation**: [React Navigation](https://reactnavigation.org/)
- **Icons**: [Expo Vector Icons](https://docs.expo.dev/guides/icons/)

## 📥 Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/block-master.git
   cd block-master
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npx expo start
   ```

4. **Run on a device/emulator**:
   - Use the **Expo Go** app on iOS/Android to scan the QR code.
   - Press `a` for Android emulator or `i` for iOS simulator.

## 🎮 How to Play

1. Drag blocks from the bottom tray onto the grid.
2. Fill a complete row, column, or 3x3 Sudoku square to clear it.
3. Clearing multiple structures in one move or consecutively increases your **Combo**.
4. The game ends when there is no space left on the grid for any of the available pieces.
