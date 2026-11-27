import {StyleSheet} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export const AddNewBankStyle = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    height: responsiveHeight(100),
    paddingHorizontal: responsiveWidth(3),
  },
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
  },
  input: {
      borderWidth: 0.7,
      borderRadius: 10,
      paddingHorizontal: responsiveWidth(5),
      height:responsiveHeight(6),
      marginBottom:responsiveHeight(2)
    },

  addButtonInactive:{
    backgroundColor: 'grey',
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
