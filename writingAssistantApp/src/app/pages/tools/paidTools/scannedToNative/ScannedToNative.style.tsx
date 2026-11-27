import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const ScannedToNativeStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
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

  uploadPdf: {
    width: responsiveWidth(20),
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
  },
  closeBtn: {
    position: 'absolute',
    top: responsiveHeight(-1),
    right: responsiveWidth(-11),
    backgroundColor: '#212121',
    color: '#ffffff',
    borderRadius: 100,
    height: responsiveHeight(1.8),
    width: responsiveHeight(1.8),
    textAlign: 'center',
    fontSize: responsiveFontSize(1.2),
    marginTop: responsiveHeight(1),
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
  uploadBottom: {
    height: responsiveHeight(60),
    paddingHorizontal: responsiveWidth(3),
  },
  uploadFileType: {
    fontSize: responsiveFontSize(1.4),
    textAlign: 'center',
    lineHeight: 25,
  },
  uploadContainer: {
    alignItems: 'center',
  },
  buttonContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: responsiveWidth(3),
    position: 'absolute',
    top: 0,
    bottom: responsiveHeight(3),
    left: 0,
    right: 0,
  },
  uploadButton: {
    alignItems: 'center',
  },
  firstBtn: {
    backgroundColor: '#BFEDE6',
    position: 'relative',
    top: responsiveHeight(-3.4),
    width: responsiveWidth(60),
    borderRadius: 7,
  },
  firstBtnText: {
    color: '#42ccb4',
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    backgroundColor: '#181A20',
    flex:1
  },
  headingDark: {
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
    height: responsiveHeight(32),
    alignItems: 'center',
    gap: responsiveWidth(5),
  },
  uploadFileTypeDark: {
    fontSize: responsiveFontSize(1.4),
    textAlign: 'center',
    color: '#ffffff',
    lineHeight: 25,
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
});
