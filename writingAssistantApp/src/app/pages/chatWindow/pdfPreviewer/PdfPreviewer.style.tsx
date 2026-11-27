import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export const PdfPreviewerStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    height: '100%',
  },
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(3),

  },

  actionContainer: {},
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  responseBtn: {
    backgroundColor: '#ffffff',
    paddingHorizontal: responsiveWidth(5),
    paddingVertical: responsiveHeight(1),
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#42ccb4',
    width: responsiveWidth(45),
  },
  responseBtnText: {
    color: '#42ccb4',
    textAlign: 'center',
  },
  downloadBtn: {
    backgroundColor: '#42ccb4',
    paddingHorizontal: responsiveWidth(5),
    paddingVertical: responsiveHeight(1),
    borderRadius: 5,
    width: responsiveWidth(45),
  },
  downloadBtnText: {
    color: '#ffffff',
    textAlign: 'center',
  },

  PDFPreviewerContainer: {
    height: responsiveHeight(90),
    width: responsiveWidth(100),
    backgroundColor:"#E5E4E2",
    alignItems:'center'
  },
  pdfViewer: {
    backgroundColor:"#E5E4E2",
    height: responsiveHeight(89),
    width: responsiveWidth(94),
    paddingVertical: responsiveWidth(4),
    borderRadius: 5,
    flex: 1,
  },


    // ------------ DARK MODE -------------
    containerDark: {
      backgroundColor: '#1e1e1e',
      height: '100%',
    },
    PDFPreviewerContainerDark: {
      height: responsiveHeight(90),
      width: responsiveWidth(100),
      backgroundColor:"#365450",
      alignItems:'center'
    },
    pdfViewerDark: {
      backgroundColor:"#365450",
      height: responsiveHeight(89),
      width: responsiveWidth(94),
      paddingVertical: responsiveWidth(4),
      borderRadius: 5,
      flex: 1,
    },
});
