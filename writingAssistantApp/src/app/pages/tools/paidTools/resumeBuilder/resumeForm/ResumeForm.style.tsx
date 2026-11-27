import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const ResumeFormStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    height: '100%',
  },

  // HEADING
  heading: {
    width: '100%',
    height: responsiveHeight(8),
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(3),
    backgroundColor: '#42ccb4',
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllBtn: {
    backgroundColor: '#ffffff',
    paddingHorizontal: responsiveWidth(5),
    paddingVertical: responsiveHeight(1),
    borderRadius: 5,
  },
  viewAllBtnText: {
    color: '#42ccb4',
  },
  back: {
    color: '#ffffff',
  },
  headingText: {
    color: '#ffffff',
  },

  // CATEGORY CONTAINER
  categoryContainer: {
    height: responsiveHeight(6),
    paddingVertical: responsiveHeight(0.7),
    backgroundColor: '#42ccb4',
  },
  categoryBtnBox: {
    paddingHorizontal: responsiveWidth(3),
  },
  catButton: {
    borderColor: '#ffffff',
  },

  //  FORM CONTAINER

  formContainer: {},

  uploadFileContainer: {
    paddingHorizontal: responsiveWidth(2),
    backgroundColor: '#42ccb4',
    height: responsiveHeight(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  firstBtn: {
    marginVertical: responsiveHeight(1),
    backgroundColor: '#BFEDE6',
    width: responsiveWidth(94),
    borderRadius: 5,
    position: 'absolute',
    bottom: responsiveHeight(-4),
  },
  firstBtnText: {
    color: '#42ccb4',
  },
  closeBtn: {
    borderWidth: 1,
    top: responsiveHeight(0.4),
    left: responsiveWidth(46),
    backgroundColor: '#212121',
    color: '#ffffff',
    borderRadius: 100,
    height: responsiveHeight(2.4),
    width: responsiveHeight(2.4),
    textAlign: 'center',
  },

  uploadFileType: {
    textAlign: 'center',
    lineHeight: responsiveHeight(3),
    marginTop: responsiveHeight(4),
    fontSize: responsiveFontSize(1.4),
  },

  uploadOr: {
    fontSize: responsiveFontSize(1.9),
    textAlign: 'center',
    paddingVertical: responsiveHeight(1.5),
  },

  form: {
    paddingHorizontal: responsiveWidth(3),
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
  backgroundColor: {
    backgroundColor: '#42ccb4',
  },

  addButtonText: {
    backgroundColor: '#DADADA',
    paddingHorizontal: responsiveWidth(3),
    paddingVertical: responsiveHeight(0.2),
    borderRadius: 10,
    fontSize: responsiveFontSize(2.5),
  },
  label: {
    fontWeight: '600',
    color: '#1e1e1e',
    marginTop: responsiveHeight(1),
  },
  inputLabel: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: 5,
  },
  compulsury: {
    color: '#ff0000',
  },
  input: {
    height: responsiveHeight(5.5),
    borderColor: '#DADADA',
    borderBottomWidth: 1,
    fontSize: responsiveFontSize(1.6),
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
    paddingHorizontal: responsiveWidth(4),
    height: responsiveHeight(15.5),
  },
  resumeContainer: {
    height: '100%',
  },
  // BUTTON CONTAINER
  submitBtnContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(3),
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    height: responsiveHeight(12)
  },
  submitBtn: {
    marginVertical: responsiveHeight(1),
    width: responsiveWidth(95),
  },
  submitBtnText: {},

  //-------------------- ACCORDION -----------------

  accrodionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(2),
    paddingVertical: responsiveHeight(2),
  },
  accrodionSection: {
    borderLeftWidth: 4,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderRightWidth: 4,
    marginTop: responsiveHeight(2),
    borderColor: '#BFEDE6',
    borderRadius: 6,
    backgroundColor: '#fff',
  },
  accordionLabel: {
    fontWeight: '600',
    color: '#1e1e1e',
  },
  accordionBody: {
    paddingHorizontal: responsiveWidth(2),
    paddingVertical: responsiveHeight(1.5),
  },

  // ------------------ DARK MODE ----------------
  containerDark: {
    backgroundColor: '#1e1e1e',
    height: '100%',
  },
  headingDark: {
    width: '100%',
    height: responsiveHeight(8),
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(3),
    backgroundColor: '#365450',
    flexDirection: 'row',
    alignItems: 'center',
  },
  firstBtnDark: {
    marginVertical: responsiveHeight(1),
    width: responsiveWidth(94),
    borderRadius: 5,
    position: 'absolute',
    bottom: responsiveHeight(-4),
    borderWidth: 1,
    backgroundColor: '#1e1e1e',
    borderColor: '#365450',
  },
  categoryContainerDark: {
    height: responsiveHeight(6),
    paddingVertical: responsiveHeight(0.7),
    backgroundColor: '#365450',
  },
  uploadFileContainerDark: {
    paddingHorizontal: responsiveWidth(2),
    backgroundColor: '#365450',
    height: responsiveHeight(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  formContainerDark: {
    backgroundColor: '#1e1e1e',
  },
  uploadFileTypeDark: {
    textAlign: 'center',
    lineHeight: responsiveHeight(3),
    marginTop: responsiveHeight(4),
    fontSize: responsiveFontSize(1.4),
    color: '#fff',
  },
  uploadOrDark: {
    fontSize: responsiveFontSize(1.9),
    textAlign: 'center',
    paddingVertical: responsiveHeight(1.5),
    color: '#fff',
  },
  accrodionHeadDark: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(2),
    paddingVertical: responsiveHeight(2),
    backgroundColor: '#1e1e1e',
  },
  accordionLabelDark: {
    fontWeight: '600',
    color: '#fff',
  },
  accordionBodyDark: {
    backgroundColor: '#1e1e1e',
    paddingHorizontal: responsiveWidth(2),
    paddingVertical: responsiveHeight(1.5),
  },
  inputDark: {
    height: responsiveHeight(5.5),
    borderColor: '#DADADA',
    borderBottomWidth: 1,
    fontSize: responsiveFontSize(1.6),
    marginVertical: responsiveHeight(1),
    paddingHorizontal: responsiveWidth(4),
    backgroundColor: '#1e1e1e',
    borderRadius: 8,
    color: '#fff'
  },
  textAreaInputDark: {
    borderColor: '#DADADA',
    borderWidth: 1,
    marginVertical: responsiveHeight(1),
    backgroundColor: '#1e1e1e',
    borderRadius: 8,
    paddingHorizontal: responsiveWidth(4),
    height: responsiveHeight(15.5),
    color: '#fff'

  },
  addButtonDark: {
    borderWidth: 1,
    alignItems: 'flex-end',
    padding: 2,
    borderRadius: 10,
    borderColor: '#365450',
  },
  backgroundColorDark: {
    backgroundColor: '#365450',
  },
  submitBtnContainerDark: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(3),
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#1e1e1e',
    height: responsiveHeight(12)
  },
  disclaimerTextDark: {
    width: responsiveWidth(95),
    color: "#365450"
  },
  viewAllBtnTextDark: {
    color: '#365450',
  },
});
