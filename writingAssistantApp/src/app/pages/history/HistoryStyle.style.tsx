import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const HistoryStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    height: responsiveHeight(100),
    paddingHorizontal: responsiveWidth(3),
  },
  containerDark: {
    backgroundColor: '#181A20',
    height: responsiveHeight(100),
    paddingHorizontal: responsiveWidth(3),
  },
  headingContainer: {
    height: responsiveHeight(8),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  back: {},
  heading: {
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: responsiveFontSize(2.5),
    color: '#212121',
    marginLeft: responsiveWidth(4),
  },
  headingBox: {
    flex: 1,
  },
  itemDelBox: {
    justifyContent: 'center',
  },
  logo: {
    height: responsiveHeight(3),
    width: responsiveHeight(3),
  },
  headingActions: {
    flexDirection: 'row',
    gap: responsiveWidth(5),
  },
  noHistoryContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  noHistoryText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  historyContainer: {
    marginVertical: responsiveHeight(1),
  },

  historyBox: {
    width: responsiveWidth(95),
    height: responsiveHeight(8),
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  historyBoxDark: {
    width: responsiveWidth(95),
    height: responsiveHeight(8),
    backgroundColor: '#365450',
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  historyBoxContainer: {
    gap: 7,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  historyBoxTop: {},
  historyHeading: {
    color: '#000000',
    fontWeight: 'bold',
  },
  headingText: {
    color: '#1e1e1e',
    fontWeight: '600',
  },
  timeText: {
    color: '#1e1e1e',
    fontSize: responsiveFontSize(1.6),
  },

  // ------------ DARK MODE -------------
  headingDark: {
    fontWeight: '700',
    fontSize: responsiveFontSize(2.5),
    color: '#ffffff',
    justifyContent: 'center',
    marginLeft: responsiveWidth(4),
  },
  noHistoryContainerDark: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  noHistoryTextDark: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  headingTextDark: {
    color: '#fff',
    fontWeight: '600',
  },
  timeTextDark: {
    color: '#fff',
    fontSize: responsiveFontSize(1.6),
  },
});
