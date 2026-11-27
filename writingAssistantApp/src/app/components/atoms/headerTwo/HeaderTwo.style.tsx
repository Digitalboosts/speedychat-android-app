import {StyleSheet} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const HeaderTwoStyle = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    // gap: responsiveWidth(4),
    justifyContent:'space-between'
  },
  containerLeft:{
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveWidth(4),
  },
  back: {
    // marginRight: responsiveWidth(23),
  },
  heading: {
    fontWeight: '600',
    fontSize: responsiveFontSize(2.5),
    color: '#212121',
  },

  // ------------ DARK MODE -------------
  headingDark: {
    fontWeight: '600',
    fontSize: responsiveFontSize(2.5),
    color: '#ffffff',
  },
});
