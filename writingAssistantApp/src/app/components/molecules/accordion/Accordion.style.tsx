import { StyleSheet } from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export const AccordionStyle = StyleSheet.create({
  accordionContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#e4e6e9',
  },
  accordionQuestionBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(3),
    paddingVertical: responsiveHeight(2.5),
  },
  accordionQuestionText: {
    fontWeight: '500',
    color: '#42ccb4',
  },
  accordionAnswerBox: {
    paddingBottom: responsiveHeight(2),
    overflow: 'hidden',
    paddingHorizontal: responsiveWidth(3),
  },
  accordionAnswerText: {
    fontWeight: '500',
    color: '#1E1E1E',
  },
  expendIcon: {
    fontSize: responsiveFontSize(2),
    color: '#1e1e1e',
  },

  // ------------ DARK MODE ------------------

  accordionContainerDark: {
    borderBottomWidth: 1,
    borderBottomColor: '#365450',
  },

  accordionQuestionTextDark: {
    fontWeight: '500',
    color: '#42ccb4',
  },
  accordionAnswerTextDark: {
    fontWeight: '500',
    color: '#e4e6e9',
  },
  expendIconDark: {
    fontSize: responsiveFontSize(2),
    color: '#fff',
  },
});
