import {StyleSheet} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const AllFilesStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    height: responsiveHeight(100),
  },
  heading: {
    // borderWidth:1,
    height: responsiveHeight(8),
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(3),
    flexDirection: 'row',
    alignItems: 'center',
  },
  uploadBtn: {
    backgroundColor: '#42ccb4',
    width: responsiveHeight(7),
    height: responsiveHeight(7),
    borderRadius: responsiveWidth(100),
    position: 'absolute',
    bottom: responsiveHeight(6),
    right: responsiveHeight(2.5),
    alignItems: 'center',
    justifyContent: 'center',
    elevation:4
  },
  uploadBtnText: {
    color: '#ffffff',
    fontSize: responsiveFontSize(5.5),
    textAlign: 'center',
    fontWeight: '300',
  },

  // SEARCH CONTAINER
  searchContainer: {
    // borderWidth:1,
    marginHorizontal: responsiveWidth(3),
    backgroundColor: '#EAF9F7',
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(4),
    height: responsiveHeight(5),
  },
  searchBar: {
    width: responsiveWidth(80),
  },

  // RECENT BOX
  recentBoxContainer: {
    // borderWidth:1,
    gap: 10,
    height: responsiveHeight(22),
  },
  recentBox: {
    borderRadius: 5,
    height: responsiveHeight(14),
    width: responsiveWidth(30),
    marginLeft: responsiveWidth(3),
    padding: responsiveHeight(1.5),
    justifyContent: 'space-between',
  },
  recentBoxIcon: {
    fontSize: responsiveFontSize(3),
    height: responsiveHeight(4),
    width: responsiveHeight(4),
  },
  recentText: {
    fontWeight: '700',
    color: '#fff',
  },

  homeHeading: {
    // borderWidth:1,
    paddingVertical: responsiveHeight(2),
    fontWeight: 'bold',
    paddingHorizontal: responsiveWidth(3),
    // flex: 1,
    justifyContent: 'space-between',
  },

  // LIST CONTAINER
  listContainer: {
    // borderWidth:1,
    paddingHorizontal: responsiveWidth(3),
    // marginTop: responsiveHeight(2),
    height: responsiveHeight(90),
  },
  listBox: {
    borderBottomWidth: 1,
    borderColor: '#81E3C4',
    gap: responsiveHeight(1),
    marginVertical: responsiveHeight(1),
  },
  overLay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    // paddingVertical:responsiveHeight(2),
    backgroundColor: 'rgba(66,204,180,0.2)',
    top: 0,
    left: 0,
    zIndex:1
  },
  actionContainer:{
    position: 'absolute',
    bottom:responsiveHeight(4),
    right:responsiveWidth(2)
  },
  actionBtnContainer:{
    height:responsiveHeight(4),
    width:responsiveHeight(4),
    // backgroundColor:'#42ccb4',
    borderRadius:50,
    justifyContent:'center',
    alignItems:'center',
    marginTop:responsiveHeight(1.5),
    elevation:4
  },
  listBoxTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  listLeft: {
    alignItems: 'center',
    width: responsiveWidth(80),
    flexDirection: 'row',
    gap: responsiveWidth(2),
  },
  listFirstLetter: {
    height: responsiveHeight(5),
    width: responsiveHeight(5),
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listFirstLetterText: {
    color: 'white',
  },
  listLeftBox: {
    gap: responsiveWidth(1),
  },
  fileName: {
    color: '#212121',
    fontWeight: '700',
  },
  fileExtension: {
    fontSize: responsiveFontSize(1.2),
  },
  listPercentage: {
    width: responsiveWidth(10),
  },
  listRight: {
    right: 0,
    width: responsiveWidth(14),
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: responsiveWidth(1),
  },
  actionIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  listBoxBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  listBoxBottomLeft: {
    flexDirection: 'row',
  },
  listBoxBottomText1: {
    fontSize: responsiveFontSize(1.4),
    fontWeight: '600',
  },
  listBoxBottomText2: {
    fontWeight: '600',
    fontSize: responsiveFontSize(1.5),
  },
  progressPercentage: {
    fontSize: responsiveFontSize(1.5),
  },
  listActions: {
    width: responsiveWidth(20),
  },
  actionBox: {
    // borderWidth:1,
    position: 'absolute',
    top: responsiveHeight(-5),
    right: responsiveWidth(8),
    // height: responsiveHeight(9),
    backgroundColor: '#ffffff',
    width: responsiveWidth(35),
    elevation: 5,
    borderRadius: 10,
    padding: responsiveWidth(2),
    gap: responsiveHeight(1.2),
  },
  actionBoxText: {
    fontSize: responsiveFontSize(1.5),
    marginLeft: responsiveWidth(2),
    color: '#1e1e1e',
    alignSelf: 'center',
  },
  blourContainer:{
    position: 'absolute',
    left: 0,
    bottom: 0,
    right: 0,
  },
  simulatedBlurBox: {
    padding: 10,
    // borderRadius: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Translucent dark background for blur effect
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4, // Soft shadow to enhance blur
  },
  text: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  // ------------ DARK MODE ------------------

  containerDark: {
    flex: 1,
    backgroundColor: '#181A20',
    height: responsiveHeight(100),
  },
  homeHeadingDark: {
    paddingVertical: responsiveHeight(2),
    fontWeight: 'bold',
    paddingHorizontal: responsiveWidth(3),
    color: '#fff',
  },
  fileNameDark: {
    color: '#fff',
    fontWeight: '700',
  },
  fileExtensionDark: {
    fontSize: responsiveFontSize(1.2),
    color: '#fff',
  },
  listBoxBottomText1Dark: {
    fontSize: responsiveFontSize(1.4),
    fontWeight: '600',
    color: '#fff',
  },
  noFilesTextDark: {
    color: '#fff',
  },
});
