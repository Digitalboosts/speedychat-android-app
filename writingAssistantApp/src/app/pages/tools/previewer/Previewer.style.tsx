import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export const PreviewerStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    height: '100%'
  },

  //  ------------- HEADER ----------------
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(3),
    flexDirection: 'row',
    alignItems: 'center',
  },
  downloadBtn: {
    paddingHorizontal: responsiveWidth(3),
    paddingVertical: responsiveHeight(1),
    borderRadius: 5,
  },

  // ------------- PREVIEWER --------------
  PDFPreviewerContainer: {
    height: responsiveHeight(81),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#525659',
  },

  pdfViewer: {
    backgroundColor: '#525659',
    width: responsiveWidth(94),
    height: responsiveHeight(80),
  },
  playgroundContainer: {
    backgroundColor: '#FAFAFA',
    height: responsiveHeight(70),
  },
  messageActions: {
    paddingHorizontal: 5,
  },

  // ------------- BUTTON CONTAINER ----------------
  buttonContainer: {
    height: responsiveHeight(11),
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1
  },
  toggleBtn: {
    width: responsiveWidth(94),
    borderRadius: 10,
  },

  toggleBtnText: {},

  // ------------ DARK MODE ------------------

  containerDark: {
    backgroundColor: '#181A20',
    height: '100%',
  },
  downloadBtnDark: {
    paddingHorizontal: responsiveWidth(3),
    paddingVertical: responsiveHeight(1),
    borderRadius: 5,
  },
  toggleBtnDark: {
    width: responsiveWidth(94),
    borderRadius: 10,
  },
  toggleBtnTextDark: {},
});
