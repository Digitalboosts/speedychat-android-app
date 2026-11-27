import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const ResumeReviewStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    flex: 1,
  },
  heading: {
    height: responsiveHeight(8),
    paddingHorizontal: responsiveWidth(3),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  // -----------------------------------
  sectionTitle: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    marginVertical: responsiveHeight(2),
    color: '#1e1e1e',
  },

  // -----------------------------------

  //   FORMDATA REVIEW CONTAINER

  formDataContainer: {
    paddingHorizontal: responsiveWidth(3),
  },

  photoContainer: {
    paddingHorizontal: responsiveWidth(3),
    alignItems: 'center',
  },
  photo: {
    width: responsiveHeight(25),
    height: responsiveHeight(25),
    resizeMode: 'cover',
  },

  row: {
    borderBottomWidth: 1,
    borderBottomColor: '#81E3C4',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: responsiveHeight(1),
  },
  rowLeft: {
    alignItems: 'flex-start',
    gap: responsiveWidth(1),
    width: responsiveWidth(75),
  },
  rowLeftTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  inputBoxContainer: {
    alignItems: 'center',
    marginBottom: responsiveHeight(2.3),
    borderColor: '#DADADA',
    borderWidth: 1,
    borderRadius: 8,
  },
  inputBoxBottom: {
    flexDirection: 'row',
    marginBottom: 6,
    marginTop: -8,
  },
  label: {
    position: 'relative',
    top: responsiveHeight(-1.3),
    left: responsiveWidth(3),
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
    paddingLeft: 2,
    paddingRight: 2,
    color: '#1e1e1e',
    fontWeight: '800',
  },

  paddingBottom: {
    paddingBottom: responsiveHeight(2),
  },
  textAreaInput: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingRight: responsiveWidth(4),
    flex: 1,
    height: responsiveHeight(5),
  },
  summaryTextAreaInput: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: responsiveWidth(4),
    flex: 1,
    height: responsiveHeight(15),
  },
  descriptionTextAreaInput: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: responsiveWidth(4),
    flex: 1,
    height: responsiveHeight(10),
  },
  key: {
    fontWeight: 'bold',
    color: '#212121',
    fontSize: responsiveFontSize(1.8),
  },
  value: {
    marginLeft: responsiveWidth(2),
  },
  rowRight: {
    width: responsiveWidth(9),
    textAlign: 'center',
  },
  btnContainer: {
    height: responsiveHeight(20),
    backgroundColor: '#EAF9F7',
    justifyContent: 'space-evenly',
    paddingHorizontal: responsiveWidth(3),
  },
  resumePhotoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  resumePhoto: {
    height: responsiveHeight(8),
    width: responsiveWidth(16),
    borderRadius: 10,
  },
  resumePhotoBtn: {
    width: responsiveWidth(75),
    borderRadius: 10,
    backgroundColor: '#ffffff',
    borderWidth: 0.5,
    borderColor: '#42ccb4',
  },
  resumePhotoBtnText: {
    color: '#42ccb4',
  },
  subSectionTitle: {
    fontSize: responsiveFontSize(2.4),
    fontWeight: 'bold',
    marginVertical: responsiveHeight(2),
    color: '#1e1e1e',
  },
  textAreaInputDisabled: {
    flex: 1,
    borderColor: '#cccccc',
    borderRadius: 5,
    padding: 10,
    height: responsiveHeight(5),
  },

  addRemoveButton: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 8,
  },
  addButton: {
    borderWidth: 1,
    alignItems: 'flex-end',
    padding: 2,
    borderRadius: 10,
    borderColor: '#42ccb4',
  },

  // ------------ DARK MODE ---------------
  containerDark: {
    backgroundColor: '#1e1e1e',
    flex: 1,
  },
  subSectionTitleDark: {
    fontSize: responsiveFontSize(2.4),
    fontWeight: 'bold',
    marginVertical: responsiveHeight(2),
    color: '#fff',
  },
  labelDark: {
    position: 'relative',
    top: responsiveHeight(-1.3),
    left: responsiveWidth(3),
    backgroundColor: '#1e1e1e',
    alignSelf: 'flex-start',
    paddingLeft: 2,
    paddingRight: 2,
    color: '#fff',
    fontWeight: '800',
  },
  textAreaInputDisabledDark: {
    flex: 1,
    borderRadius: 5,
    padding: 10,
    height: responsiveHeight(5),
  },
  textAreaInputDark: {
    backgroundColor: '#1e1e1e',
    borderRadius: 8,
    paddingRight: responsiveWidth(4),
    flex: 1,
    height: responsiveHeight(5),
    color: '#fff'

  },
  summaryTextAreaInputDark: {
    backgroundColor: '#1e1e1e',
    borderRadius: 8,
    paddingHorizontal: responsiveWidth(4),
    flex: 1,
    height: responsiveHeight(20),
    color: '#fff'
  },
  descriptionTextAreaInputDark: {
    backgroundColor: '#1e1e1e',
    borderRadius: 8,
    paddingHorizontal: responsiveWidth(4),
    flex: 1,
    height: responsiveHeight(15),
    color: '#fff'
  },
  sectionTitleDark: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    marginVertical: responsiveHeight(2),
    color: '#fff',
  },
  resumePhotoBtnDark: {
    width: responsiveWidth(75),
    borderRadius: 10,
    backgroundColor: '#1e1e1e',
    borderWidth: 0.5,
    borderColor: '#42ccb4',
  },
  resumePhotoBtnTextDark: {
    color: '#fff',
  },
  addButtonDark: {
    borderWidth: 1,
    alignItems: 'flex-end',
    padding: 2,
    borderRadius: 10,
    borderColor: '#365450',
  },
});
