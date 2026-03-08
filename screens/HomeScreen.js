import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHighScore } from '../hooks/useHighScore';
import { COLORS } from '../assets/colors';

const HomeScreen = ({ navigation }) => {
  const { highScore } = useHighScore();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Block{'\n'}Master</Text>
        </View>
        
        <View style={styles.scoreBoard}>
           <Text style={styles.todayLabel}>Today 🏆</Text>
           <Text style={styles.highScoreValue}>{highScore}</Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
             style={styles.newGameButton} 
             onPress={() => navigation.navigate('Game')}
          >
            <Text style={styles.newGameText}>NEW GAME</Text>
          </TouchableOpacity>

          <TouchableOpacity 
             style={styles.continueButton} 
             onPress={() => navigation.navigate('Game')}
          >
            <Text style={styles.continueText}>CONTINUE</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    paddingTop: 80,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  titleContainer: {
    marginBottom: 60,
  },
  title: {
    fontSize: 56,
    fontWeight: '900',
    color: COLORS.placedBlock,
    textAlign: 'center',
    lineHeight: 60,
    letterSpacing: -1,
  },
  scoreBoard: {
    alignItems: 'center',
    marginBottom: 80,
  },
  todayLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
    marginBottom: 5,
  },
  highScoreValue: {
    fontSize: 48,
    fontWeight: '900',
    color: COLORS.textPrimary,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    gap: 15,
  },
  newGameButton: {
    backgroundColor: '#1282a2', // Cerulean
    width: '80%',
    paddingVertical: 18,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#fff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  newGameText: {
    color: '#fefcfb',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 1,
  },
  continueButton: {
    width: '80%',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#034078', // Yale Blue
  },
  continueText: {
    color: '#1282a2', // Cerulean
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 1,
  }
});

export default HomeScreen;
