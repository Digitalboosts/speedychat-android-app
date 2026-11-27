import {StyleSheet} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export const ExploreStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    flex: 1,
  },

  heading: {
    height: responsiveHeight(8),
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(3),
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftBtns:{
    flexDirection:'row',
    gap:responsiveWidth(3),
    alignItems:'center',
  },
  headingText:{
    fontSize: responsiveFontSize(2.5),
    color: '#212121',
  },


  categoryBtns: {
    height: responsiveHeight(4),
    marginLeft:responsiveWidth(3)
  },

  contentContainer: {
    height:responsiveHeight(85.3),
    paddingHorizontal: responsiveWidth(3),
  },

  topStories: {
    flexDirection: 'row',
    height: responsiveHeight(5),
    borderRadius: 5,
    width: responsiveWidth(94),
    marginVertical: responsiveHeight(3),
    overflow:'hidden'
  },
  topStoriesTextBox: {
    width: responsiveWidth(25),
    backgroundColor: '#42ccb4',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 5,
    borderBottomLeftRadius: 5,
  },
  topStoriesText: {
    color: '#fff',
    fontWeight: '700',
  },
  topStoriesContentWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: -1,
    width:responsiveWidth(79),
  },
  topStoriesContent: {
    marginHorizontal: responsiveWidth(2),
    flexDirection: 'row',
    alignItems:'center',
    // borderWidth:1
  },

  pausePlayBtn:{
    backgroundColor:'#42ccb4',
    width:responsiveWidth(10),
    justifyContent:'center',
    alignItems:'center',
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
  },

  articleContainer: {
    height: responsiveHeight(70),
    paddingBottom: responsiveHeight(5),
  },

  articleBox: {
    paddingHorizontal: responsiveWidth(4),
    marginBottom: responsiveHeight(5),
    backgroundColor: '#ECEDFF',
    borderRadius: 30,
    paddingBottom: responsiveHeight(2),
    // marginTop:responsiveHeight(2)
  },
  footerLoader: {
    height: responsiveHeight(10), // Adjust height
    marginBottom: responsiveHeight(5), // Adjust bottom margin
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 8,
    fontSize: 14,
    color: 'gray',
  },
  darkText: {
    color: 'white',
  },
  articleImageBox: {

  },
  articleImage: {
    height: responsiveHeight(30),
    width: responsiveWidth(86),
    position: 'relative',
    top: responsiveHeight(-2),
    borderRadius: 20,
  },
  articleHeading: {
    fontSize: responsiveFontSize(2.3),
    fontWeight: '600',
    color: '#1E1E1E',
  },
  articleSummary: {
    fontSize: responsiveFontSize(1.8),
    color: '#1E1E1E',
    paddingVertical: responsiveHeight(2),
    lineHeight: responsiveHeight(2.5),
  },

   // FOOTER
   articleFooter:{
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:"center",
    paddingRight:responsiveWidth(2),
    paddingLeft:responsiveWidth(5),
    marginTop:responsiveHeight(3)
  },
  sourcesIconBox:{
    flexDirection:'row'
  },
  sourcesIcon: {
    width: 20,
    height: 20,
    marginRight: 5,
    borderRadius:100,
    padding:responsiveHeight(1),
    borderWidth:1,
    borderColor:"#1e1e1e",
    marginLeft:responsiveWidth(-2.9)
  },
  articleFooterDate:{
    fontSize:responsiveFontSize(1.5),
    color:'#1E1E1E'
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    backgroundColor: '#131920',
    flex: 1,
  },
  headingDark: {
    height: responsiveHeight(8),
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(3),
    flexDirection: 'row',
    alignItems: 'center',
  },
  headingTextDark:{
    fontSize: responsiveFontSize(2.5),
    color: '#fff',
  },
  articleBoxDark:{
    paddingHorizontal: responsiveWidth(4),
    marginBottom: responsiveHeight(5),
    backgroundColor: '#1c252e',
    borderRadius: 30,
    paddingBottom: responsiveHeight(2),
  },
  articleHeadingDark:{
      fontSize: responsiveFontSize(2.3),
      fontWeight: '600',
      color: '#fff',
    },
    articleSummaryDark: {
      fontSize: responsiveFontSize(1.8),
      color: '#919eab',
      paddingVertical: responsiveHeight(2),
      lineHeight: responsiveHeight(2.5),
    },
    articleFooterDateDark:{
      fontSize:responsiveFontSize(1.5),
      color:'#919eab'
    },

});
