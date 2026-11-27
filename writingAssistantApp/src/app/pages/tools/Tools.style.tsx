import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const ToolsStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    // height: '100%',
    flex: 1,
  },
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(3),
  },

  toolHeading: {
    marginVertical: responsiveHeight(2),
    fontWeight: 'bold',
    paddingHorizontal: responsiveWidth(3),
  },

  // ------------------------------------------------------------------------
  // PREMIUM TOOLS
  // ------------------------------------------------------------------------

  paidTools: {
    paddingHorizontal: responsiveWidth(3),
    // height: responsiveHeight(16),
    marginBottom: responsiveHeight(2.5),
  },

  mainContainer: {},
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
  moreToolsImage: {
    width: 30,
    height: 30,
    zIndex: 1,
    marginTop: -2,
  },
  imageContainer: {
    width: '100%',
    alignItems: 'flex-end',
    marginLeft: -2

  },
  moreToolsHeading: {
    fontWeight: 'bold',
    width: '100%',
    color: 'black'
  },
  moreToolsDesc: {
    fontSize: responsiveFontSize(1.3),
    fontWeight: 'bold',

  },

  // ------------------------------------------------------------------------
  // FREE TOOLS
  // ------------------------------------------------------------------------
  freeToolsContainer: {
    height: responsiveHeight(62),
    backgroundColor: '#EAF9F7',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingVertical: responsiveHeight(1),
  },
  freeTools: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    paddingHorizontal: responsiveWidth(3),
    columnGap: responsiveWidth(2),
    rowGap: responsiveWidth(6),
  },

  freeToolBox: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: responsiveWidth(2.25),
    width: responsiveWidth(17),
  },
  freeToolRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    gap: responsiveWidth(4.1),
  },

  freeTool: {
    aspectRatio: 1,
    backgroundColor: '#130F26',
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(14.9),
    borderRadius: 50,
  },

  freeToolIcon: {
    height: responsiveHeight(4),
    width: responsiveHeight(4),
    objectFit: 'contain'
  },
  freeToolText: {
    textAlign: 'center',
    fontSize: responsiveFontSize(1.5),
    lineHeight: 18,
    // fontWeight:'bold'
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    flex: 1,
    backgroundColor: '#181A20',
  },
  toolHeadingDark: {
    marginVertical: responsiveHeight(2),
    fontWeight: 'bold',
    paddingHorizontal: responsiveWidth(3),
    color: '#ffffff',
  },
  moreToolsHeadingDark: {
    fontWeight: 'bold',
    color: '#ffffff',
    width: '100%'
  },
  moreToolsDescDark: {
    fontSize: responsiveFontSize(1.3),
    color: '#ffffff',
  },
  freeToolsContainerDark: {
    height: responsiveHeight(62),
    backgroundColor: '#365450',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingVertical: responsiveHeight(1),
  },
  freeToolTextDark: {
    textAlign: 'center',
    fontSize: responsiveFontSize(1.5),
    lineHeight: 18,
    color: '#ffffff',
  },
});
