import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { StyleSheet } from 'react-native';

export const MergePdfStyle = StyleSheet.create({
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
  pdf: {
    paddingVertical: responsiveHeight(2),
    paddingHorizontal: responsiveWidth(3),
    width: responsiveWidth(100),
    height: responsiveHeight(77),
  },
  pdfContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(2),
    marginTop: 5,
  },
  pdfRow: {
    width: '48%',
    marginBottom: responsiveHeight(2),
  },
  singlePdf: {
    width: '100%',
    height: responsiveHeight(30),
    objectFit: 'contain',
    borderWidth: 1,
    borderColor: '#1e1e1e',
    borderRadius: 5,
  },
  mergePdfContainer: {},

  closeBtn: {
    position: 'absolute',
    right: -6,
    top: -4,
    backgroundColor: 'white',
    zIndex: 100,
    borderRadius: 100,
    height: responsiveHeight(2.5),
    width: responsiveHeight(2.5),
    textAlign: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 'auto',
  },
  closeText: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -2,
    fontSize: responsiveFontSize(1.5),
    zIndex: 100,
  },
  borderSection: {
    paddingVertical: responsiveHeight(2),
    paddingHorizontal: responsiveWidth(3.2),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  downloadBtnText: {},

  // ---------- DOWNLOAD CONTAINER -----------

  downloadContainerBottom: {
    height: responsiveHeight(11),
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    borderTopColor: 'grey',
    borderWidth: 0.2,
  },
  downloadText: {
    height: responsiveHeight(4),
    fontSize: responsiveFontSize(2),
    paddingHorizontal: responsiveWidth(3),
  },
  downloadButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: responsiveWidth(94),
  },
  downloadBtn: {
    borderRadius: 10,
    width: responsiveWidth(45),
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    flex: 1,
    backgroundColor: '#181A20',
    height: responsiveHeight(100),
  },
  downloadBtnDark: {
    borderRadius: 10,
    width: responsiveWidth(45),
  },
  closeBtnDark: {
    position: 'absolute',
    right: -6,
    top: -4,
    backgroundColor: 'black',
    zIndex: 100,
    borderRadius: 100,
    height: responsiveHeight(2.5),
    width: responsiveHeight(2.5),
    textAlign: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 'auto',
  },
  downloadBtnTextDark: {}

});
