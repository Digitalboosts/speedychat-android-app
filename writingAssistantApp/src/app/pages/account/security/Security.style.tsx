import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export const SecurityStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    height: responsiveHeight(100),
    paddingHorizontal: responsiveWidth(3),
  },
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#42ccb442',
  },
  buttonText: {
    color: '#42ccb4',
  },
  changePassword: {
    paddingVertical: responsiveHeight(2),
    height:responsiveHeight(92),
    display:'flex',
    justifyContent:'center'
  },
  removeImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
  },
  modalTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalText: {
    width: responsiveWidth(80),
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 20,
    color: '#808080',
    fontFamily: 'Poppins',
  },
  modalButtons: {
  },
  modalButtonOne: {
    fontSize: 18,
    fontWeight: 'bold',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
    marginBottom: 10,
    textAlign: 'center',
    backgroundColor: 'red',
    color: 'white',
  },
  modalButtonTwo: {
    fontSize: 18,
    fontWeight: 'bold',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginBottom: 10,
    textAlign: 'center',
    backgroundColor: '#808080',
    color: 'white',
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    backgroundColor: '#181A20',
    height: responsiveHeight(100),
    paddingHorizontal: responsiveWidth(3),
  },
  modalContentDark: {
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
    backgroundColor: '#1e1e1e',
  },
});
