import { View } from 'react-native';

// internal imports
import { HeaderOne } from '../../atoms/headerOne/HeaderOne';
import { OtpVerficationFormStyle } from './OtpVerificationForm.style';

export const OtpVerficationFom = () => {
  return (
    <View style={OtpVerficationFormStyle.container}>
      <View style={OtpVerficationFormStyle.headerContainer}>
        <HeaderOne
          heading="OTP code verification 🔐"
          description="We have sent an OTP code to your email sour****k@digitalboosts.com. Enter the OTP code below to verify."
        />
      </View>
      <View style={OtpVerficationFormStyle.formContainer}>

      </View>
    </View>
  );
};
