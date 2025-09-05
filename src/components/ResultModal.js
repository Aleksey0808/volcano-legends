import React from 'react';
import { View, Text, TouchableOpacity, Image, Modal, StyleSheet, onConfirm } from 'react-native';
import { useGame } from '../context/GameContext';

const ResultModal = ({ isVisible, onClose, navigation, retry, type }) => {
  const { coins, addCoins, loseCoins } = useGame();

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isVisible}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
         
          <View style={{ justifyContent: 'center', alignItems: 'center', }}>
            {type ?
              <Image source={require('../../assets/modal/winImage.png')} style={styles.modalImage} />
              :
              <Image source={require('../../assets/modal/lossImage.png')} style={styles.modalImage} />
            }
            {type &&
              <View style={[styles.wrapper, {marginBottom: 20}]}>
                <Text style={styles.text}>+15</Text>
                <Image source={require('../../assets/modal/coin.png')} />
              </View>
            }
            <View style={styles.wrapperButton}>
              <TouchableOpacity 
              style={styles.button} 
              onPress={() => {
                onClose(); 
                navigation.navigate('Home');    
              }}
              >
                <Image source={require('../../assets/modal/home.png')} />
              </TouchableOpacity>
               <TouchableOpacity 
                style={styles.button} 
                onPress={() => {
                  onClose();     
                  retry()
                }}
                >
                {type ?
                  <Image source={require('../../assets/modal/continue.png')} />
                  :
                  <Image source={require('../../assets/modal/retry.png')} />
                }
                </TouchableOpacity>
            </View>
            {!type &&
            <TouchableOpacity 
              onPress={() => {
                  onClose();     
                  loseCoins(25);
                }}
              style={styles.buyWrapper}
              >
              <Image style={styles.boardCoin} source={require('../../assets/modal/boardCoin.png')} />
              <View style={styles.wrapper}>
                <Image source={require('../../assets/modal/heart.png')} />
                <Text style={styles.text}>25</Text>
                <Image source={require('../../assets/modal/coin.png')} />
              </View>
            </TouchableOpacity>
          }
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  modalView: {
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boardCoin: {
    position: 'absolute'
  },
  modalImage: {
    // position: 'absolute'
  },
  wrapperButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  text: {
    fontSize: 36,
    color: '#FFAA00',
    textAlign: 'center',
    fontWeight: 900,
  },
  buyWrapper: {
   alignItems: 'center',
   justifyContent: 'center',
   marginTop: 80,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  }
});

export default ResultModal;