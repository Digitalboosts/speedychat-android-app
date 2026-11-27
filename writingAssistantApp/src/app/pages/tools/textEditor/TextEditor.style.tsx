import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const TextEditorStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    height: '100%',
  },
  headingContainer: {
    height: responsiveHeight(14),
    paddingHorizontal: responsiveWidth(3),
    justifyContent: 'center',
    gap: responsiveHeight(2),
  },
  headingTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heading: {
    fontSize: responsiveFontSize(3),
    width: responsiveWidth(80),
    marginLeft: responsiveWidth(4),
    fontWeight: '600',
    color: '#1e1e1e',
  },
  description: {
    color: '#1e1e1e',
  },

  playgroundContainer: {
    height: responsiveHeight(12)
  },
  toolbar: {
    backgroundColor: '#1e1e1e',
    width: '100%',
  },
  editorContainer: {
    paddingTop: responsiveHeight(2.5),
    height: responsiveHeight(63),
    paddingBottom: responsiveHeight(6),
  },

  btnContainer: {
    paddingHorizontal: responsiveWidth(3),
    justifyContent: 'center',
    height: responsiveHeight(11),
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    backgroundColor: '#181A20',
    flex: 1,
    height: '100%',
  },
  headingDark: {
    fontSize: responsiveFontSize(2.5),
    width: responsiveWidth(90),
    marginLeft: responsiveWidth(4),
    fontWeight: '600',
    color: '#fff',
  },
  descriptionDark: {
    color: '#fff',
  },
});
