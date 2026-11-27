import {StyleSheet} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export const ContactUsStyle = StyleSheet.create({
  container: {
    height: '100%',
    backgroundColor: '#ffffff',
    paddingHorizontal: responsiveWidth(3),
  },
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
  },
  inputContainer: {
    marginBottom: responsiveHeight(2.8),
  },
  labelText: {
    fontWeight: 'bold',
    color: '#212121',
    marginLeft: 4,
    marginBottom: 5,
  },
  input: {
    borderColor: '#42ccb4',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    textAlignVertical: 'top',
    borderRadius:10,
    paddingHorizontal:responsiveWidth(2)
  },
  phoneInput: {
    borderBottomColor: '#42ccb4',
    borderBottomWidth: 1,
    marginBottom: 5,
  },

  gender: {},
  genderInput: {
    borderBottomColor: '#42ccb4',
    borderBottomWidth: 1,
  },
  sendButton: {
    justifyContent: 'center',
    paddingBottom: responsiveHeight(3),
    paddingTop: responsiveHeight(3),
    paddingHorizontal: responsiveWidth(2),
  },
  sendButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  phoneInputText: {
    fontSize: 16,
  },

  // ------------ DARK MODE ------------------
  containerDark: {
    height: '100%',
    backgroundColor: '#181A20',
    paddingHorizontal: responsiveWidth(3),
  },
  phoneInputTextDark: {
    fontSize: 16,
    color: '#fff',
  },
  genderDark:{
    color:'#fff'
  },
  labelTextDark: {
    fontWeight: 'bold',
    color: '#ffffff',
    marginLeft: 4,
    marginBottom: 5,
  },
});
