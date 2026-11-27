import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const CategoryBoxStyle = StyleSheet.create({
  mainContainer: {
    overflow: 'hidden'
  },
  container: {
    borderWidth: 1,
    borderColor: '#81E3C4',
    marginRight: responsiveWidth(5),
    borderRadius: 10,
    paddingHorizontal: responsiveWidth(2.4),
    paddingVertical: responsiveHeight(1),
    backgroundColor: '#ffffff',
    width: responsiveWidth(29.5),
    overflow: 'hidden',

    flex: 1
  },
  icon: {
    fontSize: responsiveFontSize(3),
    textAlign: 'right',
    marginRight: responsiveWidth(1.7),
    marginTop: responsiveWidth(1),
    color: '#fff'
  },
  heading: {
    fontWeight: '500',
    marginVertical: responsiveHeight(1),
    color: '#000000',
  },
  description: {
    fontSize: responsiveFontSize(1.4),
    fontWeight: '500',
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    borderWidth: 1,
    borderColor: '#81E3C4',
    marginRight: responsiveWidth(5),
    borderRadius: 10,
    paddingHorizontal: responsiveWidth(2.4),
    paddingVertical: responsiveHeight(1),
    backgroundColor: '#181A20',
    width: responsiveWidth(29.5),
    flex: 1
  },
  headingDark: {
    fontWeight: '500',
    marginVertical: responsiveHeight(1),
    color: '#ffffff',
  },
  descriptionDark: {
    fontSize: responsiveFontSize(1.4),
    fontWeight: '500',
    color: '#ffffff',
  },
});
