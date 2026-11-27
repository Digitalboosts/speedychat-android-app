import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const LanguageStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    height: responsiveHeight(100),
    paddingHorizontal: responsiveWidth(3),
  },
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
  },
  language: {
    paddingVertical: responsiveHeight(2),
    gap: responsiveHeight(2),
  },
  languageHeading: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    color: '#1e1e1e',
  },
  languagesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectedLanguage: {},
  languages: {
    fontSize: responsiveFontSize(2),
    color: '#1e1e1e',
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    backgroundColor: '#181A20',
    height: responsiveHeight(100),
    paddingHorizontal: responsiveWidth(3),
  },
  languageHeadingDark: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    color: '#fff',
  },
  languagesDark: {
    fontSize: responsiveFontSize(2),
    color: '#fff',
  },
  selectedLanguageDark: {
    color: '#fff'
  }
});
