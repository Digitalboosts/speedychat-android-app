import React, { FunctionComponent, useEffect, useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  TouchableWithoutFeedback,
  View,
  Text,
  ToastAndroid,
} from 'react-native';

// third party libraries
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

// internal imports
import { OtpCodeVerficationStyle } from './OtpCodeVerification.Style';
import { HeaderOne } from '../../../components/atoms/headerOne/HeaderOne';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../interface/RootStackParamList.interface';
import {
  emailVerificationOtp,
  emailVerificationRequest,
  otpCodeVerification,
  resetPassword,
} from '../../../redux/authReducer/action';
import { SpinnerCompo } from '../../../components/molecules/spinnerCompo/SpinnerCompo';

export const OtpCodeVerification: FunctionComponent = ({ route }: any) => {
  const { email, password, prevPage } = route.params;
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [activeIndex, setActiveIndex] = useState(0);
  const [resendTimer, setResendTimer] = useState(60);
  const [showResendButton, setShowResendButton] = useState(false);
  const inputRefs = useRef([...Array(6)]?.map(() => useRef(null)));
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const [loading, setLoading] = useState(false)

  const dispatch = useDispatch();

  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    // Focus on the first input box when the component mounts
    inputRefs.current[0]?.focus();
  }, []);

  const handleOtpInputChange = (index: number, value: string) => {
    const newOtpDigits = [...otpDigits];
    newOtpDigits[index] = value;
    setOtpDigits(newOtpDigits);

    if (value === '') {
      // Clear the current input box
      newOtpDigits[index] = '';
      setOtpDigits(newOtpDigits);

      // Focus on the previous filled input box
      for (let i = index - 1; i >= 0; i--) {
        if (newOtpDigits[i] !== '') {
          inputRefs.current[i]?.focus();
          setActiveIndex(i);
          break;
        }
      }
      return;
    }

    if (index === 5 && value !== '') {
      const otpCode = newOtpDigits.join('');

      // Making API call here with the otpCode
      setLoading(true)
      dispatch(
        prevPage === 'Login'
          ? emailVerificationOtp({ email: email, otp: otpCode })
          : otpCodeVerification({ email: email, otp: otpCode })
      ).then((res: { status: number; data: { msg: string; }; response: { status: number; data: { error: string; }; }; }) => {
        setLoading(false)
        if (res.status <= 201) {
          ToastAndroid.showWithGravityAndOffset(res.data.msg, ToastAndroid.LONG, ToastAndroid.BOTTOM, 25, 50);

          prevPage === 'Login'
            ? navigation.navigate('CompleteProfile', {
              email: email,
              password: password,
            })
            : navigation.navigate('CreateNewPassword', {
              email: email,
              otp: otpCode,
            });
        } else if (res.response && res.response.status >= 400) {
          ToastAndroid.showWithGravityAndOffset(res.response.data.error, ToastAndroid.LONG, ToastAndroid.BOTTOM, 25, 50);
        }
      }).catch((err: { response: { data: { error: string; }; }; }) => {
        console.log("err:", err)
        setLoading(false)
        ToastAndroid.showWithGravityAndOffset(err.response.data.error, ToastAndroid.LONG, ToastAndroid.BOTTOM, 25, 50);
      })
    } else if (value !== '') {
      // Focus on the next input box
      inputRefs.current[index + 1]?.focus();
      setActiveIndex(index + 1);
    }
  };


  const maskedEmail = maskEmail(email);

  function maskEmail(email: any) {
    const atIndex = email.indexOf('@');
    const maskedPart = email.slice(1, atIndex).replace(/./g, '*');
    return email[0] + maskedPart + email.slice(atIndex);
  }

  useEffect(() => {
    // Start the countdown when the component mounts
    const timerInterval = setInterval(() => {
      if (resendTimer > 1) {
        setResendTimer((prevTimer) => prevTimer - 1);
      } else {
        setShowResendButton(true);

        // Stop the countdown when it reaches 1
        clearInterval(timerInterval);
      }
    }, 1000);

    // Clean up the interval when the component unmounts
    return () => clearInterval(timerInterval);
  }, [resendTimer]);

  const handleResendPress = () => {
    setOtpDigits(['', '', '', '', '', ''])
    setLoading(true)
    dispatch(
      prevPage == 'Login'
        ? emailVerificationRequest({ email: email })
        : resetPassword({ email: email })
    )
      .then((res: { status: number; data: { msg: string; }; response: { status: number; msg: string; }; }) => {
        setLoading(false)
        if (res.status <= 201) {
          ToastAndroid.showWithGravityAndOffset(res.data.msg, ToastAndroid.LONG, ToastAndroid.BOTTOM, 25, 50);
        } else if (res.response && res.response.status >= 400) {
          ToastAndroid.showWithGravityAndOffset(res.response.msg, ToastAndroid.LONG, ToastAndroid.BOTTOM, 25, 50);
        }
      })
      .catch((error: any) => {
        setLoading(false)
      });

    // Reset the timer and hide the Resend button
    setResendTimer(60);
    setShowResendButton(false);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View
        style={
          darkMode === false
            ? OtpCodeVerficationStyle.container
            : OtpCodeVerficationStyle.containerDark
        }>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : -100}
          style={OtpCodeVerficationStyle.loginContainer}>
          {/* ------------ HEADER CONTAINER -------------- */}
          <View style={OtpCodeVerficationStyle.headerContainer}>
            <HeaderOne
              heading={
                prevPage === 'Login'
                  ? 'Email Verification'
                  : 'OTP Code Verification 🔐'
              }
              description={
                <>
                  <Text>
                    We have sent an OTP code to your email{' '}
                    <Text style={{ fontWeight: 'bold' }}>{maskedEmail}</Text>. Enter
                    the OTP code below to verify.
                  </Text>
                  <Text style={{ fontWeight: 'bold', color: '#FF0000' }}>
                    {'\n'}Note*: Check your spam folder if the OTP isn't in your inbox.
                  </Text>
                </>
              }
            />
          </View>


          {/* ------------ FORM CONTAINER ---------------- */}
          <View style={OtpCodeVerficationStyle.formContainer}>
            <View style={OtpCodeVerficationStyle.inputContainer}>
              {otpDigits?.map((digit, index) => (
                <TextInput
                  key={index}
                  style={
                    darkMode === false
                      ? [
                        index === activeIndex
                          ? OtpCodeVerficationStyle.activeInput
                          : OtpCodeVerficationStyle.input,
                      ]
                      : [
                        index === activeIndex
                          ? OtpCodeVerficationStyle.activeInputDark
                          : OtpCodeVerficationStyle.inputDark,
                      ]
                  }
                  value={digit}
                  maxLength={1}
                  keyboardType="numeric"
                  onChangeText={(text) => handleOtpInputChange(index, text)}
                  ref={(ref) => (inputRefs.current[index] = ref)}
                />
              ))}
            </View>
            <Text
              style={
                darkMode === false
                  ? OtpCodeVerficationStyle.resendText
                  : OtpCodeVerficationStyle.resendTextDark
              }>
              Didn't receive email?
            </Text>
            {showResendButton ? (
              <Text style={OtpCodeVerficationStyle.resendButton} onPress={handleResendPress}>
                Resend OTP
              </Text>
            ) : (
              <Text
                style={
                  darkMode === false
                    ? OtpCodeVerficationStyle.resendText
                    : OtpCodeVerficationStyle.resendTextDark
                }>
                You can resend code in{' '}
                <Text style={OtpCodeVerficationStyle.countDown}>{resendTimer}</Text> s
              </Text>
            )}
          </View>
        </KeyboardAvoidingView>
        {loading && <SpinnerCompo isVisible={loading} />}
      </View>
    </TouchableWithoutFeedback>
  );
};