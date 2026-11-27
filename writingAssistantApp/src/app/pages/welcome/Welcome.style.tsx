import { StyleSheet } from 'react-native';
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';

export const WelcomeStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: responsiveWidth(33),
    height: responsiveHeight(15.8),
    marginTop: responsiveHeight(10),
    objectFit: 'contain'
  },
  headingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headingOne: {
    fontSize: 35,
    fontWeight: '600',
    color: '#000000',
  },
  headingTwo: {
    fontSize: 35,
    fontWeight: '600',
    color: '#42ccb4',
  },
  buttons: {
    flex: 1,
    gap: 22,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  LoginBtn: {
    elevation: 7,
    shadowColor: '#42ccb4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  signupBtn: {
    backgroundColor: '#42ccb442',
  },
  signupBtnText: {
    color: '#42ccb4',
  },
  socialLogin: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  // -------------- DARK MODE --------------
  containerDark: {
    flex: 1,
    backgroundColor: '#181A20',
  },
  headingOneDark: {
    fontSize: 35,
    fontWeight: '600',
    color: '#fff',
  },
});
