import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const ReferralStyle = StyleSheet.create({
  container: {
    backgroundColor: '#EAF9F7',
    paddingHorizontal: responsiveWidth(3),
    flex: 1,
    height: '100%',
  },

  //  ----------------- HEADER CONTAINER -------------------
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
  },
  referralDetails: {
    alignItems: 'center',
    justifyContent: 'space-between',
    height: responsiveHeight(33),
    marginTop: responsiveHeight(2),
  },
  referralImage: {
    width: responsiveWidth(90),
    height: responsiveHeight(20),
  },
  referralHeading: {
    fontSize: responsiveFontSize(3),
    color: '#212121',
    fontWeight: '500',
    marginTop: responsiveHeight(2),
  },
  referralDesc: {
    textAlign: 'center',
    lineHeight: responsiveHeight(2.5),
    marginTop: responsiveHeight(2),
    fontSize: responsiveFontSize(1.5),
  },

  horizontalContainer: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#81E3C4',
    borderRadius: 10,
    marginTop: responsiveHeight(4),
    padding: responsiveHeight(2),
  },
  shareNowText: {
    marginBottom: responsiveHeight(1),
    fontWeight: '500',
  },
  referralContainer: {
    flex: 1,
    padding: 17,
    backgroundColor: '#EAF9F7',
    borderRadius: 8,
  },
  shareButton: {
    width: responsiveWidth(9),
    height: responsiveWidth(9),
    alignItems: 'center',
    justifyContent: 'center',
  },
  whatsappIcon: {
    borderRadius: 40,
    width: responsiveWidth(1),
    height: responsiveWidth(2),
    resizeMode: 'contain',
  },

  codeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: responsiveWidth(5),
  },
  tcApply: {
    color: '#42ccb4',
    textDecorationLine: 'underline',
  },
  referralHistoryContainer: {
    borderRadius: 10,
    padding: responsiveHeight(2),
    backgroundColor: '#ffffff',
    marginTop: responsiveHeight(4),
    flex: 1,
    marginBottom: responsiveHeight(2),
  },
  historyHeading: {
    fontSize: responsiveFontSize(1.8),
    fontWeight: '600',
    marginBottom: 10,
  },

  referralItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },

  referralItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  leftSide: {
    width: responsiveWidth(11),
    height: responsiveWidth(11),
    alignContent: 'center',
    justifyContent: 'center',
    borderRadius: 40,
    backgroundColor: '#000000',
  },
  leftSideText: {
    textAlign: 'center',
    color: 'white',
    fontSize: responsiveFontSize(2.5),
  },
  rightSide: {
    width: responsiveWidth(66),
    justifyContent: 'center',
  },
  rightSideName: {
    color: '#212121',
    fontWeight: '700',
  },
  referralBal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rightSideDesc: {
    fontSize: responsiveFontSize(1.4),
    alignItems: 'flex-end',
    color: '#42ccb4',
    fontWeight: '600',
  },
  timeStamp: {
    fontSize: responsiveFontSize(1.2),
  },
  // ------------ DARK MODE ------------------
  timeStampDark: {
    fontSize: responsiveFontSize(1.2),
    color: '#fff',
  },
  containerDark: {
    backgroundColor: '#181A20',
    flex: 1,
    paddingHorizontal: responsiveWidth(3),
  },
  referralHeadingDark: {
    fontSize: responsiveFontSize(3),
    color: '#ffffff',
    fontWeight: '500',
    marginTop: responsiveHeight(2),
  },
  referralDescDark: {
    color: '#fff',
    textAlign: 'center',
    lineHeight: responsiveHeight(2),
    marginTop: responsiveHeight(2),
  },
  horizontalContainerDark: {
    backgroundColor: '#181A20',
    borderWidth: 1,
    borderColor: '#365450',
    borderRadius: 10,
    marginTop: responsiveHeight(4),
    padding: responsiveHeight(2),
  },
  shareNowTextDark: {
    marginBottom: responsiveHeight(1),
    fontWeight: '500',
    color: '#fff',
  },
  shareNowRefCode: {},
  shareNowRefCodeDark: {
    color: '#fff',
  },
  referralContainerDark: {
    flex: 1,
    padding: 17,
    borderRadius: 8,
    backgroundColor: '#1e1e1e',
  },
  referralHistoryContainerDark: {
    borderWidth: 1,
    borderColor: '#365450',
    borderRadius: 10,
    padding: responsiveHeight(2),
    backgroundColor: '#181A20',
    marginTop: responsiveHeight(4),
    flex: 1,
    marginBottom: responsiveHeight(2),
  },
  historyHeadingDark: {
    fontSize: responsiveFontSize(1.8),
    fontWeight: '600',
    marginBottom: 10,
    color: '#fff',
  },
  rightSideNameDark: {
    fontWeight: '700',
    color: '#ffffff',
  },
});
