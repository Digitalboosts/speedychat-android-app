import { View } from 'react-native';

// third party libraries
import { Input, Text } from 'react-native-elements';

// internal imports
import { ResetPassFormStyle } from './ResetPassForm.style';
import { HeaderOne } from '../../atoms/headerOne/HeaderOne';

export const ResetPassForm = () => {

  return (
    <View style={ResetPassFormStyle.container}>
      <View style={ResetPassFormStyle.headerContainer}>
        <HeaderOne
          heading="Reset your password 🔑"
          description={
            <>
              <Text>
                Please enter your email and we will send an OTP code in the next step to reset your password.
              </Text>
              <Text style={{ fontWeight: 'bold', color: '#FF0000' }}>
                {'\n'}Note*: Check your spam folder if the OTP isn't in your inbox.
              </Text>
            </>
          }
        />
      </View>
      <View style={ResetPassFormStyle.formContainer}>
        <Input
          label="Email"
          placeholder="Email"
          keyboardType="email-address"
        />
      </View>
    </View>

  );
};
