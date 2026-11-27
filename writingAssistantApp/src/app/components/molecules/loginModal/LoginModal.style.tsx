import {StyleSheet} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const LoginModalStyle = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  modalContent: {

    backgroundColor: '#fff',
    width: responsiveWidth(97),
    height: responsiveHeight(43),
    borderRadius: 25,
    paddingTop: responsiveHeight(10),
    paddingBottom: 40,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 20,
    zIndex: 1,
  },
  closeButtonText: {
    fontSize: responsiveFontSize(2.4),
    color: '#000',
  },
  innerContent:{
    // borderWidth:1,
    // borderColor:'black',
    paddingHorizontal:responsiveWidth(3),
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heading: {
    fontSize: responsiveFontSize(3),
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign:'center',
    color:'#1e1e1e'
  },
  desc: {
    fontSize: responsiveFontSize(1.7),
    lineHeight:responsiveHeight(2.4),
    // marginBottom: 10,
    textAlign:'center',
    color:'#1e1e1e'
  },
  btnContainer: {
    width: responsiveWidth(90),
    // borderWidth:1
    marginTop:responsiveHeight(3),
  },
  buttonGoogle: {
    backgroundColor: '#4285F4',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 10,
    width: '100%',
    alignItems: 'center',
  },
  buttonEmail: {
    backgroundColor: '#34A853',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  extraLinkContainer: {
    width: responsiveWidth(90),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    marginTop: responsiveHeight(2),
  },
  extraLinkTextLink: {
    color: '#42ccb4',
    fontWeight: 'bold',
  },

  //   EMAIL INPUT BOX
  emailInput: {
    borderBottomColor: '#42ccb4',
    borderBottomWidth: 1,
    height: responsiveHeight(6),
    width: responsiveWidth(90),
    alignSelf: 'center',
    marginTop:responsiveHeight(3),
  },

  input: {
    flexDirection:'row',
    borderBottomColor: '#42ccb4',
    borderBottomWidth: 1,
    marginTop: responsiveHeight(2),
    justifyContent: 'space-between',
    height: responsiveHeight(6),
    width: responsiveWidth(60),
    alignSelf: 'center',
  },
  inputBox: {
    fontSize: responsiveFontSize(2),
    textAlign: 'center',
    width:responsiveWidth(47),
    // borderWidth:1,
    paddingLeft:responsiveWidth(11)
  },

  countdown: {
    color: '#42ccb4',
    marginLeft: 5, 
    alignSelf: 'center', 
    fontSize: 16,
  },

  continueBtnDisabled:{
    backgroundColor:'grey'
  },
  // WEB VIEW
  webViewHeaderContainer: {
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
    color:'#1e1e1e'
  },


//   ---------------- DARK MODE --------------------------------------------------------------

modalContentDark:{
    backgroundColor: '#1c252e',
    width: responsiveWidth(97),
    height: responsiveHeight(43),
    borderRadius: 25,
    paddingTop: responsiveHeight(10),
    paddingBottom: 40,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
},
closeButtonTextDark:{
    fontSize: responsiveFontSize(2.4),
    color:'#fff'
},
headingDark:{
    fontSize: responsiveFontSize(3),
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign:'center',
    color:'#fff'
},
descDark: {
    fontSize: responsiveFontSize(1.7),
    lineHeight:responsiveHeight(2.4),
    // marginBottom: 10,
    textAlign:'center',
    color:'#fff'
  },
  inputBoxDark:{
    fontSize: responsiveFontSize(2),
    textAlign: 'center',
    width:responsiveWidth(47),
    // borderWidth:1,
    paddingLeft:responsiveWidth(11),
    color:'#fff'
  },
  urlInputDark:{
    flex: 1,
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingLeft: 10,
    marginRight: 10,
    color:'#1e1e1e'
  }
});
