import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const UploadFileStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    height: '100%',
  },
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(3),
    backgroundColor: '#42ccb4',
  },
  scrollUpload: {
    height: responsiveHeight(92),
  },
  // UPLOAD

  upload: {
    height: responsiveHeight(92),
  },
  uploadTop: {
    height: responsiveHeight(32),
    backgroundColor: '#42ccb4',
    alignItems: 'center',
    gap: responsiveWidth(5),
  },
  uploadImage: {
    width: responsiveWidth(25),
    height: responsiveHeight(12),
  },
  toolDetails: {
    alignItems: 'center',
  },
  toolHeading: {
    color: '#ffffff',
    fontSize: responsiveFontSize(3.5),
    marginBottom: responsiveHeight(1),
    fontWeight: '600',
  },
  toolDesc: {
    color: '#ffffff',
    textAlign: 'center',
    width: responsiveWidth(85),
    lineHeight: responsiveHeight(2.5),
  },
  uploadBottom: {
    height: responsiveHeight(58),
    paddingVertical: responsiveHeight(2),
  },
  wordCountUploadBottom: {
    height: responsiveHeight(58),
    paddingTop: responsiveHeight(2),
  },
  uploadFileType: {
    textAlign: 'center',
    lineHeight: 22,
    top: responsiveHeight(-4),
    fontSize: responsiveFontSize(1.4),
  },
  uploadContainer: {
    alignItems: 'center',
    flex: 1,
  },
  input: {
    height: responsiveHeight(5),
    width: responsiveWidth(95),
    borderWidth: 1, // Add this line
    marginVertical: responsiveHeight(1),
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: responsiveWidth(4),
    borderColor: '#DADADA',
  },
  label: {
    fontWeight: '600',
    color: '#1e1e1e',
    position: 'relative',
    top: responsiveHeight(1),
    left: responsiveWidth(5),
    zIndex: 1,
    backgroundColor: '#ffffff',
    alignSelf: 'flex-start',
  },
  textAreaInput: {
    width: responsiveWidth(95),
    borderWidth: 1, // Add this line
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: responsiveWidth(4),
    borderColor: '#DADADA',
  },
  wcTextAreaInput: {
    height: responsiveHeight(40),
    width: responsiveWidth(95),
    borderWidth: 1, // Add this line
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: responsiveWidth(4),
    borderColor: '#DADADA',
  },
  unlockPdfInputBox:{
    paddingVertical: responsiveHeight(1.7),
    width: responsiveWidth(94),
    borderWidth: 1, // Add this line
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: responsiveWidth(4),
    borderColor: '#DADADA',
    marginVertical: responsiveHeight(1),
  },
  generateBtn: {
    marginTop: responsiveHeight(2),
    width: responsiveWidth(94),
  },
  generateBtnText: {},
  wordCountTextContainer: {
    backgroundColor: '#42ccb4',
    width: responsiveWidth(100),
    padding: responsiveHeight(2),
    marginTop: responsiveHeight(2),
    position: 'absolute',
    bottom: 0,
  },
  wordCountText: {
    fontSize: responsiveFontSize(2),
    color: '#ffffff',
    textAlign: 'center',
  },
  uploadButton: {
    alignItems: 'center',
  },
  firstBtn: {
    backgroundColor: '#BFEDE6',
    position: 'relative',
    top: responsiveHeight(-5.4),
    width: responsiveWidth(60),
    borderRadius: 7,
  },
  secondBtn: {
    backgroundColor: '#BFEDE6',
    position: 'relative',
    top: responsiveHeight(-4.5),
    width: responsiveWidth(60),
    borderRadius: 7,
  },
  firstBtnText: {
    color: '#42ccb4',
  },

  // BARCODE SCANNER
  barcodeResContainer: {
    backgroundColor: '#42ccb4',
    borderRadius: 10,
    padding: responsiveHeight(2),
    width: responsiveWidth(94),
  },
  barcodeResText: {
    color: '#ffffff',
    fontWeight: '600',
    marginTop: responsiveHeight(1),
  },
  uploadBarcodeBtn: {
    backgroundColor: '#BFEDE6',
    position: 'relative',
    top: responsiveHeight(-5.4),
    width: responsiveWidth(30),
    borderRadius: 7,
  },

  proceedBtn:{
    backgroundColor: '#BFEDE6',
    position: 'relative',
    top: responsiveHeight(1),
    width: responsiveWidth(94),
    borderRadius: 7,
  },
  infoText: {
    fontSize: 16,
    color: "#444",
    textAlign: "center",
    marginBottom: 10,
  },
  uploadAnotherBtn:{
    backgroundColor: '#42ccb4',
    position: 'relative',
    width: responsiveWidth(94),
    borderRadius: 7,
    top: responsiveHeight(3),
    
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    height: '100%',
    backgroundColor: '#181A20',
  },
  headingDark: {
    height: responsiveHeight(8),
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(3),
    backgroundColor: '#365450',
  },
  uploadTopDark: {
    backgroundColor: '#365450',
    height: responsiveHeight(32),
    alignItems: 'center',
    gap: responsiveWidth(5),
  },
  uploadFileTypeDark: {
    textAlign: 'center',
    lineHeight: 22,
    top: responsiveHeight(-4),
    color: '#ffffff',
    fontSize: responsiveFontSize(1.4),
  },
  labelDark: {
    fontWeight: '600',
    color: '#ffffff',
    position: 'relative',
    top: responsiveHeight(1),
    left: responsiveWidth(5),
    zIndex: 1,
    backgroundColor: '#181A20',
    alignSelf: 'flex-start',
  },
  textAreaInputDark: {
    height: responsiveHeight(42.8),
    width: responsiveWidth(95),
    borderWidth: 1, // Add this line
    backgroundColor: '#181A20',
    borderRadius: 8,
    padding: responsiveWidth(4),
    borderColor: '#365450',
    color: '#ffffff',
  },
  wcTextAreaInputDark: {
    height: responsiveHeight(40),
    width: responsiveWidth(95),
    borderWidth: 1, // Add this line
    borderRadius: 8,
    padding: responsiveWidth(4),
    borderColor: '#365450',
    color: '#FFFFFF',
  },
  unlockPdfInputBoxDark:{
    paddingVertical: responsiveHeight(1.7),
    width: responsiveWidth(94),
    borderWidth: 1, // Add this line
    borderRadius: 10,
    paddingHorizontal: responsiveWidth(4),
    marginVertical: responsiveHeight(1),
    borderColor: '#365450',
    color: '#FFFFFF',
  },
  firstBtnDark: {
    // backgroundColor: '#BFEDE6',
    position: 'relative',
    top: responsiveHeight(-5.4),
    width: responsiveWidth(60),
    borderRadius: 7,
    backgroundColor: '#1e1e1e',
    borderWidth: 1,
    borderColor: '#365450',
  },
  firstBtnTextDark: {
    color: '#42ccb4',
  },
  uploadBarcodeBtnDark: {
    backgroundColor: '#1e1e1e',
    position: 'relative',
    top: responsiveHeight(-5.4),
    width: responsiveWidth(30),
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#365450',
  },
  infoTextDark: {
    fontSize: 16,
    color: "#ccc",
    textAlign: "center",
    marginBottom: 10,
  },
  proceedBtnDark:{
    backgroundColor: '#365450',
    position: 'relative',
    top: responsiveHeight(1),
    width: responsiveWidth(94),
    borderRadius: 7,
  },
  uploadAnotherBtnDark:{
    backgroundColor: '#42ccb4',
    position: 'relative',
    width: responsiveWidth(94),
    borderRadius: 7,
    top: responsiveHeight(3),
    
  },
  uploadAnotherBtnTextDark:{
    color: '#181A20',
  }
});
