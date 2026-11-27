import React, { useState } from 'react';
import { View, TouchableOpacity, Image } from 'react-native';

// third party libraries
import { useSelector } from 'react-redux';
import ImagePicker, { Image as ImageType } from 'react-native-image-crop-picker';

// internal imports
import Icons from '../../icons/Icons';
import { UploadStyle } from './Upload.style';
const profileImg = require('../../../../assets/images/dummyUser.webp');

interface ProfilePicturePickerProps {
  onImageSelected: (imageUri: any) => void;
  customStyle?: any;
}

export const UploadPic: React.FC<ProfilePicturePickerProps> = ({
  onImageSelected,
  customStyle,
}) => {
  const { user } = useSelector((store: any) => store.AuthReducer);
  const [profilePicture, setProfilePicture] = useState<string | null>(
    user.profile_image,
  );

  const handleChooseImage = async () => {
    try {
      const image: ImageType = await ImagePicker.openPicker({
        cropping: true,
        cropperCircleOverlay: true,
        mediaType: 'photo',
      });

      setProfilePicture(image.path);
      onImageSelected(image); 
    } catch (error) {
    }
  };

  return (
    <View style={[UploadStyle.container, customStyle?.container]}>
      <TouchableOpacity
        style={[UploadStyle.imgContainer, customStyle?.imgContainer]}
        onPress={handleChooseImage}>
        {profilePicture ? (
          <Image
            style={[UploadStyle.profilePic, customStyle?.profilePic]}
            source={{ uri: profilePicture }}
          />
        ) : (
          <View style={UploadStyle.dummmyProfileContainer}>
            <Image style={UploadStyle.dummyProfile} source={profileImg} />
          </View>
        )}
      </TouchableOpacity>
      <View style={[UploadStyle.editBtn, customStyle?.editBtn]}>
        <Icons name="edit" color="white" size={14} />
      </View>
    </View>
  );
};
