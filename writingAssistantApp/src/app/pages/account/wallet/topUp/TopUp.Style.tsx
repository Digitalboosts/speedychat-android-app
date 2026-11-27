import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const TopUpStyle = StyleSheet.create({
  container: {
    backgroundColor: '#EAF9F7',
    height: '100%',
    paddingHorizontal: responsiveWidth(3),
  },
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
  },
  // ---------------- Payment Card Code is here ------------------

  // paymentMethod: {
  //   padding: responsiveWidth(4),
  //   borderRadius: 15,
  //   backgroundColor: '#ffffff',
  //   flexDirection: 'row',
  //   justifyContent: 'space-between',
  //   alignItems: 'center',
  // },
  // paymentMethodLeft: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   justifyContent: 'center',
  //   gap: responsiveWidth(2),
  // },
  // paymentMethodImage: {
  //   height: responsiveHeight(6),
  //   width: responsiveWidth(20),
  // },
  // paymentMethodName: {},
  // paymentMethodAmount: {
  //   color: '#212121',
  //   fontWeight: 'bold',
  // },

  // ---------------- Payment Card Code is above ------------------

  // ----------- ADS CONTAINER ----------
  adContainer: {
    height: responsiveHeight(18),
    justifyContent: 'space-between',
    paddingVertical: responsiveWidth(3),
  },

  topUpCard: {
    padding: responsiveWidth(4),
    borderRadius: 15,
    backgroundColor: '#ffffff',
    flex: 1,
  },
  topUpCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  numberText: {
    fontSize: responsiveFontSize(3.7),
    fontWeight: '900',
    color: '#212121',
  },
  buttonText: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    color: '#42ccb4',
    backgroundColor: '#EAF9F7',
    paddingHorizontal: responsiveWidth(2),
    borderRadius: 4,
  },
  draggableLine: {
    height: 2,
    backgroundColor: 'gray',
    position: 'absolute',
    top: 18,
    left: 0,
    right: 0,
  },
  draggableContainer: {
    position: 'relative',
    height: 10,
  },
  draggableCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#42ccb4',
    position: 'absolute',
    top: 8,
  },

  topUpGrid: {
    paddingVertical: responsiveHeight(1),
    flexDirection: 'column',
    marginTop: responsiveHeight(0),
  },
  topUpRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: responsiveHeight(2.4),
  },
  topUpAmountButton: {
    backgroundColor: '#EAF9F7',
    borderRadius: 10,
    height: responsiveHeight(8),
    width: responsiveWidth(25),
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: {
    borderColor: '#42ccb4', // Change to your preferred highlight color
    borderWidth: 2,
    // backgroundColor: 'lightblue', // Optional: change background color as well
  },
  topUpAmountText: {
    fontSize: responsiveFontSize(1.8),
    fontWeight: 'bold',
    color: "#1e1e1e",
    marginBottom: 6,
  },
  bonusText: {
    color: '#42ccb4',
    fontSize: responsiveFontSize(1.4),
  },
  mostPopularBadge: {
    position: 'absolute',
    top: -10, // Adjust this value as needed
    left: 3.5, // Adjust this value as needed
    padding: 3,
    backgroundColor: '#FFD700', // Gold background color
    color: '#000', // Black text color
    // fontWeight: 'bold',
    fontSize: responsiveFontSize(1), // Small font size
    borderRadius: 5,
    overflow: 'hidden',
    width: responsiveWidth(23.5),
    textAlign:'center',
    alignItems:'center',
    justifyContent:'center',
    alignContent:'center',
  },
  creditcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  // numberText: {
  //   // Your existing styles for numberText
  //   borderWidth: 1,
  //   borderColor: '#000',
  //   padding: 10,
  //   width: 100,
  //   textAlign: 'right', // Adjust text alignment if needed
  // },

  creditsText: {
    marginLeft: 10, // Adjust spacing as needed
  },

  addBalance: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: responsiveWidth(3),
    height: responsiveHeight(11),
  },

  // MODAL

  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    justifyContent: 'space-between',
    width: responsiveWidth(90),
    height: responsiveHeight(35),
    paddingHorizontal: responsiveWidth(4),
    paddingVertical: responsiveHeight(5),
    backgroundColor: '#ffffff',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color:'#1e1e1e'
    // marginBottom: 20,
  },
  input: {
    width: responsiveWidth(80),
    flexDirection: 'row',
    justifyContent: 'space-between',
    // padding: 20,
    // borderBottomWidth: 1,
    // borderBottomColor: '#1e1e1e',
  },
  phoneInput: {
    borderBottomWidth: 1,
    borderBottomColor: '#1e1e1e',
    paddingVertical: responsiveHeight(2),
    width: responsiveWidth(80),
  },
  phoneInputText: {
    fontSize: 16,
  },
  phoneInputTextDark: {
    fontSize: 16,
    color: "black",
  },

  phoneNumberLabel: {
    fontSize: 16,
  },
  editPhoneNumber: {
    fontSize: 16,
    color: '#007bff',
  },
  blurView: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  modal: {
    height: responsiveHeight(65),
    width: '95%',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: responsiveHeight(7),
    borderRadius: 20,
    elevation: 5,
    gap: 10,
  },
  modalBodyContainer: {
    width: responsiveWidth(85),
    height: responsiveHeight(46),
    marginTop: responsiveHeight(5),
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalBodyTop: {
    width: responsiveWidth(85),
    height: responsiveHeight(30),
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalBodyImage: {
    height: responsiveHeight(14),
    width: responsiveHeight(14),
  },
  modalBodyText: {
    textAlign: 'center',
  },
  modalBodyHeading: {
    fontSize: responsiveFontSize(2.3),
    textAlign: 'center',
    color: '#212121',
    fontWeight: '500',
  },
  cancelBtn: {
    width: responsiveWidth(40),
    borderRadius: 10,
    borderWidth: 1,
    backgroundColor: '#fff',
    borderColor: '#42ccb4',
  },
  cancelBtnText: {
    color: '#42ccb4',
    // textAlign: 'center',
    // padding: 10,
  },
  submitArea: {
    // flex: 1,
    flexDirection: 'row',
    height: responsiveHeight(8),
    gap: 8
  },
  firstBtn: {
    width: responsiveWidth(90),
    borderRadius: 10,
  },
  firstBtnDisabled: {
    backgroundColor: '#303134',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  firstBtnSubmit:{
    width: responsiveWidth(40),
    borderRadius: 10,
  },

  //   --------------DARK MODE
  containerDark: {
    backgroundColor: '#181A20',
    height: '100%',
    paddingHorizontal: responsiveWidth(3),
  },
  paymentMethodDark: {
    padding: responsiveWidth(4),
    borderRadius: 15,
    backgroundColor: '#363636',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  paymentMethodNameDark: {
    color: '#fff',
  },
  paymentMethodAmountDark: {
    color: '#fff',
    fontWeight: 'bold',
  },
  topUpCardDark: {
    padding: responsiveWidth(4),
    borderRadius: 15,
    backgroundColor: '#363636',
    marginTop: responsiveHeight(2),
    flex: 1,
  },


  buttonTextDark: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    color: '#42ccb4',
    backgroundColor: '#181A20',
    paddingHorizontal: responsiveWidth(2),
    borderRadius: 4,
  },
  firstBtnDark: {
    width: responsiveWidth(90),
    borderRadius: 10,
  },
  firstBtnSubmitDark:{
    width: responsiveWidth(40),
    borderRadius: 10,
  },

  numberTextDark: {
    fontSize: responsiveFontSize(3.7),
    fontWeight: '900',
    color: '#fff',
  },
  topUpAmountButtonDark: {
    backgroundColor: '#181A20',
    borderRadius: 10,
    height: responsiveHeight(8),
    width: responsiveWidth(25),
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputContainer: {
    height: responsiveHeight(9.5),
    justifyContent: 'space-between',
    marginBottom: responsiveHeight(2.8),
  },
  labelText: {
    fontWeight: 'bold',
    color: '#212121',
    marginLeft: 4,
    marginBottom: 5,
  },

  labelTextDark: {
    fontWeight: 'bold',
    color: '#ffffff',
    marginLeft: 4,
    marginBottom: 5,
  },
  mostPopularBadgeDark:{
    position: 'absolute',
    top: -10, // Adjust this value as needed
    left: 3.5, // Adjust this value as needed
    padding: 3,
    backgroundColor: '#FFD700', // Gold background color
    color: '#000', // Black text color
    // fontWeight: 'bold',
    fontSize: responsiveFontSize(1), // Small font size
    borderRadius: 5,
    overflow: 'hidden',
    width: responsiveWidth(23.5),
    textAlign:'center',
    alignItems:'center',
    justifyContent:'center',
    alignContent:'center',
  },
  creditsTextDark:{
    color:'#fff'
  },
  topUpAmountTextDark:{
    fontSize: responsiveFontSize(1.8),
    fontWeight: 'bold',
    color: "#d3d3d3",
    marginBottom: 6,
  },
  // MODAL
  modalDark: {
    height: responsiveHeight(65),
    width: '95%',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#181A20',
    paddingVertical: responsiveHeight(7),
    borderRadius: 20,
    elevation: 5,
    gap: 10,
  },
  modalBodyHeadingDark: {
    fontSize: responsiveFontSize(2.3),
    textAlign: 'center',
    color: '#fff',
    fontWeight: '500',
  },
  modalBodyTextDark: {
    textAlign: 'center',
    color: 'grey',
  },
  cancelBtnDark: {
    width: responsiveWidth(40),
    borderRadius: 10,
    borderWidth: 1,
    backgroundColor: '#fff',
    borderColor: '#42ccb4',
  },
});
