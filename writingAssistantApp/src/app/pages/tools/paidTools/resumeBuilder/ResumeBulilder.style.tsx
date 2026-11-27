import {StyleSheet} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const ResumeBulilderStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    paddingHorizontal: responsiveWidth(3),
    flex: 1,
  },
  heading: {
    width: responsiveWidth(94),
    height: responsiveHeight(8),
    justifyContent: 'space-between',
    // paddingHorizontal: responsiveWidth(3),
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllBtn: {
    backgroundColor: '#42ccb4',
    paddingHorizontal: responsiveWidth(5),
    paddingVertical: responsiveHeight(1),
    borderRadius: 5,
  },
  viewAllBtnText: {
    color: '#ffffff',
  },

  // RESUME TEMPLATE CONTAINER
  templateContainer: {
    flexDirection: 'row', // Make the container a row
    flexWrap: 'wrap',
    // borderWidth: 1,
    paddingVertical: responsiveHeight(2), // Add vertical padding if needed
    gap: responsiveWidth(7.9),
  },
  template: {
    borderWidth: 1,
    borderColor: '#e4e6e9',
    borderRadius: 5,
    height: responsiveHeight(30),
    width: responsiveWidth(43),
    // elevation:1,
    // marginRight: responsiveWidth(2), // Add margin between templates
  },

  proContainer: {
    height: responsiveHeight(2),
    width: responsiveWidth(12),
    backgroundColor: '#1e1e1e',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: responsiveWidth(1),
    borderRadius: 100,
    position: 'absolute',
    right: responsiveWidth(2),
    bottom: responsiveHeight(1),
  },
  proImg: {
    height: responsiveHeight(1.5),
    width: responsiveHeight(1.5),
  },
  proText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: responsiveFontSize(1.3),
  },
  previewContainer: {
    height: responsiveHeight(2),
    width: responsiveWidth(12),
    backgroundColor: '#1e1e1e',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: responsiveWidth(1),
    borderRadius: 100,
    position: 'absolute',
    left: responsiveWidth(2),
    bottom: responsiveHeight(1),
  },
  previewText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: responsiveFontSize(1.3),
  },

  // MODAL

  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  blurView: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    // backgroundColor: 'rgba(0, 0, 0, 0.6)', // Background blur with black color and 20% opacity
    bottom: 0,
  },
  modal: {
    height: responsiveHeight(95),
    width: '95%',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingBottom: responsiveHeight(2),
    borderRadius: 20,
    elevation: 5,
    gap: 10,
  },
  modalBodyContainer: {
    width: responsiveWidth(85),
    height: responsiveHeight(46),
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalBodyContainer2: {
    width: responsiveWidth(85),
    justifyContent: 'space-between',
    alignItems: 'center',
    flex:1
  },
  closeBtn: {
    position: 'absolute',
    top: responsiveHeight(0.9),
    // right:responsiveWidth(-12),
    backgroundColor: '#212121',
    color: '#ffffff',
    borderRadius: 100,
    height: responsiveHeight(4),
    width: responsiveHeight(4),
    textAlign: 'center',
    zIndex: 1,
    padding: responsiveHeight(0.9),
    // padding:responsiveHeight(1)
  },
  closeIcon:{
    fontSize:responsiveFontSize(2.3),
    verticalAlign:'middle',
    alignItems:'center',
    justifyContent:'center',
    color:'#fff'
  },
  modalBodyTop: {
    // borderWidth:1,
    width: responsiveWidth(85),
    height: responsiveHeight(30),
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  modalTemplate: {
    borderWidth: 1,
    borderColor: '#F6F6F6',
    height: responsiveHeight(63),
    width: responsiveWidth(85.5),
    marginTop: responsiveHeight(5),
    objectFit:'contain'
  },
  previewButtons: {
    marginTop: responsiveHeight(18),
    width: responsiveWidth(95),
    paddingHorizontal: responsiveWidth(4),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  proceedButtons:{
    width: responsiveWidth(95),
    paddingHorizontal: responsiveWidth(4),
    flexDirection: 'row',
    justifyContent: 'space-around',

  },
  proceedTermsText:{
    width:'100%',
    marginTop:responsiveHeight(2)
  },
  proceedTermsCotainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width:'100%',
  },
  linkText: {
    fontWeight: 'bold',
    color: '#42ccb4',
  },
  uploadBtn: {
    backgroundColor:"#fff",
    borderWidth:2,
    borderColor:"#42ccb4",
    borderRadius: 10,
    width: responsiveWidth(42),
  },
  uploadBtnText:{
    color:"#42ccb4"
  },
  downloadBtn: {
    borderRadius: 10,
    width: responsiveWidth(42),
  },
  sectionInfo: {
    fontSize: 16,
    marginBottom: 5,
  },
  sectionContainer:{
    // borderWidth:2,
    // marginBottom: responsiveHeight(12),
    marginTop:responsiveHeight(5)
    
  },
  // ------------ DARK MODE ------------------

  containerDark: {
    backgroundColor: '#181A20',
    paddingHorizontal: responsiveWidth(3),
    flex: 1,
  },
  modalDark: {
    height: responsiveHeight(95),
    width: '95%',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1e1e1e',
    paddingBottom: responsiveHeight(2),
    borderRadius: 20,
    elevation: 5,
    gap: 10,
    borderWidth:1,
    borderColor:'#365450'
  },
  whiteFontDark:{
    color:"#fff"
  },
  uploadBtnDark: {
    backgroundColor:"#1e1e1e",
    borderWidth:2,
    borderColor:"#42ccb4",
    borderRadius: 10,
    width: responsiveWidth(42),
  },
  uploadBtnTextDark: {
    color:"#42ccb4",
  },
  downloadBtnDark: {
    borderRadius: 10,
    width: responsiveWidth(42),
  },
  proceedTermsTextDark:{
    width:'100%',
    color:'#fff',
    marginTop:responsiveHeight(2)
  },
  closeBtnDark: {
    position: 'absolute',
    top: responsiveHeight(0.9),
    // right:responsiveWidth(-12),
    // color: '#fff',
    backgroundColor:'#fff',
    borderRadius: 100,
    height: responsiveHeight(4),
    width: responsiveHeight(4),
    textAlign: 'center',
    zIndex: 1,
    padding: responsiveHeight(0.9),
    // padding:responsiveHeight(1)
  },
  closeIconDark:{
    fontSize:responsiveFontSize(2.3),
    verticalAlign:'middle',
    alignItems:'center',
    justifyContent:'center',
    color:'#1e1e1e'
  },
});
