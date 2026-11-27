import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const OtpCodeVerficationStyle = StyleSheet.create({
  container: {
    height: responsiveHeight(100),
    backgroundColor: '#ffffff',
  },
  loginContainer: {
    height: responsiveHeight(87),
    paddingHorizontal: 15,
  },
  headerContainer: {},
  formContainer: {
    alignItems: 'center',
    gap: responsiveHeight(3),
    paddingVertical: responsiveHeight(3.5),
  },
  resendText:{},
  inputContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  labelText: {
    fontWeight: 'bold',
    color: '#212121',
    marginLeft: 4,
    marginBottom: 5,
  },
  input: {
    borderColor: '#F0F0F0',
    backgroundColor: '#FAFAFA',
    width: responsiveWidth(14),
    height: responsiveWidth(14),
    borderRadius: 10,
    fontSize: responsiveFontSize(2.2),
    fontWeight: '600',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },

  activeInput: {
    borderColor: '#42ccb4',
    backgroundColor: '#F4FFFD',
    width: responsiveWidth(18),
    height: responsiveWidth(14),
    borderRadius: 14,
    fontSize: responsiveFontSize(2.7),
    fontWeight: '600',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },

  countDown: {
    color: '#42ccb4',
  },
  resendButton: {
    color: '#42ccb4',
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    height: responsiveHeight(100),
    backgroundColor: '#181A20',
  },
  inputDark: {
    borderColor: '#F0F0F0',
    backgroundColor: 'black',
    width: responsiveWidth(14),
    height: responsiveWidth(14),
    borderRadius: 14,
    fontSize: responsiveFontSize(2.7),
    fontWeight: '600',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    color: '#42ccb4'
  },
  activeInputDark: {
    borderColor: '#42ccb4',
    backgroundColor: '#000',
    width: responsiveWidth(18),
    height: responsiveWidth(14),
    borderRadius: 14,
    fontSize: responsiveFontSize(2.7),
    fontWeight: '600',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  resendTextDark: {
    color: '#fff'
  }
});
