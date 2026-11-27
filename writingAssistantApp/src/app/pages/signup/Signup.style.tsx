import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export const SignupStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  signupContainer: {
    paddingHorizontal: 15,
  },

  headerContainer: {
    paddingHorizontal: 15,

  },

  formContainer: {
    gap: responsiveHeight(3),
    paddingVertical: responsiveHeight(3.5),
  },

  inputContainer: {},
  labelText: {
    fontWeight: 'bold',
    color: '#212121',
    marginLeft: 4,
    marginBottom: 5,
  },
  input: {
    borderBottomColor: '#42ccb4',
    fontSize: 17,
    fontWeight: '600',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inputBox: {
    width: responsiveWidth(85),
  },

  linksContainer: {
    gap: responsiveHeight(4),
  },
  signupTermsCotainer: {
    flexDirection: 'row',
    justifyContent: 'center'
  },
  linkBox: {
    width: '90%',
  },
  linkC: {
    height: responsiveHeight(4),
    flexDirection: 'row',
  },
  linkText: {
    color: '#42ccb4',
    lineHeight: 20,
    textAlign: 'left',
    marginLeft: responsiveWidth(2),
    marginTop: 2,
    textDecorationLine: 'underline',
    width: '100%',

  },
  blackText: {
    color: 'black',
    textDecorationLine: 'none'
  },
  textColor: {
    color: 'white'
  },
  loginLinkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderTopColor: '#e4e4e4',
    borderTopWidth: 1,
    paddingTop: responsiveHeight(4),
  },
  loginLinkText: {
    color: '#1e1e1e',
  },
  loginLinkTextLink: {
    color: '#42ccb4',
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  blurView: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  closeBtn: {
    position: 'absolute',
    top: responsiveHeight(0.9),
    backgroundColor: '#212121',
    color: '#ffffff',
    borderRadius: 100,
    height: responsiveHeight(4),
    width: responsiveHeight(4),
    textAlign: 'center',
    zIndex: 1,
    padding: responsiveHeight(0.9),
  },
  modal: {
    paddingTop: responsiveHeight(4),
    height: responsiveHeight(95),
    width: '95%',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingBottom: responsiveHeight(2),
    borderRadius: 20,
    elevation: 5,
    gap: 10,
  },

  socialLoginContainer: {
    height: responsiveHeight(17),
    paddingHorizontal: responsiveHeight(2),
    marginBottom:10
  },
  btnContainer: {
    borderTopColor: '#e4e4e4',
    borderTopWidth: 0,
    justifyContent: 'center',
    paddingTop: responsiveHeight(2),
    paddingBottom: responsiveHeight(3),
    paddingHorizontal: 15,
  },

  // ------------------- DARK MODE -------------------

  containerDark: {
    flex: 1,
    backgroundColor: '#181A20',
  },
  labelTextDark: {
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 4,
    marginBottom: 5,
  },
  inputBoxDark: {
    width: responsiveWidth(85),
    color: '#fff',
  },
  loginLinkTextDark: {
    color: '#fff',
  },
  modalDark: {
    paddingTop: responsiveHeight(4),
    height: responsiveHeight(95),
    width: '95%',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1e1e1e',
    paddingBottom: responsiveHeight(2),
    borderRadius: 20,
    elevation: 5,
    gap: 10,
    borderWidth: 1,
    borderColor: '#365450'
  },
  closeBtnDark: {
    position: 'absolute',
    top: responsiveHeight(0.9),
    backgroundColor: '#ffffff',
    color: '#212121',
    borderRadius: 100,
    height: responsiveHeight(4),
    width: responsiveHeight(4),
    textAlign: 'center',
    zIndex: 1,
    padding: responsiveHeight(0.9),
  },
});
