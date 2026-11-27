import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const HelpCenterStyle = StyleSheet.create({
  tabPage: {
    alignItems: 'center',
    width: responsiveWidth(45),
    justifyContent: 'center',
    borderBottomWidth: 0,
    borderBottomColor: 'grey',
    paddingVertical: responsiveHeight(2)
  },
  faqContainer:{
    marginBottom: responsiveHeight(2)
  },
  tabPageSelected: {
    justifyContent: 'center',
    alignItems: 'center',
    width: responsiveWidth(45),
    borderBottomWidth: 2,
    borderBottomColor: '#42ccb4',
    paddingVertical: responsiveHeight(2)
  },

  contactContainer: {
    gap: responsiveHeight(2),
  },
  contactCard: {
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 10,
    paddingVertical: responsiveHeight(2.5),
    paddingHorizontal: responsiveWidth(4.5),
    flexDirection: 'row',
    gap: responsiveWidth(4),
  },
  contactText: {
    fontWeight: 'bold',
    color: '#1e1e1e',
    fontSize: responsiveFontSize(2),
  },

  container: {
    backgroundColor: '#ffffff',
    height: responsiveHeight(100),
  },
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(3),
  },
  tabContainer: {
    paddingVertical: responsiveHeight(3),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  // ------------ DARK MODE ------------------

  tabPageDark: {
    alignItems: 'center',
    width: responsiveWidth(45),
    justifyContent: 'center',
    borderBottomWidth: 0,
    borderBottomColor: '#365450',
    paddingVertical: responsiveHeight(2)
  },
  tabPageSelectedDark: {
    justifyContent: 'center',
    alignItems: 'center',
    width: responsiveWidth(45),
    borderBottomWidth: 2,
    borderBottomColor: '#42ccb4',
    paddingVertical: responsiveHeight(2),
  },

  contactCardDark: {
    borderWidth: 1,
    borderColor: '#365450',
    borderRadius: 10,
    paddingVertical: responsiveHeight(2.5),
    paddingHorizontal: responsiveWidth(4.5),
    flexDirection: 'row',
    gap: responsiveWidth(4),
  },

  contactTextDark: {
    fontWeight: 'bold',
    color: '#fff',
    fontSize: responsiveFontSize(2),
  },

  containerDark: {
    backgroundColor: '#181A20',
    height: responsiveHeight(100),
  },

});
