import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const DownloadMultiFileStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    height: '100%',
  },
  // ------------- HEADER ---------------
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(3),
  },

  // ----------- ADS CONTAINER ----------
  adContainer: {
    height: responsiveHeight(18),
    justifyContent: 'space-between',
    padding: responsiveWidth(3),
  },
  dot: {
    backgroundColor: '#D3D3D3',
    borderRadius: 4,
    margin: responsiveWidth(1),
    marginBottom: responsiveHeight(-3.5),
  },
  activeDot: {
    backgroundColor: '#42ccb4',
    borderRadius: 4,
    margin: responsiveWidth(1),
    marginBottom: responsiveHeight(-3.5),
  },
  image: {
    height: responsiveHeight(15),
    width: responsiveWidth(94),
    borderRadius: 15,
  },
  downloadBtnText:{},

  //  ----------- PDF PREVIEWER -----------
  PDFPreviewerContainer: {
    // borderWidth: 1,
    width: responsiveWidth(100),
    height: responsiveHeight(61),
    paddingHorizontal: responsiveWidth(3),
    marginVertical: responsiveHeight(1),
  },
  PDFPreviewerContainerZip: {
    width: responsiveWidth(100),
    height: responsiveHeight(72),
    paddingHorizontal: responsiveWidth(3),
    marginVertical: responsiveHeight(1),
  },
  downloadCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: responsiveHeight(1.2),
  },
  downloadCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveWidth(2),
  },
  fileIconImg: {
    height: responsiveHeight(5),
    width: responsiveWidth(12),
  },
  fileName: {
    color: '#1e1e1e',
    fontWeight: '500',
  },
  downloadCardRight: {
    flexDirection: 'row',
    gap: responsiveWidth(5),
    alignItems: 'center',
  },

  // ---------- DOWNLOAD CONTAINER -----------

  downloadContainerBottom: {
    height: responsiveHeight(11),
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    borderTopColor: 'grey',
    borderWidth: 0.2,
    flex: 1
  },
  downloadText: {
    height: responsiveHeight(4),
    fontSize: responsiveFontSize(2),
    paddingHorizontal: responsiveWidth(3),
  },
  downloadButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: responsiveWidth(94)
  },
  downloadBtn: {
    borderRadius: 10,
    width: responsiveWidth(45),
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    backgroundColor: '#181A20',
    height: '100%'
  },
  fileNameDark: {
    color: '#fff',
  },
  downloadBtnDark: {
    borderRadius: 10,
    width: responsiveWidth(45),
  },
  downloadBtnTextDark:{}
});