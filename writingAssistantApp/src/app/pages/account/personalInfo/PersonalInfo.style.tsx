import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const PersonalInfoStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: responsiveWidth(3),
  },
  editBtn: {
    top: -28,
    right: -30,
    backgroundColor: '#42ccb4',
    padding: responsiveWidth(1),
    borderRadius: 5,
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
  imgContainer: {
    height: responsiveHeight(10),
    width: responsiveHeight(10),
    paddingVertical: 0,
  },
  imgContainer2: {
    height: responsiveHeight(10),
    width: responsiveHeight(10),
    alignItems: 'flex-start',
  },
  profileDetail: {
    width: responsiveWidth(90),
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveWidth(5),
  },
  profilePic: {
    height: responsiveHeight(10),
    width: responsiveHeight(10),
    borderRadius: 50,
    marginRight: responsiveWidth(5),
    borderWidth: 1,
    borderColor: 'grey',
  },
  userDetail: {
    gap: responsiveHeight(1),
    marginLeft: responsiveWidth(3),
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

  formContainer: {
    flex: 1,
    marginVertical: responsiveHeight(2),
    justifyContent: 'space-between',
  },

  inputContainer: {
    height: responsiveHeight(9.5),
    justifyContent: 'space-between',
    marginBottom: responsiveHeight(2.8),
  },
  labelText: {
    fontWeight: 'bold',
    color: '#212121',
    marginLeft: 4,
    marginBottom: 5,
  },
  input: {
    borderBottomColor: '#42ccb4',
    borderBottomWidth: 1,
    justifyContent: 'center',
    height: responsiveHeight(6),
  },
  phoneInput: {},
  phoneInputText: {
    fontSize: 16,
  },

  gender: {},
  genderInput: {
    borderBottomColor: '#42ccb4',
    borderWidth: 1,
    borderTopColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },

  dob: {
    padding: 10,
    borderBottomColor: '#42ccb4',
    borderBottomWidth: 1,
  },

  btnContainer: {
    paddingHorizontal: responsiveWidth(2),
    justifyContent: 'center',
    paddingBottom: responsiveHeight(3),
    paddingTop: responsiveHeight(2)
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    backgroundColor: '#181A20',
    flex: 1,
    paddingHorizontal: responsiveWidth(3),
  },
  nameDark: {
    fontSize: responsiveFontSize(2.2),
    fontWeight: '600',
    color: '#ffffff',
  },
  inputDark: {
    borderBottomColor: '#365450',
    borderBottomWidth: 1,
    justifyContent: 'center',
    height: responsiveHeight(6),
  },
  emailDark: {
    color: '#ffffff',
  },
  labelTextDark: {
    fontWeight: 'bold',
    color: '#ffffff',
    marginLeft: 4,
    marginBottom: 5,
  },
  phoneInputTextDark: {
    fontSize: 16,
    color: '#fff',
  },
  genderInputDark: {
    borderBottomColor: '#365450',
    borderWidth: 1,
    borderTopColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  genderDark: {
    color: '#fff',
  },
  dobDark: {
    padding: 10,
    borderBottomColor: '#365450',
    borderBottomWidth: 1,
    color: '#fff'
  },
  dobTextDark: {
    color: '#fff',
  },
  cityTextDark: {
    color: '#fff',
  },
});
