import {StyleSheet} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const HumanizeContentStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    height: responsiveHeight(100),
  },

  // -------------------- HEADER ----------------------
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(3),
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllBtn: {
    backgroundColor: '#42ccb4',
    paddingHorizontal: responsiveWidth(5),
    paddingVertical: responsiveHeight(1),
    borderRadius: 5,
  },
  viewAllBtnText: {
    color: '#ffffff',
  },

  // -------------------- FORM CONTAINER ----------------------

  formContainer: {
    paddingHorizontal: responsiveWidth(3),
    height: responsiveHeight(72),
    marginBottom: responsiveHeight(2),
  },
  label: {
    fontWeight: '600',
    color: '#1e1e1e',
    position: 'relative',
    top: responsiveHeight(1.1),
    left: responsiveWidth(3),
    zIndex: 1,
    backgroundColor: '#ffffff',
    alignSelf: 'flex-start',
  },
  textAreaInput: {
    borderColor: '#DADADA',
    borderWidth: 1,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: responsiveWidth(4),
  },

  // -------------------- ACTION BUTTONS ----------------------

  actionButtons: {
    height: responsiveHeight(14),
    backgroundColor: '#42ccb4',
    padding: responsiveHeight(2),
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    justifyContent: 'center',
  },

  generateBtn: {
    backgroundColor: '#ffffff',
    borderRadius: 5,
    marginTop: responsiveHeight(3),
  },
  generateBtnText: {
    color: '#42ccb4',
  },



  moreSettings: {
    marginTop: responsiveHeight(2),
    borderRadius: 10,
    paddingHorizontal: responsiveWidth(3),
    backgroundColor: '#EAF9F7'
  },

  moreSettingsContainer: {
    backgroundColor: '#EAF9F7',
    paddingVertical: responsiveHeight(3),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 10
  },

  moreSettingsOptions: {
    width: responsiveWidth(40),
    backgroundColor: '#ffffff',
    borderRadius: 10,
  },

  settingsLabel: {
    fontWeight: '600',
    color: '#1e1e1e',
    paddingBottom: responsiveHeight(1),
    paddingLeft: responsiveWidth(4),
    borderBottomWidth: 1,
    borderColor: '#EAF9F7',
    backgroundColor: '#EAF9F7'
  },
  buttonContainer: {
    paddingTop: responsiveHeight(3)
  },
  setting: {
    borderWidth: 1,
    borderColor: '#DADADA',
    borderRadius: 5

  },

  

  // ------------ DARK MODE --------------

  containerDark: {
    flex: 1,
    backgroundColor: '#181A20',
  },
  viewAllBtnDark: {
    backgroundColor: '#365450',
    paddingHorizontal: responsiveWidth(5),
    paddingVertical: responsiveHeight(1),
    borderRadius: 5,
  },
  descriptionDark: {
    color: '#fff',
  },

  firstBtnDark: {
    width: responsiveWidth(70),
    borderRadius: 7,
    backgroundColor: '#1e1e1e',
    borderWidth: 1,
    borderColor: '#42ccb4',
  },
  firstBtnTextDark: {
    color: '#42ccb4',
  },
  labelDark: {
    fontWeight: '600',
    color: '#fff',
    position: 'relative',
    top: 9,
    left: 10,
    zIndex: 1,
    backgroundColor: '#181A20',
    alignSelf: 'flex-start',
  },
  inputDark: {
    height: responsiveHeight(6),
    borderColor: '#DADADA',
    borderWidth: 1,
    paddingHorizontal: responsiveWidth(4),
    backgroundColor: '#181A20',
    borderRadius: 8,
    color: 'white',
  },
  textAreaInputDark: {
    borderColor: '#DADADA',
    borderWidth: 1,
    backgroundColor: '#181A20',
    borderRadius: 8,
    paddingHorizontal: responsiveWidth(4),
    color: 'white',
  },
  uploadOrDark: {
    fontSize: responsiveFontSize(2),
    textAlign: 'center',
    paddingVertical: responsiveHeight(1.5),
    color: '#42ccb4',
  },
  orContainerDark: {
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#42ccb4',
    borderRadius: 12,
    paddingHorizontal: responsiveWidth(3),
    marginTop: responsiveHeight(2),
    paddingBottom: responsiveHeight(2),
  },
  uploadFileTypeDark: {
    color: '#fff',
    fontSize: responsiveFontSize(1.4),
    textAlign: 'center',
    marginLeft: responsiveWidth(7),
    marginTop: responsiveHeight(1),
  },
  checkboxLabelDark: {
    color: '#fff',
  },

  modalDark: {
    height: responsiveHeight(75),
    width: responsiveWidth(95),
    justifyContent: 'space-between',
    backgroundColor: '#181A20',
    paddingHorizontal: responsiveWidth(5),
    paddingVertical: responsiveHeight(4),
    borderRadius: 20,
    elevation: 5,
    gap: 10,
  },
  modalHeadingDark: {
    fontSize: responsiveFontSize(2),
    color: '#fff',
  },
  fileNameDark: {
    fontSize: 16,
    marginBottom: 5,
    color: '#fff',
  },
  rangeBoxDark: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: responsiveHeight(2),
    backgroundColor: '#42ccb4',
    borderRadius: 7,
    paddingVertical: responsiveHeight(0.5),
  },
  rangeBoxDarkText: {
    color: '#1e1e1e',
    fontWeight: '600',
  },
  closeBtnDark: {
    position: 'absolute',
    top: responsiveHeight(-6.7),
    right: responsiveWidth(-1),
    backgroundColor: '#fff',
    color: '#1e1e1e',
    borderRadius: 100,
    height: responsiveHeight(2.4),
    width: responsiveHeight(2.4),
    textAlign: 'center',
  },
  inputDark: {
    height: responsiveHeight(6.5),
    borderColor: '#DADADA',
    borderWidth: 1,
    marginVertical: responsiveHeight(1),
    paddingHorizontal: responsiveWidth(4),
    backgroundColor: '#365450',
    borderRadius: 8,
    color: '#fff'
  },
  labelDark: {
    fontWeight: '600',
    color: '#ffffff',
    marginTop: responsiveHeight(1),
  },
  textAreaInputDark: {
    borderColor: '#DADADA',
    borderWidth: 1,
    marginVertical: responsiveHeight(1),
    backgroundColor: '#365450',
    borderRadius: 8,
    paddingHorizontal: responsiveWidth(4),
    color: '#fff'
  },
  moreSettingsDark: {
    marginTop: responsiveHeight(2),
    borderRadius: 10,
    paddingHorizontal: responsiveWidth(3),
    backgroundColor: '#365450'
  },
  moreSettingsContainerDark: {
    backgroundColor: '#365450',
    padding: responsiveHeight(3),
    marginVertical: responsiveHeight(1),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 10
  },
  moreSettingsOptionsDark: {
    width: responsiveWidth(40),
    backgroundColor: '#365450',
    borderRadius: 10,
  },
  settingDark: {
    borderWidth: 1,
    borderColor: '#DADADA',
    borderRadius: 5,
    backgroundColor: '#365450',
    color: '#fff'
  },
});
