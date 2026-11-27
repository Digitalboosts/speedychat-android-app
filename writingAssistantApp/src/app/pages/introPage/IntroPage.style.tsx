import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const IntroPageStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  swiperItem: {
    borderWidth: 2,
    borderBlockColor: '#000000',
    height: responsiveHeight(85),
  },
  image: {
    height: responsiveHeight(55),
    width: responsiveWidth(100),
    objectFit: 'contain'
  },
  textContainer: {
    paddingHorizontal: responsiveWidth(5),
    paddingTop: responsiveHeight(3),
  },
  heading: {
    fontWeight: '600',
    fontSize: responsiveFontSize(3.7),
    color: '#000000',
    textAlign: 'center',
    paddingVertical: responsiveHeight(0.4),
    lineHeight: responsiveHeight(4.7),
  },
  description: {
    fontSize: responsiveFontSize(1.8),
    color: '#000000',
    textAlign: 'center',
    padding: 15,
    lineHeight: 25,
  },
  dot: {
    backgroundColor: '#D3D3D3',
    borderRadius: 4,
    margin: 3,
  },
  activeDot: {
    backgroundColor: '#42ccb4',
    width: responsiveWidth(10),
    borderRadius: 4,
    margin: 3,
  },
  buttonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ------------------- DARK MODE -----------------

  containerDark: {
    flex: 1,
    backgroundColor: '#181A20',
  },
  headingDark: {
    fontWeight: '600',
    fontSize: responsiveFontSize(3.7),
    color: '#fff',
    textAlign: 'center',
    paddingVertical: responsiveHeight(0.4),
    lineHeight: responsiveHeight(4.7),
  },
  descriptionDark: {
    fontSize: responsiveFontSize(1.8),
    color: '#fff',
    textAlign: 'center',
    padding: 15,
    lineHeight: 25,
  },
});
