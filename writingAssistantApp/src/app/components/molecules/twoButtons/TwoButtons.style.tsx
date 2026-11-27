import { StyleSheet } from 'react-native';
import {
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export const TwoButtonsStyle = StyleSheet.create({
  container: {
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 20,
    borderTopWidth: 1,
    borderTopColor: '#f7f7f7',
    borderTopStyle: 'solid',
  },
  firstBtn: {
    backgroundColor: '#42ccb442',
    width: responsiveWidth(43),
  },
  firstBtnText: {
    color: '#42ccb4',
  },
  secondBtn: {
    backgroundColor: '#42ccb4',
    width: responsiveWidth(43),
    elevation: 7,
    shadowColor: '#42ccb4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  secondBtnText: {
    color: 'white',
  },

  // --------- DARK MODE --------
  firstBtnDark: {
    width: responsiveWidth(43),
  },
  firstBtnTextDark: {},
  secondBtnDark: {
    width: responsiveWidth(43),
  },
  secondBtnTextDark: {},
});
