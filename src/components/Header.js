import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

const Header = ({ screen, show, coins, navigation, paused }) => {

  return (
    <View style={styles.container}>
      {screen === 'home' ?
      <TouchableOpacity onPress={() => navigation.navigate('Settings')} style={styles.backButton}>
            <Image source={require('../../assets/header/settings.png')} style={styles.backImage} />
      </TouchableOpacity>
      :
      <TouchableOpacity onPress={() => {
        if (screen === 'game') {
          paused()
        } else {
          navigation.goBack()
        }
        
      }
      } style={styles.backButton}>
        {screen === 'game' ?
          <Image source={require('../../assets/header/pause.png')} style={styles.backImage} />
            :
          <Image source={require('../../assets/header/back.png')} style={styles.backImage} />
        }
      </TouchableOpacity>
      }

      {show ?
      <View style={styles.wrapperCoin}>
        <Image source={require('../../assets/header/coins.png')} />
        <Text style={styles.textCoin}>{coins}</Text>
      </View>
      :
      <TouchableOpacity onPress={() => navigation.navigate('About')} style={styles.backButton}>
        {screen === 'about' ?
        null
        :
        <Image source={require('../../assets/header/about.png')} style={styles.backImage} />
        }
      </TouchableOpacity>
       }
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 80,
    zIndex: 999,
    width: '100%'
  },
  backButton: {
    // position: 'absolute',
    // left: 10,
    // padding: 5,
  },
  backImage: {
    resizeMode: 'contain',
  },
  containerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  title: {
    fontSize: 25,
    fontWeight: 700,
    color: '#fff',
  },
  wrapperCoin: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCoin: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    position: 'absolute',
    marginLeft: 20,
  },
});

export default Header;
