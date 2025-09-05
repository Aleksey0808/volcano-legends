import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import Header from '../components/Header';
import ResultModal from '../components/ResultModal';
import PausedModal from '../components/PausedModal';

const { width } = Dimensions.get('window');

const GameScreen = ({ navigation, route }) => {
  const { coins, addCoins, loseCoins } = useGame();
  const sliderPosition = useRef(new Animated.Value(0)).current;
  const loopRef = useRef(null); 
  const [result, setResult] = useState(null);
  const [sliderValue, setSliderValue] = useState(0);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isPausedVisible, setIsPausedVisible] = useState(false);
  const [modalType, setModalType] = useState(null); 
  const [background, setBackground] = useState(require('../../assets/game/background.png'))
  const [attempts, setAttempts] = useState(0)
  const [gameLosse, setGameLosse] = useState(0)

  const sliderWidth = width - 40;

  const resetGame = () => {
    sliderPosition.setValue(0);
    setResult(null);
    setBackground(require('../../assets/game/background.png'));
    startSliderAnimation();
    setAttempts(0);
    setGameLosse(0);
    };

  const startSliderAnimation = () => {
  if (loopRef.current) {
    loopRef.current.stop();
    loopRef.current = null;
  }

  sliderPosition.setValue(0);
  loopRef.current = Animated.loop(
    Animated.sequence([
      Animated.timing(sliderPosition, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: false,
      }),
      Animated.timing(sliderPosition, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: false,
      }),
    ])
  );

  loopRef.current.start();
};

useEffect(() => {
  if (attempts === 10) {
    setIsModalVisible(true)
    setModalType('win')
    setModalType(true)
  }
}, [attempts]);

useEffect(() => {
  if (isPausedVisible || isModalVisible) {
    loopRef.current?.stop();           
    sliderPosition.stopAnimation(); 
  } else {
    startSliderAnimation();
  }
}, [isPausedVisible, isModalVisible]);

useEffect(() => {
  if (isModalVisible) {
    setGameLosse(0);
  } 
}, [isModalVisible]);

  useEffect(() => {
    const id = sliderPosition.addListener(({ value }) => {
      setSliderValue(value);
    });
    return () => {
      sliderPosition.removeListener(id);
      sliderPosition.stopAnimation();
    };
  }, []);

  useEffect(() => {
    startSliderAnimation();
    setAttempts(0)
  }, []);

  const handlePress = () => {
    sliderPosition.stopAnimation();
    const percent = sliderValue * 100;
    let reward = null;
    let coinValue = 0;
    if (percent >= 45 && percent <= 55) {
      setBackground(require('../../assets/game/backgroundWin.png'))
      reward = '50';
      coinValue = 15;
      setAttempts(prev => prev + 1)
    } else {
      setBackground(require('../../assets/game/backgroundLosse.png'))
      reward = '10';
      loseCoins(5)
      setGameLosse(prev => prev + 1)
      if (gameLosse === 9) {
        setIsModalVisible(true);
        setModalType(false)
      }
      setModalType(false); 
      setTimeout(() => {
        setResult(null);
        startSliderAnimation();
        setBackground(require('../../assets/game/background.png'))
      }, 1000);
      return;
    }
    setResult(reward);
    addCoins(coinValue); 
    setTimeout(() => {
      setResult(null);
      startSliderAnimation();
      setBackground(require('../../assets/game/background.png'))
    }, 1000);
  };

  const translateX = sliderPosition.interpolate({
    inputRange: [0, 1],
    outputRange: [0, sliderWidth - 30],
  });

  return (
    <ImageBackground
      source={background}
      style={styles.backgroundImg}
    >
      <Header
          navigation={navigation}
          show={true}
          screen={'game'}
          coins={coins}
          paused={() => setIsPausedVisible(true)}
        />
      <SafeAreaView style={styles.container}>
        <Text style={styles.attempts}>10/{attempts}</Text>
        <ImageBackground
          source={require('../../assets/game/progress.png')}
          style={[styles.powerBar, { width: sliderWidth }]}
          resizeMode="stretch"
        >
          <Animated.Image
            source={require('../../assets/game/indicator.png')}
            style={[styles.slider, { transform: [{ translateX }] }]}
            resizeMode="contain"
          />
        </ImageBackground>
        <TouchableOpacity style={styles.tab} onPress={handlePress}>
          <Image source={require('../../assets/game/tab.png')} />
        </TouchableOpacity>
        <PausedModal 
          navigation={navigation}
          isVisible={isPausedVisible}
          onClose={() => setIsPausedVisible(false)}
          retry={resetGame}
        />
        <ResultModal
          navigation={navigation}
          isVisible={isModalVisible}
          onClose={() => setIsModalVisible(false)}
          retry={resetGame}
          type={modalType}
          />
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  attempts: {
    color: '#FFAA00',
    fontSize: 40,
    fontWeight: 900,
    position: 'absolute',
    top: -60
  },
  powerBar: {
    height: 19,
    justifyContent: 'center'
  },
  slider: {
  },
  tab: {
    marginTop: 'auto',
    marginBottom: 40,
  },
  resultText: {
    position: 'absolute',
    top: 220,
    fontSize: 48,
    color: '#FF782F',
  },
  arrows: {
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  targetWrapper: {
    marginTop: 300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  target1: {
    position: 'absolute',
  },
  hit: {
    position: 'absolute',
  },
});

export default GameScreen;