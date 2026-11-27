import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const WalletStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    height: responsiveHeight(100),
  },
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(3),
  },

  mainContainer: {
    flexDirection: 'row',
    paddingHorizontal: responsiveWidth(3),
    justifyContent: 'space-between',

  },
  walletContainer: {
    width: '48%',
    elevation: 1,
    borderRadius: 10,
    alignItems: 'center',
    // height: responsiveHeight(20),
    paddingVertical: responsiveHeight(2.5),
    justifyContent: 'space-between',
    // borderWidth:1,
    // borderColor:'blue'
  },
  walletBalanceShow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    width: '100%',
    // borderWidth:1,
    // borderColor:'red'
  },
  walletHeading: {
    color: '#ffffff',
    paddingHorizontal: responsiveWidth(3.7),
  },
  credit: {
    paddingHorizontal: responsiveWidth(3.7),
    paddingBottom: responsiveWidth(3.7),
    fontSize: responsiveFontSize(3.7),
    color: '#ffffff',
    fontWeight: '900',
  },
  walletAction: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(3.7),
    paddingTop: responsiveWidth(2.7),
    borderTopWidth: 1,
    borderTopColor: '#ffffff',
    // borderWidth:1,
    // borderColor:'red'
  },
  addMoney: {
    color: '#ffffff',
    textAlignVertical: 'center',
  },

  // --------------- Reward Container
  rewardContainer: {
    width: '48%',
    elevation: 1,
    borderRadius: 10,
    alignItems: 'center',
    // height: responsiveHeight(20),
    paddingVertical: responsiveHeight(2.5),
  },

  // TAB PAGE STYLE
  tabContainer: {
    height: responsiveHeight(9),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  tabPage: {
    justifyContent: 'center',
    alignItems: 'center',
    width: responsiveWidth(50),
    borderBottomWidth: 0,
    borderBottomColor: 'grey',
  },
  tabPageSelected: {
    justifyContent: 'center',
    alignItems: 'center',
    width: responsiveWidth(50),
    borderBottomWidth: 2,
    borderBottomColor: '#42ccb4',
  },

  // CREDIT SPENT
  contactContainer: {
    gap: responsiveHeight(2),
    paddingHorizontal: responsiveWidth(3),
  },
  contactCard: {
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 10,
    paddingVertical: responsiveHeight(2.5),
    paddingHorizontal: responsiveWidth(4.5),
    flexDirection: 'row',
    gap: responsiveWidth(4),
  },
  contactText: {
    fontWeight: 'bold',
    color: '#1e1e1e',
    fontSize: responsiveFontSize(2),
  },

  // TRANSACTION CONTAINER

  transcationContainer: {
    marginVertical: responsiveHeight(1),
    paddingHorizontal: responsiveWidth(3),
    height: responsiveHeight(59),
    // borderWidth:1,
  },

  //   TANSACTION CARD
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    padding: responsiveHeight(2),
    borderRadius: 10,
    backgroundColor: '#EAF9F7',
  },
  transactionCardLeft: {
    width: responsiveWidth(60),
  },
  transactionCardLeftParticular: {
    color: '#1e1e1e',
  },
  timeStamp: {
    marginTop: responsiveHeight(1),
    fontSize: responsiveFontSize(1.4),
  },
  transactionCardRight: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: responsiveWidth(26),

  },

  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderWidth:1,
  },
  modalContent: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    elevation: 5,
  },
  modalTitle: {
    fontSize: responsiveFontSize(2.5),
    fontWeight: 'bold',
    marginBottom: 10,
    color:'#1E1E1E'
  },
  modalText: {
    fontSize: 16,
    marginBottom: 5,
    color:'#1E1E1E',
    paddingVertical:responsiveHeight(1)
  },
  firstBtn: {
    width: responsiveWidth(70),
    borderRadius: 100,
    backgroundColor: '#42ccb4',
  },
  firstBtnText: {
    color: '#fff',
  },


  // ------------ DARK MODE ------------------

  containerDark: {
    backgroundColor: '#181A20',
    height: responsiveHeight(100),
  },

  tabPageDark: {
    justifyContent: 'center',
    alignItems: 'center',
    width: responsiveWidth(50),
    borderBottomWidth: 0,
    borderBottomColor: 'grey',
  },
  tabPageSelectedDark: {
    justifyContent: 'center',
    alignItems: 'center',
    width: responsiveWidth(50),
    borderBottomWidth: 2,
    borderBottomColor: '#42ccb4',
  },
  transactionCardDark: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    padding: responsiveHeight(2),
    borderRadius: 10,
    backgroundColor: '#363636',
  },
  transactionCardLeftParticularDark: {
    color: '#fff',
  },
  timeStampDark: {
    marginTop: responsiveHeight(1),
    fontSize: responsiveFontSize(1.4),
    color: '#fff',
  },
  firstBtnDark: {
    width: responsiveWidth(70),
    borderRadius: 100,
    backgroundColor: '#1e1e1e',
    borderWidth: 1,
    borderColor: '#42ccb4',
  },
  firstBtnTextDark: {
    color: '#42ccb4',
  },
});
