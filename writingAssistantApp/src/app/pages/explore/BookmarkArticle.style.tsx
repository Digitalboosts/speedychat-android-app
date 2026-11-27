import {StyleSheet} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export const BookmarkArticleStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    height: responsiveHeight(100),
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

  contentContainer: {
    height:responsiveHeight(90),
    paddingHorizontal: responsiveWidth(3),
  },

  articleContainer: {
    height: responsiveHeight(90),
  },

  articleBox: {
    padding: responsiveWidth(4),
    marginBottom: responsiveHeight(3),
    backgroundColor: '#ECEDFF',
    borderRadius: 30,
    paddingBottom: responsiveHeight(2),
  },
  articleImageBox: {
  },
  articleImage: {
    height: responsiveHeight(30),
    width: responsiveWidth(86),
    borderRadius: 20,
  },
  articleHeading: {
    fontSize: responsiveFontSize(2.3),
    fontWeight: '600',
    color: '#1E1E1E',
    marginTop:responsiveHeight(2)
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
    paddingLeft:responsiveWidth(2),
    marginTop:responsiveHeight(3)
  },
  sourcesIconBox:{
    flexDirection:'row',
  },
  sourcesIcon: {
    width: responsiveWidth(4),
    height: 20,
    marginRight: 5,
    borderRadius:100,
    padding:responsiveHeight(1),
    borderWidth:1,
    borderColor:"#1e1e1e",
    marginLeft:responsiveWidth(-2.9),
  },
  articleFooterDate:{
    fontSize:responsiveFontSize(1.5),
    color:'#1E1E1E'
  },

  // DARK MODE ---------------------------------------------
  containerDark:{
    backgroundColor: '#131920',
    height: responsiveHeight(100),
  },
  headingDark:{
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
      padding: responsiveWidth(4),
      marginBottom: responsiveHeight(3),
      backgroundColor: '#1c252e',
      borderRadius: 30,
      paddingBottom: responsiveHeight(2),
  },
  articleHeadingDark:{
    fontSize: responsiveFontSize(2.3),
    fontWeight: '600',
    color: '#fff',
    marginTop:responsiveHeight(2)
  },
  articleSummaryDark:{
    fontSize: responsiveFontSize(1.8),
    color: '#919eab',
    paddingVertical: responsiveHeight(2),
    lineHeight: responsiveHeight(2.5),
  },
  articleFooterDateDark:{
    fontSize:responsiveFontSize(1.5),
    color:'#919eab'
  }

})