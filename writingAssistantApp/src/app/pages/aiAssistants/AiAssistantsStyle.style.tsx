import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const AiAssistantsStyle = StyleSheet.create({
  container: {
    backgroundColor: '#EAF9F7',
    flex: 1,
  },
  // -------------------- HEADER ----------------------
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(3),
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
  categoryBtns: {
    height: responsiveHeight(7),
    paddingVertical: responsiveHeight(2),
    paddingHorizontal: responsiveWidth(3),
  },
  categoryBoxContainer: {
    height: responsiveHeight(81),
  },
  categoryBox: {
    paddingBottom: responsiveHeight(10),
  },
  categoryBoxAll: {
  },
  lastBox: {
    marginBottom: responsiveHeight(12)
  },
  categoryHeading: {
    paddingHorizontal: responsiveWidth(3),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryHeadingText: {
    fontWeight: 'bold',
    color: '#000000',
    marginVertical: responsiveFontSize(2),
  },
  categoryHeadingBtn: {
  },
  subCategoryBox: {
    paddingHorizontal: responsiveWidth(3),
  },

  // FLAT LIST
  singleCategoryBoxContainer: {
    height: responsiveHeight(81),
  },
  singleSubCategoryBox: {
    flexDirection: 'row',
    paddingHorizontal: responsiveWidth(3),
    flexWrap: 'wrap',
    gap: responsiveWidth(2.75),
  },
  categoryContainer: {
    marginRight: responsiveWidth(0),
    marginBottom: responsiveHeight(2),
    borderWidth: 1,
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    flex: 1,
    backgroundColor: '#181A20',
  },
  categoryHeadingTextDark: {
    fontWeight: 'bold',
    color: '#ffffff',
    marginVertical: responsiveFontSize(2),
  },
});
