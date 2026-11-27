import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const HomeStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  headerContainer: {
    marginBottom: -10,
  },
  logoContainer: {
    backgroundColor: '#42ccb4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: responsiveHeight(1.5),
  },
  logo: {
    width: responsiveWidth(40),
    height: responsiveHeight(3.5),
    marginBottom: 10,
    objectFit: 'contain'
  },
  imageContainer: {
    width: '100%',
    alignItems: 'flex-end',
    marginLeft: responsiveWidth(-1.1)

  },
  moreToolsImage: {
    width: 30,
    height: 30,
    zIndex: 1,
  },
  account: {
    height: responsiveHeight(4),
    width: responsiveHeight(4),
    borderRadius: 50,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ffffff',
  },
  inwardCurveBar: {
    backgroundColor: '#EAF9F7',
    height: 10,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    top: -10,
  },

  scrollContainer: {
    flexGrow: 1,
  },
  aiAssistantContainer: {
    backgroundColor: '#EAF9F7',
    borderBottomRightRadius: 25,
    borderBottomLeftRadius: 25,
    paddingTop: 10,
    paddingHorizontal: responsiveWidth(3),
  },
  iconContainer:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap:15,
  },
  image: {
    height: responsiveHeight(15),
    width: responsiveWidth(94),
    borderRadius: 15,
  },
  dot: {
    backgroundColor: '#D3D3D3',
    borderRadius: 4,
    margin: responsiveWidth(1),
    marginBottom: responsiveHeight(-3.5)
  },
  activeDot: {
    backgroundColor: '#42ccb4',
    borderRadius: 4,
    margin: responsiveWidth(1),
    marginBottom: responsiveHeight(-3.5)
  },

  //   ---------------------------------------
  // EXPLORE AI ASSITANT
  //   ---------------------------------------
  exploreAiAssistant: {
    paddingBottom: responsiveHeight(2),
  },
  homeHeading: {
    marginVertical: responsiveHeight(2),
    fontWeight: 'bold',
  },

  assistantGridBox: {
    flex: 1,
    // alignItems: 'center',
  },

  referNowImage: {
    height: responsiveHeight(5),
    width: responsiveWidth(20),
  },

  toolBox: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
  },
  toolIcon: {
    fontSize: responsiveFontSize(3),
  },
  aiAssitantText: {
    textAlign: 'center',
    fontSize: responsiveFontSize(1.5),
    lineHeight: responsiveHeight(1.5),
    marginTop:responsiveHeight(0.7)
  },
  referNowText: {
    textAlign: 'center',
    fontSize: responsiveFontSize(1.5),
    lineHeight: responsiveHeight(1.5),
    marginTop:responsiveHeight(1)
  },
  row1: {
    flexDirection: 'row',
    marginBottom: 25,
    gap: responsiveWidth(4.1),
  },

  tool: {
    aspectRatio: 1,
    backgroundColor: '#96E3D5',
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(14.8),
    borderRadius: 15,
  },
  row2: {
    flexDirection: 'row',
    marginBottom: 10,
    gap: responsiveWidth(4),
  },
  tool2: {
    aspectRatio: 1,
    backgroundColor: '#96E3D5',
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(14.9),
    borderRadius: 15,
  },
  referNow: {
    aspectRatio: 2.42,
    backgroundColor: '#130F26',
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(35),
    borderRadius: 15,
  },
  viewAllWhite: {
    height: responsiveHeight(4),
    width: responsiveHeight(4),
  },

  //   ---------------------------------------
  // MORE TOOLS
  //   ---------------------------------------

  moreToolsContainer: {
    backgroundColor: '#ffffff',
    zIndex: -1,
    paddingBottom: responsiveHeight(2.5),
  },
  moreToolsboxes: {
    paddingHorizontal: responsiveWidth(3),
  },
  moreToolBox: {
    borderWidth: 1,
    borderColor: '#81E3C4',
    marginRight: responsiveWidth(5),
    borderRadius: 10,
    padding: 15,
    width: responsiveWidth(40),
    overflow: 'hidden',
    flex: 1
  },
  moreToolsIcon: {
    fontSize: responsiveFontSize(3),
    textAlign: 'right',
    marginRight: responsiveWidth(1.4),
    marginTop: responsiveWidth(-1.5),
  },
  moreToolsHeading: {
    fontWeight: 'bold',
    width: '100%',
  },
  moreToolsDesc: {
    fontSize: responsiveFontSize(1.3),
  },

  // ---------------------------------------
  // EXPLORE TOOLS ASSITANT
  // ---------------------------------------
  exploreToolsContainer: {
    backgroundColor: '#EAF9F7',
    borderRadius: 25,
    paddingHorizontal: responsiveWidth(3),
    paddingBottom: responsiveHeight(10)
  },
  exploreTools: {
    paddingBottom: responsiveHeight(2),
  },
  exploreToolBox: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
  },
  exploreToolRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    gap: responsiveWidth(4.1),
  },

  exploreTool: {
    aspectRatio: 1,
    backgroundColor: '#130F26',
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(14.9),
    borderRadius: 50,
  },

  exploreToolIcon: {
    height: responsiveHeight(4),
    width: responsiveHeight(4),
  },

  // ---------------------------------------
  // EXPLORE MORE WITH EXPEDICHAT
  // ---------------------------------------

  exploreMoreContainer: {
    paddingHorizontal: responsiveWidth(3),
    paddingBottom: responsiveHeight(10),
  },
  catContainer: {
  },
  catBox: {
    marginRight: responsiveWidth(3),
    justifyContent: 'center',
    alignItems: 'center',
  },
  catImage: {
    height: responsiveHeight(8),
    width: responsiveHeight(12),
    borderRadius: 10,
    borderWidth: 1,
  },
  newsCard: {
    padding: responsiveWidth(3),
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
    borderRadius: 20,
  },
  newsCardLeft: {
    width: responsiveWidth(57.2),
    paddingHorizontal: 5,
  },
  newsCardRight: {
    width: responsiveWidth(30.8),
    height: responsiveHeight(10),
    marginRight: 10,
    borderRadius: 10,
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    flex: 1,
    backgroundColor: '#181A20',
  },
  inwardCurveBarDark: {
    backgroundColor: '#365450',
    height: 10,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    top: -10,
  },
  moreToolsContainerDark: {
    backgroundColor: '#181A20',
    zIndex: -1,
    paddingBottom: responsiveHeight(2.5),
  },
  homeHeadingDark: {
    color: '#ffffff',
    marginVertical: responsiveHeight(2),
    fontWeight: 'bold',
  },
  aiAssistantContainerDark: {
    backgroundColor: '#365450',
    borderBottomRightRadius: 25,
    borderBottomLeftRadius: 25,
    paddingTop: 10,
    paddingHorizontal: responsiveWidth(3),
  },
  aiAssitantTextDark: {
    textAlign: 'center',
    color: '#ffffff',
    fontSize: responsiveFontSize(1.5),
    lineHeight: responsiveHeight(1.5),
    marginTop:responsiveHeight(0.7)

  },
  referNowTextDark: {
    color: '#ffffff',
    textAlign: 'center',
    fontSize: responsiveFontSize(1.5),
    lineHeight: responsiveHeight(1.5),
    marginTop:responsiveHeight(1)
  },
  exploreAiAssistantDark: {
    paddingBottom: responsiveHeight(2),
  },
  moreToolsHeadingDark: {
    color: '#ffffff',
    fontWeight: 'bold',
    width: '100%',
  },
  moreToolsDescDark: {
    color: '#ffffff',
    fontSize: responsiveFontSize(1.3),
  },
  exploreToolsContainerDark: {
    backgroundColor: '#365450',
    borderRadius: 25,
    paddingHorizontal: responsiveWidth(3),
    paddingBottom: responsiveHeight(10)
  },
});