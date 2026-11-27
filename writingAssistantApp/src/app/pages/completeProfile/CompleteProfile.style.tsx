import {StyleSheet} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const CompleteProfileStyle = StyleSheet.create({
  container: {
    // height: responsiveHeight(100),
    height: '100%',
    backgroundColor: '#ffffff',
    paddingHorizontal: responsiveWidth(3),
    justifyContent: 'space-between',
  },

  //  ----------------- HEADER CONTAINER -------------------
  headerContainer: {
    height: responsiveHeight(8),
    justifyContent: 'center',
  },

  //  ----------------- FORM CONTAINER -------------------

  formContainer: {
    // borderWidth:1,
    gap: responsiveHeight(3),
    height: responsiveHeight(60),
    justifyContent: 'space-between',
  },

  inputContainer: {
    marginBottom: responsiveHeight(2.8),
    // borderWidth:1,
    height: responsiveHeight(20),
    justifyContent: 'space-between',
  },
  inputContainerHeading: {
    fontSize: responsiveFontSize(2.5),
    // borderWidth:1,
    textAlign: 'center',
  },
  inputContainerText: {
    // borderWidth:1,

    textAlign: 'center',
    width: responsiveWidth(80),
    alignSelf: 'center',
  },
  emailInput: {
    borderBottomColor: '#42ccb4',
    borderBottomWidth: 1,
    marginTop: responsiveHeight(2),
    height: responsiveHeight(6),
    width: responsiveWidth(90),
    alignSelf: 'center',
  },

  input: {
    borderBottomColor: '#42ccb4',
    borderBottomWidth: 1,
    marginTop: responsiveHeight(2),
    justifyContent: 'center',
    height: responsiveHeight(6),
    width: responsiveWidth(60),
    alignSelf: 'center',
  },
  inputBox: {
    fontSize: responsiveFontSize(2),
    textAlign: 'center',
  },

  //  ----------------- BUTTON CONTAINER -------------------
  btnContainer: {
    height: responsiveHeight(12),
    // paddingHorizontal: 15,
    justifyContent: 'center',
    // borderWidth:1
    // paddingBottom: responsiveHeight(2),
  },

  continueBtnDisabled: {
    backgroundColor: 'grey',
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
  phoneInputTextDark: {
    fontSize: 16,
    color: '#fff',
  },
  genderDark: {
    color: '#fff',
  },
  dobDark: {
    padding: 10,
    color: '#fff',
  },
});
