import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import { useGame } from '../context/GameContext';

const { width, height } = Dimensions.get('window');

const AboutScreen = ({ navigation }) => {
    const { coins, } = useGame();

  return (
      <ImageBackground
          source={require('../../assets/welcome/background.png')}
          style={styles.backgroundImg}
        >
        <Header screen={'about'} navigation={navigation} coins={coins} />
      <SafeAreaView style={styles.container}>
       <Text style={styles.text}>
        You need to press the button “tap” at the right time, using the scale at the top of the screen as a guide: when the diamond is in the green zone, you get the biggest win; in the yellow zone, you get a partial win; and in the red zone, you lose. The level is completed when you have made a certain number of successful presses without any mistakes.
       </Text>
        <View style={styles.footer}>
          <View style={styles.wrapper}>
            <Image source={require('../../assets/welcome/1.png')} />
            <Image source={require('../../assets/welcome/progress.png')} />
          </View>
          <View style={styles.wrapper}>
            <Image source={require('../../assets/welcome/2.png')} />
            <Image source={require('../../assets/welcome/tab.png')} />
          </View>
        </View>
      </SafeAreaView>
      </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
    // justifyContent: 'flex-end',
  },
  container: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center',
    padding: 20,
  },
  text: { 
    fontSize: 24, 
    color: '#fff', 
    textAlign: 'left', 
    marginBottom: 20,
    textTransform: 'uppercase',
    fontWeight: 900
  },
  footer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginTop: 'auto',
    marginBottom: 60,
    gap: 20,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
});

export default AboutScreen;