import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import { StyleSheet } from 'react-native';

export const SplitPdfStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    height: responsiveHeight(100),
  },
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(3),
  },
  modalHeader: {
    paddingHorizontal: responsiveWidth(3),
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveWidth(3),
    marginTop: responsiveHeight(2),
  },
  pdf: {
    width: responsiveWidth(100),
    height: responsiveHeight(77),
  },
  pdfContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(2),
  },
  rangeText: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
  },
  rangeTextContainer: {
    justifyContent: 'center',
    width: '100%',
    paddingVertical: responsiveWidth(2),
  },
  pdfContainerBox: {
    flexDirection: 'row',
    borderWidth: 1,
    borderStyle: 'dashed',
    padding: responsiveWidth(2),
    width: '100%',
    justifyContent: 'space-between',
  },
  pdfContainerBoxes: {
    flexDirection: 'row',
    borderWidth: 1,
    borderStyle: 'dashed',
    padding: responsiveWidth(2),
    width: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: '25%',
  },

  pdfRow: {
    width: '49%',
    borderWidth: 0,
    paddingHorizontal: responsiveWidth(2),
    paddingVertical: responsiveHeight(2),
    elevation: 4,
  },
  pdfRows: {
    width: '100%',
    borderWidth: 0,
    paddingHorizontal: responsiveWidth(2),
    paddingVertical: responsiveHeight(2),
    elevation: 4,
  },
  setting: {},
  settingIcon: {
    fontSize: 16,
    verticalAlign: 'middle',
  },
  singlePdf: {
    width: '100%',
    height: responsiveHeight(25),
  },
  pageNumber: {
    color: '#42ccb4',
    fontSize: responsiveFontSize(2),
    textAlign: 'center',
    fontWeight: 'bold',
  },

  borderSection: {
    paddingVertical: responsiveHeight(2),
    paddingHorizontal: responsiveWidth(3),
    height: responsiveHeight(20),
    flex: 1,
    flexDirection: 'row',
    gap: 50,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    backgroundColor: '#ffffff',

  },
  headingText: {
    fontSize: responsiveFontSize(2.5),
    color: '#1e1e1e',
  },
  removeButton: {
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  closeIcon: {
    fontSize: 20,
    color: 'black',
    verticalAlign: 'middle',
  },

  removeIcon: {
    fontSize: 24,
    color: 'black',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    width: responsiveWidth(96),
    alignSelf: 'center',
    maxHeight: responsiveHeight(80),
    flexGrow: 1,
    marginTop: responsiveHeight(3),
    paddingHorizontal: responsiveWidth(3),
  },
  addButton: {
    padding: responsiveHeight(1.8),
    borderRadius: 8,
    marginVertical: 20,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#42ccb4',
    width: '100%',
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  titleTop: {
    position: 'absolute',
    top: 6,
    left: 10,
  },
  rangeTitle: {
    fontSize: responsiveFontSize(2),
    color: '#000000',
    fontWeight: 'bold',
  },
  pageRangeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: responsiveHeight(1),

    borderWidth: 1,
    borderRadius: 8,
    overflow: 'hidden',
    width: '100%',
  },
  pageRangeContainerTo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: responsiveHeight(1),
    borderWidth: 1,
    borderRadius: 8,
    overflow: 'hidden',
    width: '100%',
  },
  pageInput: {
    borderWidth: 0.5,
    paddingHorizontal: responsiveWidth(2),
    flex: 1,
  },
  fromPage: {
    fontSize: responsiveFontSize(2),
    color: '#000000',
    fontWeight: '500',
    width: '40%',
    textAlign: 'center',
  },
  submitButton: {
    width: responsiveWidth(90),
    backgroundColor: '#42ccb4',
    padding: responsiveHeight(1.8),
    borderRadius: 8,
    alignSelf: 'center',
    marginVertical: 20,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: 'bold',
  },

  rengePdfContainer: {
    borderWidth: 0.5,
    borderStyle: 'dotted',
    borderRadius: 7,
    paddingHorizontal: responsiveWidth(2),
    paddingVertical: responsiveHeight(1),
    marginBottom: responsiveHeight(2),
  },

  buttonContainer: {
    paddingHorizontal: responsiveHeight(2),
    marginBottom: responsiveHeight(2),
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: responsiveWidth(100),
  },
  configBtn: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#42ccb4',
    borderRadius: 10,
    width: responsiveWidth(43),
  },
  configBtnText: {
    color: '#42ccb4',
  },
  splitBtn: {
    borderRadius: 10,
    width: responsiveWidth(43),
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    flex: 1,
    backgroundColor: '#181A20',
    height: responsiveHeight(100),
  },
  rangeTextDark: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  pdfContainerBoxDark: {
    flexDirection: 'row',
    borderWidth: 1,
    borderStyle: 'dashed',
    padding: responsiveWidth(2),
    width: '100%',
    justifyContent: 'space-between',
  },
  pdfContainerBoxesDark: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#fff',
    borderStyle: 'dashed',
    padding: responsiveWidth(2),
    width: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: '25%',
  },
  modalContainerDark: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    backgroundColor: '#1e1e1e',
  },

  modalContentDark: {
    backgroundColor: '#1e1e1e',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    width: responsiveWidth(96),
    alignSelf: 'center',
    maxHeight: responsiveHeight(80),
    flexGrow: 1,
    marginTop: responsiveHeight(3),
    paddingHorizontal: responsiveWidth(3),
  },

  configBtnDark: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#42ccb4',
    borderRadius: 10,
    width: responsiveWidth(43),
  },
  configBtnTextDark: {
    color: '#42ccb4',
  },
  splitBtnDark: {
    borderRadius: 10,
    width: responsiveWidth(45),
  },
  rangeTitleDark: {
    fontSize: responsiveFontSize(2),
    color: '#fff',
    fontWeight: 'bold',
  },
  fromPageDark: {
    fontSize: responsiveFontSize(2),
    color: '#fff',
    fontWeight: '500',
    width: '40%',
    textAlign: 'center',
  },
  pageInputDark: {
    borderWidth: 0.5,
    paddingHorizontal: responsiveWidth(2),
    flex: 1,
    color: '#fff',
  },
  pageRangeContainerDark: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: responsiveHeight(1),

    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    width: '100%',
  },
  pageRangeContainerToDark: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: responsiveHeight(1),
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    width: '100%',
  },
  submitButtonTextDark: {
    color: '#1e1e1e',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  addButtonDark: {
    padding: responsiveHeight(1.8),
    borderRadius: 8,
    marginVertical: 20,
    alignSelf: 'center',
    backgroundColor: '#365450',
    width: '100%',
  },
  addButtonTextDark: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#42ccb4',
  },
  closeIconDark: {
    fontSize: 20,
    color: 'white',
  },
  headingTextDark: {
    fontSize: responsiveFontSize(2.5),
    color: '#fff'
  }
});
