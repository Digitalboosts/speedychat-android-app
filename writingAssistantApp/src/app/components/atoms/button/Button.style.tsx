import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export const ButtonStyle = StyleSheet.create({
  primaryButton: {
    backgroundColor: '#42ccb4',
    // padding: responsiveHeight(1.8),
    height:responsiveHeight(6),
    borderRadius: 40,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: responsiveWidth(4),
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 16,
  },

  // ------------ DARK MODE ------------------
  primaryButtonDark: {
    backgroundColor: '#365450',
    padding: responsiveHeight(1.8),
    borderRadius: 40,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: responsiveWidth(4),
  },
  buttonTextDark: {
    color: '#42ccb4',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 16,
  },
});
