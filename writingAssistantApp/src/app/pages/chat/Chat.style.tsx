import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const ChatStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    paddingHorizontal: responsiveWidth(3),
    height: responsiveHeight(100),
  },
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
  },
  card: {
    height: responsiveHeight(84),
    justifyContent: 'space-evenly',
  },
  imageContainer: {
    alignItems: 'center',
  },
  image: {
    width: responsiveWidth(33),
    height: responsiveHeight(15.4),
    objectFit: 'contain'
  },
  textBox: {
    gap: responsiveHeight(5)
  },
  cardHeading1: {
    fontSize: responsiveFontSize(3.7),
    fontWeight: '700',
    textAlign: 'center',
    color: '#000000',
  },
  cardHeading2: {
    fontSize: responsiveFontSize(3.7),
    fontWeight: '700',
    textAlign: 'center',
    color: '#42ccb4',
  },
  cardText: {
    fontSize: responsiveFontSize(1.9),
    textAlign: 'center',
    paddingHorizontal: responsiveWidth(10),
  },


  // ------------ DARK MODE ------------------
  containerDark: {
    backgroundColor: '#181A20',
    paddingHorizontal: responsiveWidth(3),
    height: responsiveHeight(100),
  },
  cardHeading1Dark: {
    fontSize: responsiveFontSize(3.7),
    fontWeight: '700',
    textAlign: 'center',
    color: '#ffffff',
  },
  cardTextDark: {
    color: '#ffffff',
    fontSize: responsiveFontSize(2),
    textAlign: 'center',
    paddingHorizontal: responsiveWidth(10)
  },

});
