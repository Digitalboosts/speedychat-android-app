import {StyleSheet} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export const ScannerStyle = StyleSheet.create({
  container: {
    backgroundColor: '#363636',
    height: responsiveHeight(100),
  },
  centerText: {
    fontSize: 18,
    padding: 32,
    color: '',
  },
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(3),
  },
  heading2: {
    position: 'absolute',
    color: '#fff',
    fontSize: responsiveFontSize(2.8),
    fontWeight: '600',
    top: responsiveHeight(10),
    alignSelf: 'center',
  },
  cameraContainer: {
    height: responsiveHeight(92),
  },
  scannerAnimationContainer: {
    position: 'absolute',
    height: responsiveHeight(100),
    width: responsiveWidth(100),
    backgroundColor: '#000',
    opacity: 0.5,
  },
  scannerAnimationBox: {
    borderWidth: 1,
    borderColor: '#42CCB4',
    height: responsiveHeight(30),
    width: responsiveHeight(30),
    position: 'relative',
    left: '50%', 
    top: '50%', 
    marginLeft: -(responsiveHeight(30) / 2), 
    marginTop: -(responsiveHeight(30) / 2), 
    borderRadius: 10,
  },
  scanLine: {
    position: 'relative',
    borderTopWidth: 10,
    borderTopColor: '#42CCB4',
    width: '100%',
  },
  scannerAnimationBoxSuccess: {
    height: responsiveHeight(30),
    width: responsiveHeight(30),
    position: 'relative',
    left: '50%', 
    top: '50%', 
    marginLeft: -(responsiveHeight(30) / 2), 
    marginTop: -(responsiveHeight(30) / 2), 
    justifyContent: 'center',
    alignItems: 'center',
  },
  successImage: {
    height: responsiveHeight(12),
    width: responsiveHeight(12),
  },
  headingText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: 'rgb(0,122,255)',
  },
  textBold: {
    fontWeight: '500',
    color: '#000',
  },
  buttonText: {
    fontSize: 15,
    color: 'rgb(0,122,255)',
  },
  buttonTouchable: {
    padding: 16,
  },
  bottomContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
  scrollView: {
    maxHeight: responsiveHeight(30),
  },
  responseText: {
    fontSize: 16,
  },
  square: {
    width: 70,
    height: 70,
    backgroundColor: 'red',
  },

  slideUp: {
    position: 'absolute',
    height: 'auto',
    width: responsiveWidth(100),
    bottom: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingVertical: responsiveHeight(4),
    paddingHorizontal: responsiveWidth(6),
    justifyContent:'space-between'
  },
  resBox: {
    backgroundColor: '#AEE9DF',
    padding: responsiveHeight(2),
    marginBottom: responsiveHeight(1),
    borderRadius: 10,
    flexDirection: 'row',
  },
  resContentBox: {
    width: responsiveWidth(58),
    marginHorizontal:responsiveWidth(5)
  },
  resContentHeading: {
    color: '#1e1e1e',
    fontWeight: '900',
  },
  resContent: {
    color: '#1e1e1e',
  },
});
