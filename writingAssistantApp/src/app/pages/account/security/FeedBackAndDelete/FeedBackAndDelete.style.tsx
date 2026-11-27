import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const FeedBackDeleteStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    height: '100%',
    paddingHorizontal: responsiveWidth(3),
  },
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
  },
  description: {
    marginVertical: responsiveHeight(2),
    fontSize: responsiveFontSize(2),
  },
  form: {
    width: '100%',
  },
  inputContainer: {
    marginBottom: responsiveHeight(1.5),
  },
  labelText: {
    fontWeight: 'bold',
    color: '#212121',
    marginLeft: 4,
    marginBottom: 5,
  },
  input: {
    borderBottomColor: '#42ccb4',
    fontSize: 17,
    fontWeight: '600',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inputBox: {
    width: responsiveWidth(85),
  },
  buttonContainer: {
    width: '100%',
    marginVertical: responsiveHeight(3),
  },

  // ------------------- DARK MODE -------------------

  containerDark: {
    backgroundColor: '#181A20',
    height: '100%',
    paddingHorizontal: responsiveWidth(3),
  },
  descriptionDark: {
    marginVertical: responsiveHeight(2),
    fontSize: responsiveFontSize(2),
    color: '#fff',
  },
  labelTextDark: {
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 4,
    marginBottom: 5,
  },
  inputBoxDark: {
    width: responsiveWidth(85),
    color: '#fff',
  },
});
