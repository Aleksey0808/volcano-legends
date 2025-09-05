import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
  ImageBackground,
  Image,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import { useSound } from '../context/SoundProvider';
import { Linking } from 'react-native';

const SettingsScreen = ({ navigation }) => {
  const { isMusicOn, setIsMusicOn } = useSound();

  const toggleMusic = () => {
    setIsMusicOn(prev => !prev);
  };

  const handlePolicy = () => {
    Linking.openURL('https://portenex.digital/volcanowrath-policy');
  };

  return (
    <ImageBackground
      source={require('../../assets/home/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <Header screen={'settings'} show={false} navigation={navigation} />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.boardWrapper}>
          <View style={styles.musicWrapper}>
            <View style={styles.musicRow}>
              <TouchableOpacity onPress={handlePolicy}>
                <Image source={require('../../assets/settings/music.png')} style={styles.musicImage} />
              </TouchableOpacity>
              <Switch
                trackColor={{ false: '#767577', true: '#81b0ff' }}
                thumbColor={isMusicOn ? '#f5dd4b' : '#f4f3f4'}
                ios_backgroundColor="#3e3e3e"
                onValueChange={toggleMusic}
                value={isMusicOn}
                style={styles.switch}
              />
            </View>
          </View>
          
          <Image source={require('../../assets/settings/board.png')} style={styles.board} />
          <TouchableOpacity style={styles.button} onPress={handlePolicy}>
            <Text style={styles.buttonText}>Privacy Policy</Text>
          </TouchableOpacity>
          {/* <TouchableOpacity style={styles.button} onPress={handlePolicy}>
            <Text style={styles.buttonText}>Terms of Use</Text>
          </TouchableOpacity> */}
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boardWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  musicWrapper: {
    zIndex: 999,
    marginBottom: 20,
  },
  musicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '50%'
  },
  musicImage: {

    marginRight: 10, 
  },
  switch: {
    transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }], 
  },
  board: {
    position: 'absolute',
  },
  button: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    marginVertical: 10, 
  },
  buttonText: {
    fontSize: 26,
    fontWeight: '600',
    color: '#FFAA00',
    marginLeft: 12,
    textTransform: 'uppercase',
  },
});

export default SettingsScreen;