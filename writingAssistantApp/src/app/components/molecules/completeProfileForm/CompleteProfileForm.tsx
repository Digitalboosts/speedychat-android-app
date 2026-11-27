import React, { FunctionComponent, useState } from 'react';
import { View } from 'react-native';

// third party libraries
import { Input, Text } from 'react-native-elements';
import ReactNativePhoneInput from 'react-native-phone-input';

// internal imports
import { UploadPic } from '../../atoms/uploadPic/Upload';
import { HeaderOne } from '../../atoms/headerOne/HeaderOne';
import { CompleteProfileFormStyle } from './CompleteProfileForm.style';

export const CompleteProfileForm: FunctionComponent = () => {
  const [phone, setPhone] = useState('');
  const [profilePicture, setProfilePicture] = useState<string | null>(null);

  const handleContinue = () => {
  };

  const handleOnchange = () => {
  };

  const handleImageSelected = (selectedImage: string) => {
    setProfilePicture(selectedImage);
  };

  return (
    <View>
      <View style={CompleteProfileFormStyle.headerContainer}>
        <HeaderOne
          heading="Complete your profile 👋"
          description="Please enter profile. Don't worry, only you can see your personal data. No one else will be able to see it. Or you can skip it for now."
          onPress={handleContinue}
        />
      </View>
      <View style={CompleteProfileFormStyle.formContainer}>
        <UploadPic onImageSelected={handleImageSelected} />
        <Input
          label="Full Name"
          onChangeText={handleOnchange}
          placeholder="Full Name"
          keyboardType="email-address"
        />
        <Text style={CompleteProfileFormStyle.labelText}>Phone Number</Text>
        <ReactNativePhoneInput
          style={CompleteProfileFormStyle.phoneInput}
          textStyle={CompleteProfileFormStyle.phoneInputText}
          onChangePhoneNumber={phoneNumber => setPhone(phoneNumber)}
          initialCountry={'in'}
        />
      </View>
    </View>
  );
};
