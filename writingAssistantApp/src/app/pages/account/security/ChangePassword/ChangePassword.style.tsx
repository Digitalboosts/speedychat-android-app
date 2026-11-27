import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export const ChangePasswordStyle = StyleSheet.create({
  container: {
    height: '100%',
    backgroundColor: '#ffffff',
  },
  loginContainer: {
    flex: 1,
    paddingHorizontal: 15,
  },
  headerContainer: {},
  formContainer: {
    gap: responsiveHeight(3),
    paddingVertical: responsiveHeight(3.5),
  },

  inputContainer: {},
  inputBox: {
    width: responsiveWidth(85),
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
    marginBottom: responsiveHeight(3),
  },
  // ------------ BUTTON CONTAINER ------------

  btnContainer: {
    justifyContent: 'center',
    paddingBottom: responsiveHeight(3),
    paddingTop: responsiveHeight(3),
    paddingHorizontal: 15,
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    backgroundColor: '#181A20',
    height: responsiveHeight(100),
  },
  inputBoxDark: {
    width: responsiveWidth(85),
    color: '#fff',
  },
  labelTextDark: {
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 4,
    marginBottom: 5,
  },
});
