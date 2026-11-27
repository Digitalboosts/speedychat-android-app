import React, {useState, FunctionComponent} from 'react';
import {LoginFormStyle} from './LoginForm.style';
import {Pressable, View} from 'react-native';
import {HeaderOne} from '../../atoms/headerOne/HeaderOne';
import {Text} from 'react-native-elements';
import {ILoginForm} from './LoginForm.interface';
import {Input} from '../../atoms/input/InputBox';
import CheckBox from 'react-native-check-box';

export const LoginFrom: FunctionComponent<ILoginForm> = () => {
  const [isChecked, setIsChecked] = useState(false);

  const handleCheckBoxToggle = () => {
    setIsChecked(!isChecked);
  };

  const handleLogin = () => {
  };

  const handleOnChange = () => {
  };

  const handleForgotPass=()=>{
  }

  return (
    <View style={LoginFormStyle.container}>
      <View style={LoginFormStyle.headerContainer}>
        <HeaderOne
          heading="Welcome back 👋"
          description="Please enter your email & password to log in."
          onPress={handleLogin}
        />
      </View>
      <View style={LoginFormStyle.formContainer}>
        <Input
          label="Email"
          onChangeText={handleOnChange}
          placeholder="Email"
          keyboardType="email-address"
        />
        <Input
          label="Password"
          onChangeText={handleOnChange}
          placeholder="Password"
          secureTextEntry={true}
        />
      </View>
      <View style={LoginFormStyle.checkboxContainer}>
          <CheckBox
            isChecked={isChecked}
            onClick={handleCheckBoxToggle}
            checkBoxColor="#42ccb4"
            rightText="Remember me"
            style={LoginFormStyle.checkbox}
            rightTextStyle={{fontSize: 14, marginLeft: 10, color:'#212121'}}
          />

        <View style={LoginFormStyle.login}>
          <Text style={LoginFormStyle.forgotText} onPress={handleForgotPass}>Forgot password?</Text>
          <Text>Don't have an account? Sign up</Text>
        </View>
      </View>
    </View>
  );
};
