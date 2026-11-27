import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const PrivacyPolicyStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    height: '100%',
    paddingHorizontal: responsiveWidth(3),
    paddingBottom: responsiveHeight(1),
  },
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
  },
  privacyHeading: {
    fontSize: responsiveFontSize(2.7),
    color: '#1E1E1E',
    marginTop: responsiveHeight(2.5),
    fontWeight: '600',
  },
  paragraph: {
    color: '#1E1E1E',
  },
  subheading: {
    fontSize: responsiveFontSize(2.2),
    color: '#1E1E1E',
    marginTop: responsiveHeight(2.5),
    fontWeight: '600',
  },
  bulletPoint: {
    color: '#1E1E1E',
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    backgroundColor: '#181A20',
    height: '100%',
    paddingHorizontal: responsiveWidth(3),
    paddingBottom: responsiveHeight(1),
  },
  privacyHeadingDark: {
    fontSize: responsiveFontSize(2.7),
    color: '#fff',
    marginTop: responsiveHeight(2.5),
    fontWeight: '600',
  },
  paragraphDark: {
    color: '#fff',
  },
  subheadingDark: {
    fontSize: responsiveFontSize(2.2),
    color: '#fff',
    marginTop: responsiveHeight(2.5),
    fontWeight: '600',
  },
  bulletPointDark: {
    color: '#fff',
  },
});
