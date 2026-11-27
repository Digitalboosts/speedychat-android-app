import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const OpenWithPreviewerStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    height: '100%',
  },
  heading: {
    height: responsiveHeight(8),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(3),
  },
  headingText: {
    fontWeight: '600',
    fontSize: responsiveFontSize(2.5),
    color: '#212121',
  },

  pdfPreviewerContainer: {
    height: responsiveHeight(90),
    width: responsiveWidth(100),
    backgroundColor: "#E5E4E2",
    alignItems: 'center',
    justifyContent: 'center',
  },
  centeredContainer: {
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    height: responsiveHeight(25),
    width: responsiveWidth(90),
  },
  input: {
    width: 300,
    padding: 10,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 15,
  },
  firstBtn: {
    width: responsiveWidth(40),
    borderRadius: 10,
  },
  pdfPreviewer: {
    height: responsiveHeight(89),
    width: responsiveWidth(94),
    backgroundColor: "#E5E4E2",
    alignItems: 'center',
    padding: responsiveWidth(4),
  },

  pageNumber: {
    fontSize: responsiveFontSize(1.7),
    color: '#1e1e1e'
  },

  // ------------ DARK MODE -------------
  containerDark: {
    backgroundColor: '#1e1e1e',
    height: '100%',
  },
  firstBtnDark: {
    width: responsiveWidth(85),
    borderRadius: 10,
  },
  headingDark: {
    height: responsiveHeight(8),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(3)
  },
  headingTextDark: {
    fontWeight: '600',
    fontSize: responsiveFontSize(2.5),
    color: '#fff',
  },
  pdfPreviewerContainerDark: {
    height: responsiveHeight(90),
    width: responsiveWidth(100),
    alignItems: 'center',
    backgroundColor: '#365450',
  },
  pdfPreviewerDark: {
    height: responsiveHeight(89),
    width: responsiveWidth(94),
    backgroundColor: "#365450",
    alignItems: 'center',
    padding: responsiveWidth(4),
  },
  pageNumberDark: {
    color: "#fff",
    fontSize: responsiveFontSize(2),
  },
});
