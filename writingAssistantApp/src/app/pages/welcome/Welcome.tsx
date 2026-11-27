import React, { useState } from 'react';
import { Image, Text, View } from 'react-native';
import { WelcomeStyle } from './Welcome.style';
import { Button } from '../../components/atoms/button/Button';
const logoIcon = require('../../../assets/images/logo_Icon.webp');
import { SocialLogin } from '../../components/atoms/socialLogin/SocialLogin';
import { RootStackParamList } from '../../interface/RootStackParamList.interface';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SpinnerCompo } from '../../components/molecules/spinnerCompo/SpinnerCompo';

export const Welcome = () => {
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const [googleloading, setLoadingGoogle] = useState(false);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleLogin = () => {
    navigation.navigate('Login');
  };

  const handleSignup = () => {
    navigation.navigate('Signup');
  };

  return (
    <View
      style={
        darkMode === false ? WelcomeStyle.container : WelcomeStyle.containerDark
      }>
      <View style={WelcomeStyle.imageContainer}>
        <Image style={WelcomeStyle.logo} source={logoIcon} />
      </View>
      <View style={WelcomeStyle.headingContainer}>
        <Text
          style={
            darkMode === false
              ? WelcomeStyle.headingOne
              : WelcomeStyle.headingOneDark
          }>
          Welcome to
        </Text>
        <Text style={WelcomeStyle.headingTwo}>SpeedyChat 👋</Text>
      </View>
      <View style={WelcomeStyle.buttons}>
        <Button
          customStyle={{
            primaryButton: WelcomeStyle.LoginBtn,
          }}
          text="Login"
          onPress={handleLogin}
        />
        <Button
          customStyle={{
            primaryButton: WelcomeStyle.signupBtn,
            buttonText: WelcomeStyle.signupBtnText,
          }}
          text="Sign up"
          onPress={handleSignup}
        />
      </View>
      <View style={WelcomeStyle.socialLogin}>
        <SocialLogin setLoadingGoogle={setLoadingGoogle} />
      </View>
      {googleloading && <SpinnerCompo isVisible={googleloading} />}
    </View>
  );
};
