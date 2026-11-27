import {StyleSheet} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const SummarizerStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    // height: '100%',
    flex:1
  },
  heading: {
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

  // UPLOAD

  upload: {
    // borderWidth:1,
    // borderColor:"red",
    height: responsiveHeight(92),
    marginTop: responsiveHeight(-1),
  },
  uploadTop: {
    // borderWidth:1,
    height: responsiveHeight(30),
    backgroundColor: '#42ccb4',
    alignItems: 'center',
    gap: responsiveWidth(5),
  },
  uploadImage: {
    width: responsiveWidth(20),
    height: responsiveHeight(12),
  },
  uploadPdf: {
    width: responsiveWidth(18),
    height: responsiveHeight(12),
    borderRadius: 5,
    marginTop: 1,
  },
  pdfActions: {
    position: 'absolute',
  },
  expandBtn: {
    position: 'absolute',
    top: responsiveHeight(5),
    right: responsiveWidth(-1.5),
    zIndex: 99999,
  },
  closeBtn: {
    zIndex: 99999,
    position: 'absolute',
    top: responsiveHeight(-1),
    right: responsiveWidth(-10.5),
    backgroundColor: '#212121',
    color: '#ffffff',
    borderRadius: 100,
    height: responsiveHeight(1.8),
    width: responsiveHeight(1.8),
    textAlign: 'center',
    fontSize: responsiveFontSize(1.2),
    marginTop: responsiveHeight(1),

    // padding:responsiveHeight(1)
  },
  toolDetails: {
    alignItems: 'center',
  },
  toolHeading: {
    color: '#ffffff',
    fontSize: responsiveFontSize(3.5),
    fontWeight: '600',
  },
  toolDesc: {
    color: '#ffffff',
    textAlign: 'center',
    width: responsiveWidth(80),
  },

  // UPLOAD BOTTOM
  uploadBottom: {
    // borderWidth:1,
    borderColor: 'red',
    // height: responsiveHeight(60),
    paddingHorizontal: responsiveWidth(3),
    // justifyContent:'space-evenly'
  },
  uploadFileType: {
    fontSize: responsiveFontSize(1.4),
    textAlign: 'center',
  },
  uploadContainer: {
    alignItems: 'center',
  },

  // label: {
  //   fontWeight: '600',
  //   color: '#1e1e1e',
  //   marginTop: responsiveHeight(1),
  // },
  input: {
    height: responsiveHeight(6.5),
    borderColor: '#DADADA',
    marginVertical: responsiveHeight(1),
    paddingHorizontal: responsiveWidth(4),
    backgroundColor: '#ffffff',
    borderRadius: 8,
  },

  uploadOr: {
    fontSize: responsiveFontSize(1.9),
    textAlign: 'center',
    paddingVertical: responsiveHeight(1.5),
  },

  label: {
    fontWeight: '600',
    color: '#1e1e1e',
    position: 'relative',
    top: responsiveHeight(2),
    left: responsiveWidth(5),
    zIndex: 1,
    backgroundColor: '#ffffff',
    alignSelf: 'flex-start',
  },
  textAreaInput: {
    borderColor: '#DADADA',
    borderWidth: 1,
    marginVertical: responsiveHeight(1),
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: responsiveWidth(4),
  },
  wordCountText: {
    fontSize: responsiveFontSize(3),
  },
  uploadButton: {
    alignItems: 'center',
  },
  firstBtn: {
    backgroundColor: '#BFEDE6',
    position: 'relative',
    top: responsiveHeight(-3.2),
    width: responsiveWidth(60),
    borderRadius: 7,
  },
  firstBtnText: {
    color: '#42ccb4',
  },
  secondBtn: {},
  secondBtnText: {},
  btnContainer: {
    width: '100%',
    padding: responsiveHeight(2),
  },
  orSeparator: {},
  // ------------ DARK MODE --------------

  containerDark: {
    flex:1,
    backgroundColor: '#181A20',
  },
  headingDark: {
    // borderWidth:1,
    height: responsiveHeight(8),
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(3),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#365450',
  },
  viewAllBtnDark: {
    backgroundColor: '#1e1e1e',
    paddingHorizontal: responsiveWidth(5),
    paddingVertical: responsiveHeight(1),
    borderRadius: 5,
  },
  uploadTopDark: {
    backgroundColor: '#365450',
    height: responsiveHeight(30),
    alignItems: 'center',
    gap: responsiveWidth(5),
  },
  uploadFileTypeDark: {
    fontSize: responsiveFontSize(1.4),
    textAlign: 'center',
    color: '#ffffff',
  },
  labelDark: {
    fontWeight: '600',
    color: '#ffffff',
    position: 'relative',
    top: responsiveHeight(2),
    left: responsiveWidth(5),
    zIndex: 1,
    alignSelf: 'flex-start',
    backgroundColor: '#181A20',
  },
  uploadOrDark: {
    fontSize: responsiveFontSize(1.9),
    textAlign: 'center',
    paddingVertical: responsiveHeight(1.5),
    color: '#ffffff',
  },
  textAreaInputDark: {
    borderWidth: 1,
    marginVertical: responsiveHeight(1),
    borderRadius: 8,
    paddingHorizontal: responsiveWidth(4),
    backgroundColor: '#181A20',
    borderColor: '#365450',
    color: '#ffffff',
  },

  firstBtnDark: {
    position: 'relative',
    top: responsiveHeight(-3.2),
    width: responsiveWidth(60),
    borderRadius: 7,
    backgroundColor: '#1e1e1e',
    borderWidth: 1,
    borderColor: '#365450',
  },
  firstBtnTextDark: {
    color: '#42ccb4',
  },
  disclaimerTextDark: {
    width: responsiveWidth(95),
    color: '#365450',
  },
  secondBtnDark: {
    // backgroundColor:'#365450'
    // borderRadius: 40,
    // position: 'absolute',
    // bottom: responsiveHeight(2),
    // left: responsiveWidth(2),
    // right: responsiveWidth(2),
  },
  secondBtnTextDark: {
    // color: '#42ccb4',
  },
});
