import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../assets/colors';

const SettingsScreen = () => {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      
      <View style={styles.settingRow}>
         <Text style={styles.settingText}>Sound Effects</Text>
         <Switch 
            value={soundEnabled} 
            onValueChange={setSoundEnabled} 
            trackColor={{ false: '#767577', true: COLORS.activePiece }}
         />
      </View>

      <View style={styles.settingRow}>
         <Text style={styles.settingText}>Background Music</Text>
         <Switch 
            value={musicEnabled} 
            onValueChange={setMusicEnabled} 
            trackColor={{ false: '#767577', true: COLORS.activePiece }}
         />
      </View>

      <View style={styles.settingRow}>
         <Text style={styles.settingText}>Vibration</Text>
         <Switch 
            value={vibrationEnabled} 
            onValueChange={setVibrationEnabled} 
            trackColor={{ false: '#767577', true: COLORS.activePiece }}
         />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 30,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.emptyCell,
  },
  settingText: {
    fontSize: 18,
    color: COLORS.textPrimary,
  }
});

export default SettingsScreen;
