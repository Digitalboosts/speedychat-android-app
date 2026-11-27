import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export const LoginStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal:responsiveWidth(3)
  },
  headerContainer: {
    height:responsiveHeight(8),
    justifyContent:'center',
    alignItems:'flex-end',
  },
  headerText:{
    color:'#1e1e1e',
    fontSize:responsiveHeight(2),
    fontWeight:"700"

  },

  mainContainer: {
    height:responsiveHeight(92),
    justifyContent:'center',
    borderColor:'red'
  },

  imageContainer:{
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
  },
  logoImage:{
    height:responsiveHeight(14.3),
    width:responsiveHeight(15),
  },

  btnContainer:{
    marginTop:responsiveHeight(7),
  },


  extraLinkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    marginTop:responsiveHeight(5)
  },
  extraLinkTextLink: {
    color: '#42ccb4',
    fontWeight: 'bold',
  },

  
  spinnerContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },

  // WEB VIEW
  webViewHeaderContainer:{
        flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#f2f2f2',
  },
  iconContainer: {
    padding: 10,
  },
  urlInput: {
    flex: 1,
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingLeft: 10,
    marginRight: 10,
  },

  // ------------------- DARK MODE -------------------

  containerDark: {
    flex: 1,
    backgroundColor: '#181A20',
  },
  labelTextDark: {
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 4,
    marginBottom: 5,
  },
  inputBoxDark: {
    width: responsiveWidth(85),
    color: '#fff',
  },
  extraLinkTextDark: {
    color: '#fff',
  },
});
