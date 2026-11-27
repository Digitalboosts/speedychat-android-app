import { StyleSheet } from 'react-native';

export const OtpVerficationFormStyle = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    flex: 0.35,
  },
  formContainer: {
    flex: 0.4,
    gap: 25,
  },
  otpInputs: {},
  underlineStyleBase: {
    width: 30,
    height: 45,
    borderWidth: 0,
    borderBottomWidth: 1,
  },

  underlineStyleHighLighted: {
    borderColor: '#03DAC6',
  },
});
