import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const OutputStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    flex: 1,
  },
  heading: {
    height: responsiveHeight(6),
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(3),
    flexDirection: 'row',
    alignItems: 'center',
  },
  downloadBtn: {
    backgroundColor: '#42ccb4',
    paddingHorizontal: responsiveWidth(5),
    paddingVertical: responsiveHeight(1),
    borderRadius: 5,
  },
  downloadBtnText: {
    color: '#ffffff',
  },

  headingTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headingText: {
    fontSize: responsiveFontSize(2.5),
    width: responsiveWidth(50),
    marginLeft: responsiveWidth(4),
    fontWeight: '600',
    color: '#1e1e1e',
  },
  playgroundContainer: {
    backgroundColor: '#FAFAFA',
    height: responsiveHeight(97),
  },
 
  // ------------- BUTTON CONTAINER ----------------
  buttonContainer: {
    position:'absolute',
    top:responsiveHeight(10),
    height: responsiveHeight(9),
    alignItems: 'center',
    justifyContent: 'center',
    width:'100%',
    zIndex:1,
    backgroundColor:'#fff'
  },
  toggleBtn: {
    width: responsiveWidth(94),
    borderRadius: 10,
  
  },

  toggleBtnText: {},

  toolbar: {
    backgroundColor: '#1e1e1e',
    width: '100%',
  },

  
  editorContainer: {
    paddingTop: responsiveHeight(2),
    paddingBottom: responsiveHeight(6),

  },
  editorContainerHumanize: {
    paddingTop: responsiveHeight(8),
    paddingBottom: responsiveHeight(6),

  },
  editorContainerRespo:{
    paddingTop: responsiveHeight(9),
    paddingBottom: responsiveHeight(6),
  },
  // Humanize Container
  humanizeContainer:{
    // borderColor:'red',
    // width: responsiveHeight(17),
    position: 'absolute',
    bottom: responsiveHeight(2.5),
    right: responsiveHeight(2.5),
    
  },



  // ------------ DARK MODE ------------------

  containerDark: {
    backgroundColor: '#181A20',
    flex: 1,
  },
  headingDark: {
    height: responsiveHeight(6),
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(3),
    flexDirection: 'row',
    alignItems: 'center',
  },
  downloadBtnDark: {
    backgroundColor: '#42ccb4',
    paddingHorizontal: responsiveWidth(5),
    paddingVertical: responsiveHeight(1),
    borderRadius: 5,
  },
  headingTextDark: {
    fontSize: responsiveFontSize(2.5),
    width: responsiveWidth(50),
    marginLeft: responsiveWidth(4),
    fontWeight: '600',
    color: '#fff',
  },
  editorContainerDark:{
    paddingTop: responsiveHeight(8),
    paddingBottom: responsiveHeight(6),
    backgroundColor: '#181A20',
  },
  toggleBtnDark: {
    width: responsiveWidth(94),
    borderRadius: 10,
  },
  toggleBtnTextDark: {},
});
