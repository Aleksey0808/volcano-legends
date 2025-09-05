import React from 'react';
import { Modal, Text, View, Image, StyleSheet, Dimensions, TouchableWithoutFeedback, TouchableOpacity } from 'react-native';

const { width, height } = Dimensions.get('window');

const PausedModal = ({ navigation, isVisible, onClose, retry }) => {

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose} 
    >
        <View style={styles.overlay}>
            <TouchableOpacity style={styles.back} onPress={() => {
                onClose();
                }
              }>
                  <Image source={require('../../assets/header/back.png')} />
              </TouchableOpacity>
          <View style={styles.boardWrapper}>
              <Image style={styles.board} source={require('../../assets/modal/board.png')} />
              <Image style={styles.title} source={require('../../assets/modal/title.png')} />
            <View style={styles.wrapperButtons}>
              
                <TouchableOpacity style={styles.nextButton} onPress={() => {
                  navigation.navigate('Home')
                  onClose(); 
                   }}>
                  <Image source={require('../../assets/modal/home.png')} />
                </TouchableOpacity>
                 <TouchableOpacity style={styles.nextButton} onPress={() => {
                  onClose();
                  retry()
                }
                }>
                  <Image source={require('../../assets/modal/retry.png')} />
                </TouchableOpacity>
            </View>
          </View>
         
        </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  back: {
    position: 'absolute',
    top: 30,
    left: 20
  },
  boardWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 220,
    width: 280,
    backgroundColor: '#fff',
    borderRadius: 26,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  board: {
    position: 'absolute',
  },
  header: {
    position: 'absolute',
  },
coinsWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    backgroundColor: '#EDEBE1',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    padding: 10,
},
  wrapperButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 40,
    marginTop: 20,
  }
});

export default PausedModal;