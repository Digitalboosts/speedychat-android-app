import {StyleSheet} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const DisclaimerTextStyle = StyleSheet.create({
  disclaimerText: {
    fontSize: responsiveFontSize(1.3),
    marginVertical: responsiveHeight(1),
    textAlign: 'center',
    height:responsiveHeight(2.1)
  },
  disclaimerTextDark: {
    fontSize: responsiveFontSize(1.3),
    marginVertical: responsiveHeight(1),
    textAlign: 'center',
    height:responsiveHeight(2.1)
  },
});
