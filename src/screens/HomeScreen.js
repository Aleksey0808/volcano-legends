import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { addCoins, coins, } = useGame();
  
  return (
    <ImageBackground
      source={require('../../assets/home/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <Header screen={'home'} show={true} navigation={navigation} coins={coins} />
      <SafeAreaView style={styles.container}>
        <TouchableOpacity onPress={() => navigation.navigate('Game')} style={styles.playButton}>
            <Image source={require('../../assets/home/play.png')} />
        </TouchableOpacity>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  playButton: {
    marginTop: 300,
  },
});

export default HomeScreen;