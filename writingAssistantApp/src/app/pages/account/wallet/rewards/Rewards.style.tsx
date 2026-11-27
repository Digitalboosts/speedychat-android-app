import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const RewardsStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    height: responsiveHeight(100),
  },
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(3),
  },
  scratchCardContainer: {
    flex: 1,
    paddingHorizontal: responsiveWidth(3),
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    flexWrap: 'wrap',
    gap: responsiveHeight(2),
    paddingBottom: responsiveHeight(5)
  },
  scratchCardBox: {
    width: '47%',
  },
  backgroundView: {
    borderWidth: 1,
    borderColor: '#afafaf',
    position: 'absolute',
    height: responsiveHeight(22),
    width: '100%',
    backgroundColor: 'transparent',
    borderRadius: 15,
  },
  backgroundViewImg: {
    height: responsiveHeight(10),
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  textBox: {
    padding: responsiveWidth(3),
    position: 'relative',
    top: responsiveHeight(-3.2),
  },
  companyLogo: {
    height: responsiveHeight(4),
    width: responsiveHeight(4),
    borderRadius: 100,
    borderWidth: 1,
    borderColor: '#afafaf'
  },
  text1: {
    fontSize: responsiveFontSize(2.7),
    color: '#1e1e1e',
  },
  text2: {
    color: '#1e1e1e',
    marginTop: responsiveHeight(1),
    fontSize: responsiveFontSize(1.4),
  },
  text3: {
    fontSize: responsiveFontSize(2.7),
    color: '#1e1e1e',
    marginTop: responsiveHeight(3.2),
  },
  text4: {
    color: '#1e1e1e',
    marginTop: responsiveHeight(1),
    fontSize: responsiveFontSize(1.4),
  },
  scratchCard: {
    height: responsiveHeight(22),
    backgroundColor: 'transparent',
    borderRadius: 17,
  },

  // ------------ Modal -------------------
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: responsiveHeight(30),
  },
  modal: {
    height: responsiveHeight(22),
    width: '47%',
    backgroundColor: 'white',
    borderRadius: 17,
  },
  blurView: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    bottom: 0,
  },
  congratulationText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: responsiveFontSize(1.9),
    textAlign: 'center',
    position: 'absolute',
    top: responsiveHeight(31),
  },
  modalBody: {
    height: responsiveHeight(22),
  },
  modalScratchCardBox: {
    width: '100%',
  },
  modalScratchCard: {
    height: responsiveHeight(22),
  },
  modalCouponCard: {
    height: responsiveHeight(22),
    backgroundColor: 'transparent',
    width: '100%',
    position: 'absolute',
    alignSelf: 'center',
    zIndex: -1,
  },
  closeBtn: {
    position: 'absolute',
    bottom: responsiveHeight(2),
    right: responsiveWidth(45),
    left: responsiveWidth(45),
    backgroundColor: '#fff',
    color: '#1e1e1e',
    borderRadius: 100,
    height: responsiveHeight(3.8),
    width: responsiveHeight(3.8),
    textAlign: 'center',
    fontSize: responsiveFontSize(2.5),
    marginTop: responsiveHeight(1),
  },
  // -------------- Publisher Details --------------
  publisherDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  publisherLogoContainer: {
    height: responsiveHeight(8),
    width: responsiveHeight(8),
    borderWidth: 1,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#afafaf',
  },
  publisherLogo: {
    height: responsiveHeight(4.7),
    width: responsiveHeight(4.7),
  },
  publisherName: {
    color: '#1e1e1e',
  },
  // -------- Ad Heading -----------
  adHeadingContainer: {
    marginTop: responsiveHeight(2),
  },
  adHeading: {
    fontSize: responsiveFontSize(3),
    color: '#1e1e1e',
  },
  adDesc: {
    color: '#1e1e1e',
    lineHeight: 20,
  },
  adDetailsContainer: {
    marginTop: responsiveHeight(2),
  },
  modalFooter: {
    height: responsiveHeight(13),
    elevation: 1,
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(3),
  },

  // ------------ DARK MODE ------------------

  containerDark: {
    backgroundColor: '#181A20',
    height: responsiveHeight(100),
  },
});
