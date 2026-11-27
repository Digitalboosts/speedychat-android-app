import {Dimensions, StyleSheet} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

const {width, height} = Dimensions.get('window');

export const SingleArticleStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    flex: 1,
  },
  // Webview:
  articleHeader: {
    height: responsiveHeight(6),
    width: responsiveWidth(100),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(3),
  },
  outerBox: {
    width: responsiveWidth(100),
    paddingHorizontal: responsiveWidth(3),
  },

  articleBoxRightCta: {
    flexDirection: 'row',
    gap: responsiveWidth(4),
  },

  articleBox: {
    backgroundColor: '#ECEDFF',
    borderRadius: 20,
    // position: 'absolute',
    // height: responsiveHeight(90),
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 10},
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    justifyContent: 'space-between',
    width: '100%',
    alignSelf: 'center',
  },
  articleImage: {
    height: responsiveHeight(30),
    width: responsiveWidth(94),
    borderRadius: 20,
  },
  badge: {
    backgroundColor: '#fff',
    color: '#1e1e1e',
    borderRadius: 100,
    paddingHorizontal: responsiveWidth(2),
    width: '30%',
    textAlign: 'center',
    position: 'relative',
    top: responsiveHeight(-1.7),
    left: responsiveWidth(4.7),
    elevation: 2,
    paddingVertical: responsiveHeight(0.3),
    fontWeight: '700',
  },
  articleContentBox: {
    paddingHorizontal: responsiveHeight(2),
    height: responsiveHeight(50),
    justifyContent: 'space-between',
    paddingBottom: responsiveHeight(2)
  },
  articleHeading: {
    color: '#1E1E1E',
    fontSize: responsiveFontSize(2.3),
    fontWeight: '700',
    lineHeight: responsiveHeight(3),
  },
  articleSummary: {
    color: '#1E1E1E',
    fontSize: responsiveFontSize(2),
    marginTop: responsiveHeight(2),
    lineHeight: responsiveHeight(3),
  },
  articleNote: {
    fontSize: responsiveFontSize(1.5),
  },

  // FOOTER
  articleFooter: {
    height: responsiveHeight(7),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: responsiveWidth(2),
    paddingLeft: responsiveWidth(5),
    backgroundColor: '#fff',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  sourcesIconBox: {
    flexDirection: 'row',
  },
  sourcesIcon: {
    width: 20,
    height: 20,
    marginRight: 5,
    borderRadius: 100,
    padding: responsiveHeight(1),
    borderWidth: 1,
    borderColor: '#1e1e1e',
    marginLeft: responsiveWidth(-2.9),
  },
  articleFooterDate: {
    fontSize: responsiveFontSize(1.5),
    color: '#1E1E1E',
  },
  modalBackground: {
    borderWidth: 1,
    backgroundColor: '#1e1e1e',
    height: responsiveHeight(5),
    width: responsiveHeight(5),
    position: 'absolute',
    zIndex: 10,
    top: responsiveHeight(-3),
    left: responsiveWidth(45),
    borderRadius: 100,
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
  modalContainer: {
    height: responsiveHeight(100),
  },

  modalContent: {
    width: '100%',
    backgroundColor: '#fff',
    height: responsiveHeight(20),
    position: 'absolute',
    bottom: responsiveHeight(2),
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: responsiveWidth(3),
    paddingHorizontal: responsiveWidth(4),
  },
  sourcesBox: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: responsiveHeight(1),
  },
  sourcesIconUrls: {
    width: responsiveWidth(15),
    height: responsiveWidth(15),
    borderRadius: 100,
  },
  sourcesName: {
    width: responsiveWidth(20),
    textAlign: 'center',
    fontWeight: '700',
  },

  // DARK MODE ---------------------------------------------------

  containerDark: {
    backgroundColor: '#131920',
    flex: 1,
  },
  articleBoxDark: {
    backgroundColor: '#1c252e',
    borderRadius: 20,
    // position: 'absolute',
    // height: responsiveHeight(90),
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 10},
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    justifyContent: 'space-between',
    width: '100%',
    alignSelf: 'center',
  },
  articleHeadingDark: {
    color: '#fff',
    fontSize: responsiveFontSize(2.3),
    fontWeight: '700',
    lineHeight: responsiveHeight(3),
  },
  articleSummaryDark: {
    color: '#919eab',
    fontSize: responsiveFontSize(2),
    marginTop: responsiveHeight(2),
    lineHeight: responsiveHeight(3),
  },
  articleFooterDateDark: {
    fontSize: responsiveFontSize(1.5),
    color: '#919eab',
  },
  articleNoteDark: {
    fontSize: responsiveFontSize(1.5),
    // marginTop: responsiveHeight(3),
    color: '#919eab',
  },
  modalContentDark: {
    width: '100%',
    backgroundColor: '#1c252e',
    height: responsiveHeight(20),
    position: 'absolute',
    bottom: responsiveHeight(2),
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: responsiveWidth(3),
    paddingHorizontal: responsiveWidth(4),
  },
  sourcesNameDark: {
    width: responsiveWidth(20),
    textAlign: 'center',
    fontWeight: '700',
    color: '#919eab',
  },
});
