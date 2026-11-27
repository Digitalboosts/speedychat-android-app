import { StyleSheet } from 'react-native';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';

export const PreviewModalStyle = StyleSheet.create({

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
  downloadBtnText: {},
  closeIcon: {
    fontSize: responsiveFontSize(2.3),
    verticalAlign: 'middle',
    alignItems: 'center',
    justifyContent: 'center'
  },
  modal: {
    height: responsiveHeight(88),
    width: '95%',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingBottom: responsiveHeight(2),
    borderRadius: 20,
    elevation: 5,
    gap: 10,
  },
  modalBodyContainer: {
    width: responsiveWidth(85),
    height: responsiveHeight(46),
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  modalCloseIcon: {},
  closeBtn: {
    position: 'absolute',
    top: responsiveHeight(-2),
    bottom: 0,
    backgroundColor: '#212121',
    color: '#ffffff',
    borderRadius: 100,
    height: responsiveHeight(4),
    width: responsiveHeight(4),
    textAlign: 'center',
    zIndex: 1,
    padding: responsiveHeight(0.9)
  },
  modalBodyTop: {
    width: responsiveWidth(85),
    height: responsiveHeight(30),
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  previewPdf: {
    borderWidth: 1,
    borderColor: '#F6F6F6',
    height: responsiveHeight(72),
    width: responsiveWidth(95),
    borderRadius: 20,
    marginTop: responsiveHeight(3),
  },
  previewButtons: {
    width: responsiveWidth(95),
    paddingHorizontal: responsiveWidth(4),
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  downloadText: {
    height: responsiveHeight(4),
    fontSize: responsiveFontSize(2),
    paddingHorizontal: responsiveWidth(3),
  },
  downloadButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: responsiveWidth(90),
  },
  uploadBtn: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#42ccb4",
    borderRadius: 10,
    width: responsiveWidth(43),
  },
  uploadBtnText: {
    color: "#42ccb4"
  },
  downloadBtn: {
    borderRadius: 10,
    width: responsiveWidth(43),
  },


  // dark mode
  uploadBtnDark: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#42ccb4",
    borderRadius: 10,
    width: responsiveWidth(43),
  },
  uploadBtnTextDark: {
    color: "#42ccb4",
  },
  proceedBtnTextDark: {
    fontSize: responsiveFontSize(1.8),
    color: '#fff'
  },
  downloadBtnDark: {
    borderRadius: 10,
    width: responsiveWidth(43),
  },
  downloadBtnTextDark: {}

});
