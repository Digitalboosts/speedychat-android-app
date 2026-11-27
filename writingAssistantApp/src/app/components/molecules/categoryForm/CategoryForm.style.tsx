import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export const CategoryFormStyle = StyleSheet.create({
  formContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  form: {
  },
  label: {
    fontWeight: '600',
    color: '#1e1e1e',
    marginTop: responsiveHeight(1),
  },
  input: {
    height: responsiveHeight(6.5),
    borderColor: '#DADADA',
    borderWidth: 1,
    marginVertical: responsiveHeight(1),
    paddingHorizontal: responsiveWidth(4),
    backgroundColor: '#ffffff',
    borderRadius: 8,
  },
  textAreaInput: {
    borderColor: '#DADADA',
    borderWidth: 1,
    marginVertical: responsiveHeight(1),
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: responsiveWidth(4)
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
  }
});
