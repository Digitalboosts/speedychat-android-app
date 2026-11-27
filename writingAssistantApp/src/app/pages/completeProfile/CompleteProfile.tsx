/* eslint-disable curly */
import React, {useEffect, useRef, useState} from 'react';
import {Alert, AppState, TextInput, ToastAndroid, View} from 'react-native';
import {CompleteProfileStyle} from './CompleteProfile.style';
import {Text} from 'react-native-elements';
import {Button} from '../../components/atoms/button/Button';
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

import {useDispatch, useSelector} from 'react-redux';
import {
  emailVerificationOtp,
  emailVerificationRequest,
  getAllMessage,
  getUser,
  otpCodeVerification,
  register,
  walletBalance,
  walletTransactionHistory,
} from '../../redux/authReducer/action';
import {SpinnerCompo} from '../../components/molecules/spinnerCompo/SpinnerCompo';
import {RootStackParamList} from '../../interface/RootStackParamList.interface';
import {Dispatch} from 'redux';
import {
  gtAboutUsContent,
  gtPrivacyPolicyContent,
} from '../../redux/appReducer/action';
import {getAllTemp} from '../../redux/toolReducer/action';
import dynamicLinks, {
  FirebaseDynamicLinksTypes,
} from '@react-native-firebase/dynamic-links';
import analytics from '@react-native-firebase/analytics';
import Icons from '../../components/icons/Icons';
import {CommonActions, useNavigation} from '@react-navigation/native';

type CompleteProfileProps = NativeStackScreenProps<
  RootStackParamList,
  'CompleteProfile'
>;

export const CompleteProfile: React.FunctionComponent<
  CompleteProfileProps
> = () => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [referrer, setReferrer] = useState('');
  const [otpReceived, setOtpReceived] = useState(false);
  const {darkMode} = useSelector(store => store.AppReducer);
  const {freeToken} = useSelector(store=> store.AuthReducer)
  const [otp, setOtp] = useState('');

  const dispatch: Dispatch<any> = useDispatch();
  const formData = new FormData();

  const showToastWithGravityAndOffset = message => {
    ToastAndroid.showWithGravityAndOffset(
      message,
      ToastAndroid.LONG,
      ToastAndroid.BOTTOM,
      25,
      50,
    );
  };

  const continueRegistration = () => {
    console.log("regInProg")
    formData.append('email', email);
    formData.append('password', 'demoPass');
    formData.append('referrer_by', referrer);
    formData.append('name', 'Sourav');
    formData.append('phone', '');
    formData.append('gender', '');
    formData.append('dob', '11-06-1999');
    formData.append('tc', 'True');
    formData.append('profile_image', '');

    setLoading(true);
    dispatch(register(formData))
      .then(async res => {
        if (res.status <= 201) {
          setLoading(false);
          ToastAndroid.showWithGravityAndOffset(
            res.data.msg,
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );

          // Log the sign_up event
          await analytics().logEvent('sign_up', {
            method: 'email',
          });

          console.log('email sign_up logged');
          const pptPayload = {
            token: res.data.token.access,
            key: 'ppt',
          };
          const resumePayload = {
            token: res.data.token.access,
            key: 'resume',
          };
          dispatch(getAllMessage(freeToken));
          dispatch(getUser(res.data.token.access));
          dispatch(walletBalance(res.data.token));
          dispatch(walletTransactionHistory(res.data.token));
          dispatch(gtPrivacyPolicyContent());
          dispatch(gtAboutUsContent(res.data.token));
          dispatch(getAllTemp(pptPayload));
          dispatch(getAllTemp(resumePayload));

          navigation.navigate("Main")
        } else if (res.response && res.response.status >= 400) {
          setLoading(false);
          ToastAndroid.showWithGravityAndOffset(
            res.response.data.error,
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
        }
      })
      .catch(err => {
        console.log('registration error:', err);
        setLoading(false);
        ToastAndroid.showWithGravityAndOffset(
          err,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const continueLogin= async(res)=>{
    const pptPayload = {
      token: res.data.token.access,
      key: 'ppt',
    };
    const resumePayload = {
      token: res.data.token.access,
      key: 'resume',
    };
    const dispatchPromises = [
      dispatch(getAllMessage(freeToken)),
      dispatch(getUser(res.data.token.access)),
      dispatch(walletBalance(res.data.token)),
      dispatch(walletTransactionHistory(res.data.token)),
      dispatch(gtPrivacyPolicyContent()),
      dispatch(gtAboutUsContent(res.data.token)),
      dispatch(getAllTemp(pptPayload)),
      dispatch(getAllTemp(resumePayload)),
    ];

    try {
      // Await all dispatch promises
      await Promise.all(dispatchPromises);

      // Navigate to 'Main' page
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'Main' }],
        })
      );
    } catch (error) {
      console.log("Error in dispatching actions:", error);
      ToastAndroid.showWithGravityAndOffset(
        "An error occurred while fetching data",
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50
      );
    }
  }

  const verifyOtp = () => {
    dispatch(emailVerificationOtp({email: email, otp: otp}))
      .then(
        (res: {
          status: number;
          data: {msg: string};
          response: {status: number; data: {error: string}};
        }) => {
          setLoading(false);
          if (res.status <= 201) {
            ToastAndroid.showWithGravityAndOffset(
              res.data.msg,
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50,
            );
            console.log("ress:", res?.data)

            res?.data?.is_registered ? continueLogin(res) : continueRegistration();
            
          } else if (res.response && res.response.status >= 400) {
            ToastAndroid.showWithGravityAndOffset(
              res.response.data.error,
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50,
            );
          }
        },
      )
      .catch((err: {response: {data: {error: string}}}) => {
        console.log('err:', err);
        setLoading(false);
        ToastAndroid.showWithGravityAndOffset(
          err.response.data.error,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      });
  };

  const handleDynamicLinks = (link: FirebaseDynamicLinksTypes.DynamicLink) => {
    if (link.url) {
      let DeepScreen = link.url.split('=').pop();
      console.log('productId:', DeepScreen);
      // navigation.navigate(DeepScreen);
    }
  };

  const handleInitialLink = async () => {
    try {
      const initialLink = await dynamicLinks().getInitialLink();
      if (initialLink && initialLink.url) {
        let DeepScreen = initialLink.url.split('=').pop();
        console.log('Initial productId:', DeepScreen);
        setReferrer(DeepScreen);
        // navigation.navigate(DeepScreen);
      }
    } catch (error) {
      console.error('Error handling initial link:', error);
    }
  };

  useEffect(() => {
    handleInitialLink(); // Check initial link on app start

    const unsubscribe = dynamicLinks().onLink(handleDynamicLinks);
    return () => unsubscribe(); // Clean up listener
  }, []);

  useEffect(() => {
    const appStateChangeHandler = nextAppState => {
      if (nextAppState === 'active') {
        handleInitialLink(); // Check for deep link on app state change to active
      }
    };

    AppState.addEventListener('change', appStateChangeHandler);
    return () => AppState.removeEventListener('change', appStateChangeHandler);
  }, []);

  // ---------------------- NEW UI LOGIC CODE ------------------------------

  const validateForm = () => {
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert(
        'Something went wrong !',
        'Please enter a valid email address.',
      );
      return false;
    }

    return true;
  };

  const requestOtp = () => {
    console.log("otpRequest")
    if (validateForm()) {
      dispatch(emailVerificationRequest({email: email, purpose: 'login'}))
        .then(res => {
          console.log('email verification', res);
          if (res.status === 202) {
            ToastAndroid.showWithGravityAndOffset(
              res.data.msg,
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50,
            );
          } else if (res.status === 200) {
            if (res.status <= 201) {
              ToastAndroid.showWithGravityAndOffset(
                res.data.msg,
                ToastAndroid.LONG,
                ToastAndroid.BOTTOM,
                25,
                50,
              );
              // Continue with navigation

              setOtpReceived(true);
            } else if (res.status === 208) {
              ToastAndroid.showWithGravityAndOffset(
                res.data.msg,
                ToastAndroid.LONG,
                ToastAndroid.BOTTOM,
                25,
                50,
              );
            } else if (res.status >= 400) {
              ToastAndroid.showWithGravityAndOffset(
                res.data.msg,
                ToastAndroid.LONG,
                ToastAndroid.BOTTOM,
                25,
                50,
              );
            }
          } else if (res.status === 208) {
            ToastAndroid.showWithGravityAndOffset(
              res.data.msg,
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50,
            );
          }
        })
        .catch((err: any) => {
          ToastAndroid.showWithGravityAndOffset(
            err.response
              ? err.response.data.error
              : 'An unexpected error occurred',
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
        });
    }
  };

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View
      style={
        darkMode === false
          ? CompleteProfileStyle.container
          : CompleteProfileStyle.containerDark
      }>
      {/* ----------------- HEADER CONTAINER ------------------- */}

      <View style={CompleteProfileStyle.headerContainer}>
        <Text
          style={CompleteProfileStyle.back}
          onPress={() => navigation.goBack()}>
          <Icons
            name="arrow-left"
            color={darkMode === false ? '#1e1e1e' : '#fff'}
          />
        </Text>
      </View>

      {/* ----------------- FORM CONTAINER ------------------- */}

      <View style={CompleteProfileStyle.formContainer}>
        {!otpReceived ? (
          <View>
            <Text style={CompleteProfileStyle.inputContainerHeading}>
              Continue with email
            </Text>
            <View style={CompleteProfileStyle.emailInput}>
              <TextInput
                value={email}
                onChangeText={value => setEmail(value)}
                placeholder="Email"
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                autoCapitalize="none"
              />
            </View>
          </View>
        ) : (
          <View style={CompleteProfileStyle.inputContainer}>
            <Text style={CompleteProfileStyle.inputContainerHeading}>
              Check your email
            </Text>
            <Text style={CompleteProfileStyle.inputContainerText}>
              We have sent an OTP code to your email{' '}
              <Text style={{fontWeight: 'bold'}}>{email}</Text>. Enter the OTP
              code below.
            </Text>
            <View style={CompleteProfileStyle.input}>
              <TextInput
                style={
                  darkMode === false
                    ? CompleteProfileStyle.inputBox
                    : CompleteProfileStyle.inputBoxDark
                }
                keyboardType="numeric"
                maxLength={6}
                placeholder="OTP"
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                onChangeText={value => setOtp(value)}
              />
            </View>
          </View>
        )}
        {/* ----------------- BUTTON CONTAINER ------------------- */}
        <View style={CompleteProfileStyle.btnContainer}>
          <Button
            text="Continue"
            onPress={otp.length === 6 ? verifyOtp : requestOtp}
            disabled={!otpReceived && otp.length > 6 ? true : false} // Disable button if email is empty
            customStyle={
              darkMode == false
                ? {
                    primaryButton:
                      email == '' && otp == ''
                        ? CompleteProfileStyle.continueBtnDisabled // Set grey background if email is empty
                        : CompleteProfileStyle.continueBtn, // Normal background if email is provided
                    buttonText: CompleteProfileStyle.continueBtnText,
                  }
                : {
                    primaryButtonDark: isEmailEmpty
                      ? CompleteProfileStyle.continueBtnDarkDisabled // Set grey background if email is empty in dark mode
                      : CompleteProfileStyle.continueBtnDark, // Normal background if email is provided in dark mode
                    buttonTextDark: CompleteProfileStyle.continueBtnTextDark,
                  }
            }
          />
        </View>
      </View>

      {/* Spinner Container */}
      {loading && <SpinnerCompo isVisible={loading} />}
    </View>
  );
};
