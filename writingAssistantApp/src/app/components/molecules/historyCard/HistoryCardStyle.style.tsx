import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const HistoryBoxStyle = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(5),
    marginVertical: responsiveHeight(0.8),
  },
  historyBox: {
    width: responsiveWidth(90),
    height: responsiveHeight(8),
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  historyBoxContainer: {
    gap: 7
  },
  historyBoxTop: {
  },
  historyheading: {
    color: '#000000',
    fontWeight: 'bold',
  },
  historyTimestamp: {
    fontSize: responsiveFontSize(1.2)
  },
  box2: {
    width: responsiveWidth(20),
    height: responsiveHeight(8),
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'flex-end',
    position: 'absolute',
    right: 0,
    padding: 10,
    borderRadius: 15,
  },
  text: {
    color: 'white',
    textAlign: 'center',
  },
  box3: {
    width: 300,
    height: 50,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    padding: 10,
    position: 'absolute',
  },
});
