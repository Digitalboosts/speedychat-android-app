import { FunctionComponent, useState } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  ToastAndroid,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

// third party libraries
import { Text } from 'react-native-elements';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// internal imports
import Icons from '../../components/icons/Icons';
import { ResetPasswordStyle } from './ResetPassword.Style';
import { Button } from '../../components/atoms/button/Button';
import { resetPassword } from '../../redux/authReducer/action';
import { HeaderOne } from '../../components/atoms/headerOne/HeaderOne';
import { RootStackParamList } from '../../interface/RootStackParamList.interface';
import { SpinnerCompo } from '../../components/molecules/spinnerCompo/SpinnerCompo';

export const ResetPassword: FunctionComponent = () => {
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const dispatch = useDispatch();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false)

  const handleContinue = () => {
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address.');
      return
    }
    setLoading(true)
    dispatch(resetPassword({ email: email })).then(res => {
      setLoading(false)
      if (res.status <= 201) {
        ToastAndroid.showWithGravityAndOffset(
          res.data.msg,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
        navigation.navigate('OtpCodeVerification', { email: email });
      } else if (res.response && res.response.status >= 400) {
        ToastAndroid.showWithGravityAndOffset(
          res.response.data.error,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      }
    }).catch((err: any) => {
      setLoading(false)
      ToastAndroid.showWithGravityAndOffset(
        err.response.data.error,
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
    })
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View
        style={
          darkMode === false
            ? ResetPasswordStyle.container
            : ResetPasswordStyle.containerDark
        }>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : -100}
          style={ResetPasswordStyle.loginContainer}>
          {/* ------------ HEADER CONTAINER -------------- */}
          <View style={ResetPasswordStyle.headerContainer}>
            {/* <HeaderOne
              heading="Reset your password 🔑"
              description="Please enter your registered email address and enter the OTP we've sent to reset your password."
            /> */}
            <HeaderOne
              heading="Reset your password 🔑"
              description={
                <>
                  <Text>
                    Please enter your registered email address and enter the OTP we've sent to reset your password.
                  </Text>
                  <Text style={{ fontWeight: 'bold', color: '#FF0000' }}>
                    {'\n'}Note*: Check your spam folder if the OTP isn't in your inbox.
                  </Text>
                </>
              }
            />
          </View>

          {/* ------------ FORM CONTAINER ---------------- */}
          <View style={ResetPasswordStyle.formContainer}>
            <View style={ResetPasswordStyle.inputContainer}>
              <Text
                style={
                  darkMode === false
                    ? ResetPasswordStyle.inputBox
                    : ResetPasswordStyle.inputBoxDark
                }>
                Email
              </Text>
              <View style={ResetPasswordStyle.input}>
                <TextInput
                  style={
                    darkMode === false
                      ? ResetPasswordStyle.inputBox
                      : ResetPasswordStyle.inputBoxDark
                  }
                  onChangeText={value => setEmail(value)}
                  value={email}
                  placeholder="Email"
                  placeholderTextColor={
                    darkMode === false ? '#1e1e1e' : 'grey'
                  }
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
                <Icons
                  name="email"
                  color={darkMode === false ? '#1e1e1e' : '#fff'}
                />
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
        <View style={ResetPasswordStyle.btnContainer}>
          <Button text="Continue" onPress={handleContinue} />
        </View>
        {loading && <SpinnerCompo isVisible={loading} />}
      </View>
    </TouchableWithoutFeedback>
  );
};
