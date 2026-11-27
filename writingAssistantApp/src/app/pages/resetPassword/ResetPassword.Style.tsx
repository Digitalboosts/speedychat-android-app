import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';


export const ResetPasswordStyle = StyleSheet.create({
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
  // ------------ BUTTON CONTAINER ------------

  btnContainer: {
    justifyContent: 'center',
    paddingBottom: responsiveHeight(3),
    paddingTop: responsiveHeight(3),
    paddingHorizontal: 15,
  },

  // ------------------- DARK MODE -------------------

  containerDark: {
    height: '100%',
    backgroundColor: '#181A20',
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
