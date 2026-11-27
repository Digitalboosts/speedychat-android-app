import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const ChatWindowStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  headingContainer: {
    height: responsiveHeight(8),
    paddingHorizontal: responsiveWidth(3),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderColor: '#f7f7f7',
  },
  headingContainerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dailylimit:{
    fontSize: 12,
  },
  headingContainerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap:20,
  },
  logo: {
    height: responsiveHeight(3),
    width: responsiveWidth(35),
    marginLeft: responsiveWidth(4),
    objectFit: 'contain'
  },
  heading: {
    fontWeight: '700',
    fontSize: responsiveFontSize(2.5),
    color: '#212121',
  },
  chatContainer: {
    paddingHorizontal: responsiveWidth(3),
    flex: 1,
  },
  chat: {
    paddingBottom: responsiveHeight(2),
  },
  scrollView: {
    flex: 1,
    marginBottom: 10,
  },
  messageBoxContainerReq: {
    alignSelf: 'flex-end',
    backgroundColor: '#42ccb4',
    color: '#fff',
    paddingHorizontal: responsiveWidth(7),
    paddingVertical: responsiveWidth(3),
    marginVertical: responsiveHeight(2),
    borderRadius: 17,
    borderBottomRightRadius: 7,
    fontSize: responsiveFontSize(1.8),
    width: responsiveWidth(80),
    lineHeight: responsiveHeight(2.5),
  },
  messageBoxContainerRes: {
    width: responsiveWidth(80),
    alignSelf: 'flex-start',
    backgroundColor: '#F5F5F5',
    marginVertical: responsiveHeight(1),
    borderRadius: 17,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(7),
    paddingVertical: responsiveWidth(3),
    borderTopLeftRadius: 7,
    color: '#1e1e1e',
    fontSize: responsiveFontSize(1.8),
    lineHeight: responsiveHeight(2.5),
  },

  messageActionsContainer: {
    alignSelf: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 1,
    fontSize: 5,
    marginRight: responsiveWidth(15),
  },

  messageActions: {
    paddingHorizontal: 5,
  },
  messageLimitSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(20),
    marginLeft: 10,
    gap: 5,
  },
  limitText: {
    fontSize: responsiveFontSize(1.5),
  },
  messageIcon: {
    height: 10,
    width: 10,
    borderRadius: 50,
    backgroundColor: '#42ccb4',
  },

  actionIcon: {
    height: responsiveHeight(5),
    width: responsiveWidth(5),
    fontSize: 20,
  },
  stopTypingButton: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 5,
    alignSelf: 'flex-end',
    margin: 10,
    borderWidth: 1,
    borderColor: '#DCF8C6',
  },
  inputBoxContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputBoxInner: {
    borderColor: '#f9f9f9',
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: responsiveHeight(1),
    backgroundColor: '#f7f7f7',
    borderRadius: 36,
    paddingHorizontal: responsiveWidth(2),
    paddingVertical: responsiveHeight(0.5),
    marginHorizontal: responsiveWidth(2.5),
  },
  inputBoxInnerFocused: {
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: responsiveHeight(1),
    backgroundColor: '#42ccb442',
    width: responsiveWidth(95),
    borderRadius: 36,
    paddingHorizontal: responsiveWidth(2),
    paddingVertical: responsiveHeight(0.5),
    marginHorizontal: responsiveWidth(2.5),
    borderWidth: 1,
    borderColor: '#42ccb4',
  },
  uploadFileButton: {
    marginLeft: responsiveWidth(2),
  },
  inputBox: {
    flex: 1,
    borderRadius: 16,
    paddingHorizontal: responsiveWidth(4),
    paddingVertical: responsiveHeight(0),
    marginHorizontal: responsiveWidth(2.5),
  },
  stopButton: {
    backgroundColor: '#CC3232',
    height: 50,
    width: 50,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButton: {
    backgroundColor: '#42ccb4',
    height: 50,
    width: 50,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#42ccb4',
  },
  sendButtonDisabled: {
    backgroundColor: '#303134',
    height: 50,
    width: 50,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonText: {
    color: '#ffffff',
  },
  messageBoxReqCode: {
    borderWidth: 1,
  },
  messageBoxResCode: {
    backgroundColor: '#e7e7e7',
    color: '#000000',
    padding: 16,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 18,
    borderBottomRightRadius: 18,
    borderBottomLeftRadius: 18,
    fontSize: 16,
    marginBottom: 8,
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
    bottom: 0,
  },
  modal: {
    height: '85%',
    width: '90%',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: 30,
    borderRadius: 30,
    elevation: 5,
    gap: 10,
  },
  modalHeadingContainer: {
    width: responsiveWidth(75),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalHeading: {
    fontSize: responsiveFontSize(3),
    fontWeight: 'bold',
  },
  fileCardContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  fileCard: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 7,
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: responsiveWidth(75)
  },
  hashContainer: {
    backgroundColor: '#42ccb442',
    borderRadius: 50,
    height: responsiveHeight(5),
    width: responsiveHeight(5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  hash: {
    fontSize: responsiveFontSize(2.3),
    color: '#42ccb4',
  },
  modalFileText: {
    fontSize: 16,
    marginBottom: 5,
  },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',  // Semi-transparent background
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginVertical: 10,
  },

  // BOX COMPO -----------------------------------------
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

  // FLOATING CARD
  floatingBox: {
    width: responsiveWidth(80),
    backgroundColor: '#cef2ec',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    zIndex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectedFileNameActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 15,
  },
  preview: {
    fontSize: responsiveFontSize(1.3),
  },
  closeFloat: {
    color: '#42ccb4',
  },
  selectedFileName: {
    fontSize: responsiveFontSize(1.3),
    fontWeight: 'bold',
    color: '#333',
  },
  scrollArrow: {
    position: 'absolute',
    right: 10,
    bottom: responsiveHeight(15), 
    backgroundColor: 'rgba(0, 0, 0, 0.6)', 
    borderRadius: 50, 
    padding: 10,
  },


  HumanizeBtnContainer:{
    width: responsiveHeight(2),
    height: responsiveHeight(2),
  },

  humanizeBtn: {
    backgroundColor: '#42ccb4',
    width: responsiveHeight(3),
    height: responsiveHeight(3),
    borderRadius: responsiveWidth(100),
    alignItems: 'center',
    justifyContent: 'center',
  },
  userMessage: {
    fontSize: 14,
    color: "#333", // Dark text for light mode
    marginVertical: 10,
    textAlign: "left",
  },
  
  userMessageDark: {
    fontSize: 14,
    color: "#fff", // Light text for dark mode
    marginVertical: 10,
    textAlign: "left",
  },


  // ------------ DARK MODE ------------------

  containerDark: {
    flex: 1,
    backgroundColor: '#181A20',
  },
  headingContainerDark: {
    height: responsiveHeight(8),
    paddingHorizontal: responsiveWidth(3),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderColor: '#365450',
  },
  messageBoxContainerReqDark: {
    alignSelf: 'flex-end',
    backgroundColor: '#365450',
    color: '#fff',
    paddingHorizontal: responsiveWidth(7),
    paddingVertical: responsiveWidth(3.5),
    marginVertical: responsiveHeight(2),
    borderRadius: 15,
    borderBottomRightRadius: 7,
    fontSize: responsiveFontSize(1.8),
    width: responsiveWidth(80),
    lineHeight: responsiveHeight(2.5),
  },
  messageBoxContainerResDark: {
    width: responsiveWidth(80),
    alignSelf: 'flex-start',
    backgroundColor: '#202124',
    marginVertical: responsiveHeight(1),
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(7),
    paddingVertical: responsiveWidth(3.5),
    borderTopLeftRadius: 7,
    color: '#ffffff',
    fontSize: responsiveFontSize(1.8),
    lineHeight: responsiveHeight(2.5),
  },

  limitTextDark: {
    color: '#fff',
  },
  inputBoxInnerDark: {
    borderColor: '#f9f9f9',
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: responsiveHeight(1),
    backgroundColor: 'grey',
    borderRadius: 36,
    paddingHorizontal: responsiveWidth(2),
    paddingVertical: responsiveHeight(0.5),
    marginHorizontal: responsiveWidth(2.5),
    borderWidth: 1,
  },
  inputBoxFocusedDark: {
    flex: 1,
    borderRadius: 16,
    paddingHorizontal: responsiveWidth(4),
    paddingVertical: responsiveHeight(0),
    marginHorizontal: responsiveWidth(2.5),
  },
  inputBoxFocused: {
    flex: 1,
    borderRadius: 16,
    paddingHorizontal: responsiveWidth(4),
    paddingVertical: responsiveHeight(0),
    marginHorizontal: responsiveWidth(2.5),
  },
  inputBoxInnerFocusedDark: {  
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: responsiveHeight(1),
    backgroundColor: '#365450',
    width: responsiveWidth(95),
    borderRadius: 36,
    paddingHorizontal: responsiveWidth(2),
    paddingVertical: responsiveHeight(0.5),
    marginHorizontal: responsiveWidth(2.5),
    borderWidth: 1,
    borderColor: '#42ccb4',
  },
  inputBoxDark: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: 'grey',
    paddingHorizontal: responsiveWidth(4),
    paddingVertical: responsiveHeight(0),
    marginHorizontal: responsiveWidth(2.5),
    color: '#fff',
  },
  modalDark: {
    height: '85%',
    width: '90%',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#365450',
    paddingVertical: 30,
    borderRadius: 30,
    elevation: 5,
    gap: 10,
  },
  modalFileTextDark: {
    fontSize: 16,
    marginBottom: 5,
    color: '#ffffff',
  },
  modalHeadingDark: {
    fontWeight: 'bold',
    fontSize: responsiveFontSize(3),
    color: '#ffffff',
  },
});
