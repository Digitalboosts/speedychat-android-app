import {StyleSheet} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export const UploadStyle = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: responsiveHeight(3),
  },
  imgContainer: {
    width:responsiveHeight(8),
    height:responsiveHeight(8),
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profilePic: {
    width:responsiveHeight(12),
    height:responsiveHeight(12),
    borderRadius: 50,
  },
  dummmyProfileContainer: {},
  dummyProfile: {
    width:responsiveHeight(12),
    height:responsiveHeight(12),
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editBtn: {
    top: -30,
    right: -45,
    backgroundColor: '#42ccb4',
    padding: responsiveWidth(1.3),
    borderRadius: 5,
  },
});
