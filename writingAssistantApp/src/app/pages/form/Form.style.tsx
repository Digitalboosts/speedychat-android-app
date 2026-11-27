import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export const FormStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    flex: 1,
    position: 'relative',
  },
  headerContainer: {
    height: responsiveHeight(8),
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(3),
  },
  formDesc: {
    paddingHorizontal: responsiveWidth(3),
    height: responsiveHeight(5),
  },
  formContainer: {

    flex: 1,
    gap: responsiveHeight(3),
    paddingHorizontal: responsiveWidth(3),
    paddingTop: responsiveHeight(3)
  },
  spinnerContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },


  // ------------ DARK MODE ------------------

  containerDark: {
    flex: 1,
    backgroundColor: '#181A20',
    position: 'relative',
  },
  formDescDark: {
    paddingHorizontal: responsiveWidth(3),
    height: responsiveHeight(5),
    color: '#ffffff'
  }
});