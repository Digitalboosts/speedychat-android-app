import { StyleSheet } from 'react-native';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';

export const ChatIntroTextStyle = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    paddingVertical: responsiveHeight(6.5),
  },
  logo: {
    width: responsiveWidth(24),
    height: responsiveHeight(11.2),
    objectFit: 'contain'
  },
  heading: {
    fontSize: 20,
  },
  suggestionContainer: {
    padding: 16,
    gap: 10,
  },
  suggestionBox: {
    backgroundColor: '#f7f7f7',
    padding: 20,
    borderRadius: 16,
    textAlign: 'center',
  },

  // ------------ DARK MODE ------------------

  logoDark: {
    backgroundColor: '#181A20',
    height: responsiveHeight(12),
    width: responsiveWidth(26),
    objectFit: 'contain'

  },
  headingDark: {
    color: '#fff',
    fontSize: responsiveFontSize(2.3),
  },
  suggestionBoxDark: {
    backgroundColor: '#365450',
    padding: 20,
    borderRadius: 16,
    textAlign: 'center',
    color: '#ffffff',
  },
});
