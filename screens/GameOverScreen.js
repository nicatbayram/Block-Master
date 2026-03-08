import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../assets/colors';

const GameOverScreen = ({ navigation, route }) => {
  const { score, isNewRecord } = route.params || {};

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>GAME OVER</Text>
        
        {isNewRecord && (
          <Text style={styles.recordText}>NEW RECORD!</Text>
        )}

        <View style={styles.scoreContainer}>
          <Text style={styles.scoreLabel}>FINAL SCORE</Text>
          <Text style={styles.scoreValue}>{score}</Text>
        </View>

        <TouchableOpacity 
           style={styles.button} 
           onPress={() => navigation.replace('Game')}
        >
          <Text style={styles.buttonText}>PLAY AGAIN</Text>
        </TouchableOpacity>

        <TouchableOpacity 
           style={[styles.button, styles.secondaryButton]} 
           onPress={() => navigation.navigate('Home')}
        >
          <Text style={[styles.buttonText, styles.secondaryButtonText]}>HOME</Text>
        </TouchableOpacity>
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
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 48,
    fontWeight: '900',
    color: '#fefcfb', 
    marginBottom: 20,
  },
  recordText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1282a2', // Cerulean
    marginBottom: 20,
    textTransform: 'uppercase',
  },
  scoreContainer: {
    alignItems: 'center',
    marginBottom: 50,
  },
  scoreLabel: {
    fontSize: 14,
    color: '#1282a2',
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: '900',
    color: '#fefcfb',
  },
  button: {
    backgroundColor: '#1282a2',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 8,
    width: '80%',
    alignItems: 'center',
    marginBottom: 15,
    elevation: 4,
    shadowColor: '#fff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonText: {
    color: '#fefcfb',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#034078',
  },
  secondaryButtonText: {
    color: '#1282a2',
  }
});

export default GameOverScreen;
