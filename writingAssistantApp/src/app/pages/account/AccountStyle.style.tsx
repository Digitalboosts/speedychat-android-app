import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const AccountStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    height: responsiveHeight(100),
    paddingHorizontal: responsiveWidth(3),
  },

  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
  },

  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: responsiveHeight(1.5),
    height: responsiveHeight(11),
  },
  profileDetail: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profilePic: {
    height: responsiveHeight(10),
    width: responsiveHeight(10),
    borderRadius: 50,
    marginRight: responsiveWidth(3),
    borderWidth: 1,
    borderColor: 'grey'
  },
  userDetail: {
    gap: responsiveHeight(1),
  },
  name: {
    width: responsiveWidth(80),
    fontSize: responsiveFontSize(2.2),
    fontWeight: '500',
    color: '#000000',
  },
  email: {
    width: responsiveWidth(80),
  },

  walletContainer: {
    height: responsiveHeight(15),
  },

  topUp: {
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 15,
    padding: responsiveHeight(2.3),
    marginVertical: responsiveHeight(1.5),
    flexDirection: 'row',
  },
  topUpImage: {
    height: responsiveHeight(7),
    width: responsiveHeight(7.4),
    backgroundColor: 'transparent'

  },
  topUpText: {
    gap: responsiveHeight(1),
  },
  topUpHeading: {
    color: '#ffffff',
    fontSize: responsiveFontSize(2),
    fontWeight: '500',
  },
  topUpDesc: {
    color: '#ffffff',
  },

  linkListContainer1: {
    height: responsiveHeight(30),
  },
  linkListContainer2: {
    height: responsiveHeight(31.5),
  },
  linkListHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  linkListHeadingText: {
    paddingVertical: responsiveHeight(2),
  },
  linkListHeadingLine: {
    height: responsiveHeight(0.1),
    width: responsiveHeight(36.5),
    backgroundColor: 'grey',
  },
  linkList: {
    gap: responsiveHeight(3),
    paddingHorizontal: responsiveWidth(1),
  },
  chip: {
    paddingVertical:4,
    backgroundColor:'#d5f3f7',
    borderRadius: 8,
    marginTop: -2,
    paddingHorizontal:10
  },
  chipText: {
    fontSize: 11,
    fontWeight: '600',
    color:'#336442'
  },
  link: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  linkLeft: {
    flexDirection: 'row',
    gap: responsiveWidth(4),
  },
  linkText: {
    color: '#000000',
    fontWeight: '500',
  },
  logoutText: {
    color: '#F75555',
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    backgroundColor: '#181A20',
    height: responsiveHeight(100),
    paddingHorizontal: responsiveWidth(3),
  },
  nameDark: {
    fontSize: responsiveFontSize(2.2),
    fontWeight: '500',
    color: '#ffffff',
  },
  emailDark: {
    color: '#ffffff',
  },
  linkListHeadingTextDark: {
    paddingVertical: responsiveHeight(2),
    color: '#ffffff',
  },
  linkListHeadingLineDark: {
    height: responsiveHeight(0.1),
    width: responsiveHeight(36.5),
    backgroundColor: '#A2A2A2',
  },
  linkTextDark: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  logoutTextDark: {
    color: 'red',
  },
});
