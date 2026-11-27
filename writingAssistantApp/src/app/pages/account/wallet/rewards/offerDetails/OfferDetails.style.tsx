import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const OfferDetailsStyle = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    height: responsiveHeight(100),
  },
  heading: {
    height: responsiveHeight(8),
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(3),
  },
  modalHeading: {
    height: responsiveHeight(30),
  },
  modalHeadingText: {
    paddingVertical: responsiveHeight(4),
    paddingHorizontal: responsiveWidth(3),
    position: 'absolute',
    zIndex: 1,
  },
  modalBg: {
    height: responsiveHeight(30),
    width: responsiveWidth(100),
  },
  modalContainer: {
    height: responsiveHeight(87),
  },
  modalBody: {
    padding: responsiveWidth(3),
  },
  // -------------- Publisher Details --------------
  publisherDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  publisherLogoContainer: {
    height: responsiveHeight(7),
    width: responsiveHeight(7),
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
    fontSize: responsiveFontSize(2),
    fontWeight: '500',
  },
  expirationStatusActive: {
    backgroundColor: '#42ccb4',
    color: '#fff',
    width: responsiveWidth(15),
    textAlign: 'center',
    borderRadius: 50,
    paddingVertical: responsiveHeight(0.4),
    marginTop: responsiveHeight(1),
  },
  expirationStatusExpired: {
    backgroundColor: '#F5F5F5',
    width: responsiveWidth(15),
    textAlign: 'center',
    borderRadius: 10,
    paddingVertical: responsiveHeight(0.4),
    marginTop: responsiveHeight(1),
  },
  expiryDateHeading: {
    fontWeight: '600',
    color: '#1e1e1e',
    marginTop: responsiveHeight(1),
  },
  expiryDate: {
    color: '#1e1e1e',
    marginTop: responsiveHeight(0.3),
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
  accordionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: responsiveHeight(2),
    color: '#1e1e1e',
  },
  accordionHeadingText: {
    fontSize: responsiveFontSize(1.9),
    fontWeight: '500',
    color: '#1e1e1e',
  },
  adDetailsContainer: {
    marginTop: responsiveHeight(2),
    borderBottomWidth: 1,
    borderBottomColor: '#A2A2A2',
    paddingBottom: responsiveHeight(2),
  },
  accordionContent: {
    flexDirection: 'row',
  },
  accordionContentText: {
    color: '#1e1e1e',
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
  publisherNameDark: {
    color: '#fff',
  },
  adHeadingDark: {
    fontSize: responsiveFontSize(3),
    color: '#fff',
  },
  adDescDark: {
    color: '#fff',
    lineHeight: 20,
  },
  expiryDateHeadingDark: {
    fontWeight: '600',
    color: '#fff',
    marginTop: responsiveHeight(1),
  },
  expiryDateDark: {
    color: '#fff',
    marginTop: responsiveHeight(0.3),
  },
  accordionHeadingDark: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: responsiveHeight(2),
    color: '#fff',
  },
  accordionHeadingTextDark: {
    fontSize: responsiveFontSize(1.9),
    fontWeight: '500',
    color: '#fff',
  },
  accordionContentTextDark: {
    color: '#fff',
  },
});
