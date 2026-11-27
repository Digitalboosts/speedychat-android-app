import { StyleSheet } from 'react-native';
import {
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const CategoryButtonStyle = StyleSheet.create({
  button: {
    borderWidth: 1,
    borderColor: '#42ccb4',
    borderRadius: 20,
    paddingHorizontal: responsiveWidth(4),
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#42ccb4',
    fontSize: responsiveFontSize(1.5)
  },
});
