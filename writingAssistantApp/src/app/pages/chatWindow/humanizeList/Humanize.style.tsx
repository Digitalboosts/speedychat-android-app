import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const HumanizeStyle = StyleSheet.create({
  container: {
    backgroundColor: '#EAF9F7',
    height: responsiveHeight(100),
    paddingHorizontal: responsiveWidth(3),
  },
  containerDark: {
    backgroundColor: '#181A20',
    height: responsiveHeight(100),
    paddingHorizontal: responsiveWidth(3),
  },
  headingContainer: {
    height: responsiveHeight(8),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  back: {},
  heading: {
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: responsiveFontSize(2.5),
    color: '#212121',
    marginLeft: responsiveWidth(4),
  },
  headingBox: {
    flex: 1,
  },

  BoxCompo:{
  },

  boxCompoContainer:{
    // borderWidth:1,
    backgroundColor:'#ffffff',
    padding:responsiveHeight(0.7),
    borderTopLeftRadius:10,
    borderTopRightRadius:10,
    borderBottomRightRadius:20,
    borderBottomLeftRadius:20,
    marginBottom:responsiveHeight(3),
  },
  answerContainer:{
    backgroundColor:'#F2F2F2',
    color:'#1e1e1e',
    padding:responsiveHeight(1.5),
    borderRadius:8,
    fontWeight:'500'
  },
  humanizeContainer:{
    padding:responsiveHeight(1.5),
    color:'#1e1e1e',
    fontWeight:'500'
  },
  detailsContainer:{
    flexDirection:'row',
    justifyContent:'space-between',
    paddingHorizontal:responsiveHeight(1.5),
    paddingBottom:responsiveHeight(1),
  },

  humanizeStatus:{
    color:'#1e1e1e',
    fontWeight:'500'
  },
  humanizeTime:{
    color:'grey',
    fontWeight:'500' 
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  
  emptyStateContainer: {
    alignItems: 'center',
    paddingVertical: 50,
  },
  
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginTop: 10,
  },
  
  emptyStateSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 5,
    paddingHorizontal: 30,
  },
  

  

  // ------------ DARK MODE -------------
  headingDark: {
    fontWeight: '700',
    fontSize: responsiveFontSize(2.5),
    color: '#ffffff',
    justifyContent: 'center',
    marginLeft: responsiveWidth(4),
  },
  noHistoryContainerDark: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  noHistoryTextDark: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  headingTextDark: {
    color: '#fff',
    fontWeight: '600',
  },
});
