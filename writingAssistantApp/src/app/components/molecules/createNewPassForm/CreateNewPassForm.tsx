import { View } from 'react-native';

// third party libraries
import { Input } from 'react-native-elements';

// internal imports
import { HeaderOne } from '../../atoms/headerOne/HeaderOne';
import { CreateNewPassFormStyle } from './CreateNewPassForm.style';

export const CreateNewPassForm = () => {

  return (
    <View style={CreateNewPassFormStyle.container}>
      <View style={CreateNewPassFormStyle.headerContainer}>
        <HeaderOne
          heading="Create New Password 👋"
          description="Create your new password. If you forget it, then you have to do forgot password."
        />
      </View>
      <View style={CreateNewPassFormStyle.formContainer}>
        <Input
          label="New Password"
          placeholder="Password"
          secureTextEntry={true}
        />
        <Input
          label="Confirm New Password"
          placeholder="Password"
          secureTextEntry={true}
        />
      </View>
    </View>
  );
};
