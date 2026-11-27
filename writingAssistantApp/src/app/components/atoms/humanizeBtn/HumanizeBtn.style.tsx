import {StyleSheet} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const HumanizeBtnStyle = StyleSheet.create({
  humanizeBtn: {
    backgroundColor: '#42ccb4',
    width: responsiveHeight(6),
    height: responsiveHeight(6),
    borderRadius: responsiveWidth(100),
    alignItems: 'center',
    justifyContent: 'center',
  },
  humanizeBtnText: {
    color: '#42ccb4',
    fontWeight: '700',
  },
});
