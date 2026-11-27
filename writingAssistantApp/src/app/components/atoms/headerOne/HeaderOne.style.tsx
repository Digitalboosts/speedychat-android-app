import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const HeaderOneStyle = StyleSheet.create({
  container: {},
  back: {
    marginVertical: responsiveHeight(3.5),
  },
  heading: {
    fontWeight: '600',
    fontSize: responsiveFontSize(3.5),
    color: '#212121',
    marginBottom: responsiveHeight(3),
  },
  description: {
    color: '#212121',
    lineHeight: responsiveHeight(2.7),
    fontSize: responsiveFontSize(1.8),
  },


  // ------------ DARK MODE ------------------

  headingDark: {
    fontWeight: '600',
    fontSize: responsiveFontSize(3.5),
    color: '#fff',
    marginBottom: responsiveHeight(3),
  },
  descriptionDark: {
    color: '#fff',
    lineHeight: responsiveHeight(2.7),
    fontSize: responsiveFontSize(1.8),
  },
});
