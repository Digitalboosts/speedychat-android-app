import {StyleSheet} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export const PaymentMethodStyle = StyleSheet.create({
  container: {
    backgroundColor: '#EAF9F7',
    height: responsiveHeight(100),
    paddingHorizontal: responsiveWidth(3),
  },
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
  },
  paymentMethods: {
    // borderWidth:1,
  },
  paymentMethodType: {
    textAlign: 'center',
    marginVertical: responsiveHeight(2),
  },
  paymentMethodCardBox: {
    backgroundColor: 'white',
    paddingHorizontal: responsiveWidth(3),
    paddingVertical: responsiveWidth(3),
    borderRadius: 10,
    // gap:responsiveHeight(2)
  },
  paymentMethodCardBoxCompo: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#EFEFEF',
    paddingVertical: responsiveHeight(1.5),
  },
  paymentMethodCardBoxLeft: {
    // borderWidth:1,
    width: responsiveWidth(68),
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveWidth(3),
  },
  imageBox: {
    borderWidth: 1,
    borderColor: '#EFEFEF',
    padding: responsiveWidth(3),
    borderRadius: 10,
  },
  image: {
    width: responsiveWidth(12),
    height: responsiveHeight(2),
  },
  primaryText:{
    fontWeight:'700'
  },
  secondaryText:{
    color:'grey'
  },
  paymentMethodCardBoxRight: {
    // borderWidth:1,
    width: responsiveWidth(20),
    justifyContent: 'center',
  },
  actionBtnText: {
    color: '#42ccb4',
    textAlign: 'right',
  },

  // Expandable Box
  expandableBox: {
    // flexDirection: 'row',
    // borderBottomWidth: 1,
    // borderColor: '#EFEFEF',
    // paddingVertical: responsiveHeight(1.5),
  },
  input: {
    borderWidth: 0.7,
    borderRadius: 10,
    paddingHorizontal: responsiveWidth(5),
  },
  expandableText:{
    fontSize:responsiveFontSize(1.5),
    color:'grey',
    textAlign:'center',
    marginVertical:responsiveHeight(1)
  },
  addButton: {
    backgroundColor: '#42ccb4',
    padding: responsiveHeight(1.8),
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: responsiveWidth(4),
  },
  addButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 16,

  },





  // ------------ DARK MODE ------------------
  addButtonDark: {
    backgroundColor: '#365450',
    padding: responsiveHeight(1.8),
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: responsiveWidth(4),
  },
  addButtonTextDark: {
    color: '#42ccb4',
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 16,
  },
});
