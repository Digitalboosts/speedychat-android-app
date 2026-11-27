import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const PPTGeneratorStyle = StyleSheet.create({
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
    marginBottom:responsiveHeight(2)
  },
  uploadBtnContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  input: {
    height: responsiveHeight(6),
    borderColor: '#DADADA',
    borderWidth: 1,
    paddingHorizontal: responsiveWidth(4),
    backgroundColor: '#ffffff',
    borderRadius: 8,
  },
  textAreaInput: {
    borderColor: '#DADADA',
    borderWidth: 1,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: responsiveWidth(4),
  },
  firstBtn: {
    width: responsiveWidth(70),
    borderRadius: 7,
    backgroundColor: '#BFEDE6',
  },
  firstBtnText: {
    color: '#42ccb4',
  },
  pdfActions:{},
  orContainer: {
    borderStyle: 'dashed',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: responsiveWidth(3),
    marginTop: responsiveHeight(2),
    paddingBottom: responsiveHeight(2),
  },

  uploadFileType: {
    fontSize: responsiveFontSize(1.4),
    textAlign: 'center',
    marginLeft: responsiveWidth(7),
    marginTop: responsiveHeight(1),
  },

  uploadImage: {
    width: responsiveWidth(15),
    height: responsiveHeight(7),
  },
  uploadPdf: {
    width: responsiveWidth(11),
    height: responsiveHeight(6),
    borderRadius: 5,
    marginRight: responsiveWidth(6),
    borderWidth: 1,
    objectFit: 'contain',
  },

  expandBtn: {
    position: 'absolute',
    top: responsiveHeight(-4),
    left: responsiveWidth(4),
  },
  closeIcon: {
    fontSize: responsiveFontSize(2),
  },
  closeBtn: {
    position: 'absolute',
    top: responsiveHeight(-6.7),
    right: responsiveWidth(-1),
    backgroundColor: '#212121',
    color: '#ffffff',
    borderRadius: 100,
    height: responsiveHeight(2.4),
    width: responsiveHeight(2.4),
    textAlign: 'center',
  },

  uploadOr: {
    fontSize: responsiveFontSize(1.8),
    textAlign: 'center',
    paddingVertical: responsiveHeight(1.5),
  },

  rangeBox: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: responsiveHeight(2),
    backgroundColor: '#42ccb4',
    borderRadius: 7,
    paddingVertical: responsiveHeight(0.5),
  },
  rangeBoxText: {
    marginTop:5,
    color: 'grey',
    fontWeight: '600'
  },

  // uriToUrl != '' ? (
  //   <OpenWithPreviewer pdfUrl={uriToUrl} fileName="Demo" />
  // )

  // -------------------- ACTION BUTTONS ----------------------

  actionButtons: {
    height: responsiveHeight(24),
    backgroundColor: '#42ccb4',
    padding: responsiveHeight(2),
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    justifyContent: 'center',
  },

  chooseTempContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chooseImage: {
    borderWidth: 1,
    borderColor: '#ffffff',
    height: responsiveHeight(6),
    width: responsiveWidth(20),
    borderRadius: 5,
  },
  chooseButon: {
    borderWidth: 1,
    borderColor: '#ffffff',
    width: responsiveWidth(70),
    paddingVertical: responsiveHeight(1.7),
    paddingHorizontal: responsiveWidth(3),
    borderRadius: 5,
    
  },
  chooseButonText: {
    color: '#ffffff',
  },

  generateBtn: {
    backgroundColor: '#ffffff',
    borderRadius: 5,
    marginTop: responsiveHeight(3),
  },
  generateBtnDark:{
    // backgroundColor: '#ffffff',
    borderRadius: 5,
    marginTop: responsiveHeight(3),
  },
  generateBtnText: {
    color: '#42ccb4',
  },

  // MODAL

  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  blurView: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  modal: {
    height: responsiveHeight(75),
    width: responsiveWidth(95),
    justifyContent: 'space-between',
    backgroundColor: 'white',
    paddingHorizontal: responsiveWidth(5),
    paddingVertical: responsiveHeight(4),
    borderRadius: 20,
    elevation: 5,
    gap: 10,
  },
  modalHeadingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  crossIcon: {
    fontSize: 24,
    alignItems: 'flex-end',
  },
  crossIconDark: {
    color: '#fff',
    fontSize: 24,
  },
  modalHeading: {
    fontSize: responsiveFontSize(2),
  },
  fileCard: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 7,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  fileName: {
    fontSize: 16,
    marginBottom: 5,
  },
  templateImage: {
    height: responsiveHeight(8),
    width: responsiveWidth(26),
    borderWidth: 1,
    borderColor: '#81E3C4',
    objectFit: 'cover',
    borderRadius: 5,
    overflow: 'hidden',
  },


  // ------------ DARK MODE --------------

  containerDark: {
    // flex:1,
    backgroundColor: '#181A20',
  },

  headingDark: {
    // borderWidth:1,
    height: responsiveHeight(8),
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(3),
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllBtnDark: {
    backgroundColor: '#365450',
    // paddingHorizontal: responsiveWidth(5),
    // paddingVertical: responsiveHeight(1),
    // borderRadius: 5,
  },
  descriptionDark: {
    color: '#fff',
  },
  description:{},
  form:{},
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
    color: '#fff',
    backgroundColor: '#181A20',
    fontWeight: '600',
    position: 'relative',
    top: responsiveHeight(1.1),
    left: responsiveWidth(3),
    zIndex: 1,
    alignSelf: 'flex-start',
    // alignSelf: 'flex-start',
  },
  inputDark: {
    // height: responsiveHeight(6),
    borderColor: '#DADADA',
    borderWidth: 1,
    // paddingHorizontal: responsiveWidth(4),
    backgroundColor: '#181A20',
    borderRadius: 8,
    color: 'white',
  },
  textAreaInputDark: {
    borderColor: '#DADADA',
    borderWidth: 1,
    backgroundColor: '#181A20',
    // borderRadius: 8,
    // paddingHorizontal: responsiveWidth(4),
    color:'white'
  },
  uploadOrDark: {
    // fontSize: responsiveFontSize(2),
    // textAlign: 'center',
    // paddingVertical: responsiveHeight(1.5),
    color: '#42ccb4',
  },
  orContainerDark: {
    // borderStyle: 'dashed',
    // borderWidth: 1,
    borderColor: '#42ccb4',
    // borderRadius: 12,
    // paddingHorizontal: responsiveWidth(3),
    // marginTop: responsiveHeight(2),
    // paddingBottom: responsiveHeight(2),
  },
  uploadFileTypeDark: {
    color: '#fff',
    // fontSize: responsiveFontSize(1.4),
    // textAlign: 'center',
    // marginLeft: responsiveWidth(7),
    // marginTop: responsiveHeight(1),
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
    // justifyContent: 'center',
    // alignItems: 'center',
    // marginTop: responsiveHeight(2),
    backgroundColor: '#42ccb4',
    // borderRadius: 7,
    // paddingVertical: responsiveHeight(0.5),
  },
  rangeBoxDarkText: {
    color: 'grey',
    fontWeight: '600'
  },
  closeBtnDark: {
    // position: 'absolute',
    // top: responsiveHeight(-6.7),
    // right: responsiveWidth(-1),
    backgroundColor: '#fff',
    color: '#1e1e1e',
    // borderRadius: 100,
    // height: responsiveHeight(2.4),
    // width: responsiveHeight(2.4),
    // textAlign: 'center',
  }
});
