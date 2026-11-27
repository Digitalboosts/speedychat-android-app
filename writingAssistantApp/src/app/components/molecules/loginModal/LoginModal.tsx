import React, {useEffect, useRef, useState} from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Share,
  Alert,
  ToastAndroid,
  AppState,
  BackHandler,
  ActivityIndicator,
} from 'react-native';
import {BlurView} from '@react-native-community/blur';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {LoginModalStyle} from './LoginModal.style';
import {SocialLogin} from '../../atoms/socialLogin/SocialLogin';
import {CommonActions, useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../interface/RootStackParamList.interface';
import {Button} from '../../atoms/button/Button';
import Icons from '../../icons/Icons';
import WebView from 'react-native-webview';
import {useDispatch, useSelector} from 'react-redux';
import {
  emailVerificationOtp,
  emailVerificationRequest,
  getAllMessage,
  getUser,
  register,
  walletBalance,
  walletTransactionHistory,
} from '../../../redux/authReducer/action';
import {
  gtAboutUsContent,
  gtPrivacyPolicyContent,
} from '../../../redux/appReducer/action';
import {getAllTemp} from '../../../redux/toolReducer/action';
import {getAnalytics} from '@react-native-firebase/analytics';
import dynamicLinks, {
  FirebaseDynamicLinksTypes,
} from '@react-native-firebase/dynamic-links';
import config from '../../../../../config';
import DeviceInfo from 'react-native-device-info';
import axios from 'axios';
const API_KEY = config.REACT_APP_API_BASE_URL;

interface LoginModalInterface {
  visible: boolean;
  onClose: () => void;
  heading: string;
  desc: string;
}

const LoginModal = ({visible, onClose, heading, desc}: LoginModalInterface) => {
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [showWebView, setShowWebView] = useState(false);
  const [sourceUrl, setSourceUrl] = useState('');
  const [email, setEmail] = useState('');
  const [showOtpBox, setShowOtpBox] = useState(false);
  const [showEmailBox, setShowEmailBox] = useState(false);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [referrer, setReferrer] = useState('');
  const formData = new FormData();

  const webViewRef = useRef(null);
  const {darkMode} = useSelector(store => store.AppReducer);
  const {freeToken, token, user} = useSelector(store => store.AuthReducer);
  const google_passs = config.GOOGLE_LOGIN_PASSWORD;
  const [deviceDetails, setDeviceDetails] = useState(null);

  const fetchDeviceDetails = async () => {
    try {
      const deviceId = await DeviceInfo.getUniqueId();
      setDeviceDetails({
        deviceId,
      });
    } catch (error) {
      console.error('Error fetching device details:', error);
    }
  };

  useEffect(() => {
    const initializeApp = async () => {
      await fetchDeviceDetails();
    };

    initializeApp();
  }, []);

  const [countdown, setCountdown] = useState(120);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setInterval(() => {
        setCountdown(prevTime => prevTime - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [countdown]);

  // useEffect(() => {
  //   if (isModalVisible !== visible) {
  //     setIsModalVisible(visible); // Sync the modal visibility state with the passed prop only when different
  //   }
  // }, [visible, isModalVisible]);

  const handleClose = () => {
    if (onClose) {
      onClose(); // Call the passed onClose function to hide the modal
    }
    setEmail('');
    setShowEmailBox(false);
    setOtp('');
    setShowOtpBox(false);
    setLoading(false);
  };

  const dispatch = useDispatch<any>();

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    const backAction = () => {
      if (visible) {
        // Prevent the modal from closing when the back button is pressed
        return true;
      }
      return false; // Allow default behavior when modal is not visible
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove(); // Clean up on component unmount
  }, [visible]);

  const handleEmail = () => {
    setShowEmailBox(true);
  };

  function generatePassword(email, staticKey) {
    // Ensure email and staticKey are valid
    if (!email || !staticKey) {
      throw new Error('Both email and staticKey are required!');
    }

    // Extract parts of the email for variability
    const emailLocal = email.split('@')[0];
    const emailDomain = email.split('@')[1].split('.')[0];

    // Generate password components
    const specialCharacters = '!@#$%^&*()_+';
    const randomSpecialChar =
      specialCharacters[Math.floor(Math.random() * specialCharacters.length)];
    const randomNumber = Math.floor(Math.random() * 1000)
      .toString()
      .padStart(3, '0'); // Ensure at least 3 digits
    const upperCaseLetter = emailLocal[0].toUpperCase(); // First letter of the local part, uppercase
    const lowerCaseLetter = staticKey[0].toLowerCase(); // First letter of static key, lowercase

    // Combine components to form the password
    const password = `${upperCaseLetter}${emailLocal.slice(
      -2,
    )}${randomSpecialChar}${randomNumber}${lowerCaseLetter}${emailDomain.slice(
      -2,
    )}${staticKey.slice(-3)}`;

    // Ensure the password is more than 10 characters
    return password.length >= 10 ? password : password + '!@#'; // Append more characters if needed
  }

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
    if (validateForm()) {
      setLoading(true);
      dispatch(emailVerificationRequest({email: email, purpose: 'login'}))
        .then(res => {
          setLoading(false);
          setCountdown(120);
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
              setShowEmailBox(false);
              setShowOtpBox(true);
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
          setLoading(false);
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

  const continueLogin = async token => {

    registerDevice(token);

    const pptPayload = {
      token: token.access,
      key: 'ppt',
    };
    const resumePayload = {
      token: token.access,
      key: 'resume',
    };

    const dispatchPromises = [
      dispatch(getAllMessage(token.access)),
      dispatch(getUser(token.access)),
      dispatch(walletBalance(token)),
      dispatch(walletTransactionHistory(token)),
      dispatch(gtPrivacyPolicyContent()),
      dispatch(gtAboutUsContent(token)),
      dispatch(getAllTemp(pptPayload)),
      dispatch(getAllTemp(resumePayload)),
    ];


    try {
      // Await all dispatch promises
      await Promise.all(dispatchPromises);

      ToastAndroid.showWithGravityAndOffset(
        'Login Successful',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
      // Log the login event
      await getAnalytics().logEvent('login', {
        method: 'email',
      });
    } catch (error) {
      ToastAndroid.showWithGravityAndOffset(
        'An error occurred while fetching data',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
    }
  };

  const continueRegistration = async () => {
    const generatedPassword = await generatePassword(email, google_passs);

    formData.append('email', email);
    formData.append('password', generatedPassword);
    formData.append('referrer_by', referrer);
    formData.append('name', email.split('@')[0]);
    formData.append('phone', '');
    formData.append('gender', '');
    formData.append('dob', '');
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

          registerDevice(res.data.token);

          // Log the sign_up event
          await getAnalytics().logEvent('sign_up', {
            method: 'email',
          });

          const pptPayload = {
            token: res.data.token.access,
            key: 'ppt',
          };
          const resumePayload = {
            token: res.data.token.access,
            key: 'resume',
          };
         await dispatch(getAllMessage( res?.data?.token?.access));
         await dispatch(getUser(res?.data?.token?.access));
         await dispatch(walletBalance(res?.data?.token));
         await dispatch(walletTransactionHistory(res?.data?.token));
         await dispatch(gtPrivacyPolicyContent());
         await dispatch(gtAboutUsContent(res?.data?.token));
         await dispatch(getAllTemp(pptPayload));
         await dispatch(getAllTemp(resumePayload));

        await navigation.navigate('Main');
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

  const verifyOtp = async () => {
    setLoading(true);

    try {
      const res: {
        status: number;
        data: {msg: string; is_registered: boolean; token: string};
        response?: {status: number; data: {error: string}};
      } = await dispatch(emailVerificationOtp({email, otp}));

      if (res.status <= 201) {

        // Handle login or registration based on `is_registered`
        if (res?.data?.is_registered) {
          continueLogin(res?.data?.token);
        } else {
          continueRegistration();
        }


        // Finalize the OTP flow
        setShowOtpBox(false);
        onClose();
      } else if (res.response && res.response.status >= 400) {
        ToastAndroid.showWithGravityAndOffset(
          res.response.data.error,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      }
    } catch (err: any) {
      console.error('VerifyOtpError:', err);
      ToastAndroid.showWithGravityAndOffset(
        err.response?.data?.error || 'Something went wrong. Please try again.',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
    } finally {
      setLoading(false);
    }
  };

 const registerDevice= async(token)=>{
          const userData = await dispatch(getUser(token.access));

        // Prepare the payload for device registration
        const payload = {
          device_id: deviceDetails?.deviceId,
          user_name: userData?.data.name,
          user_id: userData?.data.user_id,
          db_name: userData?.data.db_name,
        };


        // Perform device registration
        try {
          const response = await axios.put(
            `${API_KEY}device/registration/`,
            payload,
            {
              headers: {
                Authorization: `Bearer ${token.access}`,
              },
            },
          );
        } catch (deviceError) {
          console.error('Error during device registration:', deviceError);
          ToastAndroid.showWithGravityAndOffset(
            'Device registration failed. Please try again later.',
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
        }}

  // ------------------  REFERRAL CODES -------------------------
  const handleDynamicLinks = (link: FirebaseDynamicLinksTypes.DynamicLink) => {
    if (link.url) {
      let DeepScreen = link.url.split('=').pop();
      // navigation.navigate(DeepScreen);
    }
  };
  const handleInitialLink = async () => {
    try {
      const initialLink = await dynamicLinks().getInitialLink();
      if (initialLink && initialLink.url) {
        let DeepScreen = initialLink.url.split('=').pop();
        setReferrer(DeepScreen);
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

  //   ---------------- WEB VIEW CODES ----------------------
  // Function to handle back button press inside WebView
  const handleBackPress = () => {
    if (showWebView) {
      setShowWebView(false);
      return true;
    }
    return false;
  };

  // Function to share the URL
  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this website: ${sourceUrl}`,
      });
    } catch (error) {
      Alert.alert('Error', 'Could not share the link.');
    }
  };

  // Function for the three-dot menu (for additional options)
  const handleThreeDots = () => {
    Alert.alert('Options', 'Here you can implement more actions.');
  };

  const handleLoginSuccess = () => {
    setLoadingGoogle(false); // Reset any loading indicators
    onClose(); // Hide the modal on successful social login
  };


  return (
    <>
      {showWebView ? (
        <View
          style={{
            height: responsiveHeight(100),
          }}>
          {/* Header with back button, URL, share button, and three dots */}
          <View style={LoginModalStyle.webViewHeaderContainer}>
            {/* Back button */}
            <TouchableOpacity
              onPress={handleBackPress}
              style={LoginModalStyle.iconContainer}>
              <Icons name="arrow-left" size={20} color="#1e1e1e" />
            </TouchableOpacity>

            {/* URL Display */}
            <TextInput
              style={ darkMode ? LoginModalStyle.urlInputDark : LoginModalStyle.urlInput}
              value={sourceUrl}
              onChangeText={text => setSourceUrl(text)} // Allow user to edit URL
              autoCapitalize="none"
              autoCorrect={false}
            />

            {/* Share button */}
            {/* <TouchableOpacity
              onPress={handleShare}
              style={LoginModalStyle.iconContainer}>
              <Icons name="share" size={20} color="#1e1e1e" />
            </TouchableOpacity> */}

            {/* Three dots menu */}
            {/* <TouchableOpacity
              onPress={handleThreeDots}
              style={LoginModalStyle.iconContainer}>
              <Icons name="download" size={20} color="#1e1e1e" />
            </TouchableOpacity> */}
          </View>

          {/* WebView */}
          <WebView
            ref={webViewRef}
            source={{uri: sourceUrl}}
            style={{flex: 1}}
          />
        </View>
      ) : (
        <Modal
          visible={visible}
          transparent
          animationType="fade"
          onRequestClose={() => {
            // This block will not allow the modal to close
            // when the back button is pressed
          }}>
          {/* Full-screen blur effect */}
          <View style={LoginModalStyle.modalContainer}>
            <BlurView
              style={LoginModalStyle.absolute}
              blurType="dark"
              blurAmount={10}
            />

            {/* Bottom white box */}

            {!loadingGoogle ? (
              <View
                style={
                  darkMode
                    ? LoginModalStyle.modalContentDark
                    : LoginModalStyle.modalContent
                }>
                {/* Close button */}
                <TouchableOpacity
                  style={LoginModalStyle.closeButton}
                  onPress={handleClose}>
                  <Text
                    style={
                      darkMode
                        ? LoginModalStyle.closeButtonTextDark
                        : LoginModalStyle.closeButtonText
                    }>
                    ✕
                  </Text>
                </TouchableOpacity>

                {/* Show Login Buttons ---------------------------------- */}
                {!showEmailBox && !showOtpBox && (
                  <View style={LoginModalStyle.innerContent}>
                    <Text
                      style={
                        darkMode
                          ? LoginModalStyle.headingDark
                          : LoginModalStyle.heading
                      }>
                      {heading}
                    </Text>
                    <Text
                      style={
                        darkMode
                          ? LoginModalStyle.descDark
                          : LoginModalStyle.desc
                      }>
                      {desc}
                    </Text>

                    <View style={LoginModalStyle.btnContainer}>
                      <Button
                        text="Continue with email"
                        onPress={handleEmail}
                      />
                      <SocialLogin
                        setLoadingGoogle={setLoadingGoogle}
                        onLoginSuccess={handleLoginSuccess}
                        handleClose={onClose}
                      />
                    </View>

                    <View style={LoginModalStyle.extraLinkContainer}>
                      <TouchableOpacity
                        onPress={() => {
                          setShowWebView(true);
                          setSourceUrl(
                            'https://app.speedychat.io/privacy-policy',
                          );
                        }}>
                        <Text style={LoginModalStyle.extraLinkTextLink}>
                          {'  '}Privacy policy
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        onPress={() => {
                          setShowWebView(true);

                          setSourceUrl(
                            'https://app.speedychat.io/terms-and-conditions',
                          );
                        }}>
                        <Text style={LoginModalStyle.extraLinkTextLink}>
                          {'  '}Terms of service
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}

                {/* Show Email Box ------------------------------------------ */}
                {showEmailBox && (
                  <View style={LoginModalStyle.innerContent}>
                    {/* Heading and title */}
                    <Text
                      style={
                        darkMode
                          ? LoginModalStyle.headingDark
                          : LoginModalStyle.heading
                      }>
                      Hello there 👋
                    </Text>
                    <Text
                      style={
                        darkMode
                          ? LoginModalStyle.descDark
                          : LoginModalStyle.desc
                      }>
                      Please enter your email to continue log in or sign up to
                      SpeedyChat
                    </Text>
                    <View style={LoginModalStyle.emailInput}>
                      <TextInput
                        style={{color: darkMode ? '#fff' : '#1e1e1e'}}
                        value={email}
                        onChangeText={value => setEmail(value)}
                        placeholder="Email"
                        placeholderTextColor={darkMode ? '#fff' : '#1e1e1e'}
                        autoCapitalize="none"
                      />
                    </View>

                    <View style={LoginModalStyle.btnContainer}>
                      <Button
                        disabled={email == '' ? true : false}
                        isLoading={loading}
                        customStyle={
                          darkMode == false
                            ? {
                                primaryButton:
                                  email == ''
                                    ? LoginModalStyle.continueBtnDisabled // Set grey background if email is empty
                                    : LoginModalStyle.continueBtn, // Normal background if email is provided
                                buttonText: LoginModalStyle.continueBtnText,
                              }
                            : {
                                primaryButtonDark:
                                  email == ''
                                    ? LoginModalStyle.continueBtnDarkDisabled // Set grey background if email is empty in dark mode
                                    : LoginModalStyle.continueBtnDark, // Normal background if email is provided in dark mode
                                buttonTextDark:
                                  LoginModalStyle.continueBtnTextDark,
                              }
                        }
                        text="Continue"
                        onPress={requestOtp}
                      />
                    </View>
                  </View>
                )}

                {/* Show Otp Box ------------------------------------------ */}
                {!showEmailBox && showOtpBox && (
                  <View style={LoginModalStyle.innerContent}>
                    {/* Heading and title */}
                    <Text
                      style={
                        darkMode
                          ? LoginModalStyle.headingDark
                          : LoginModalStyle.heading
                      }>
                      Check your email
                    </Text>
                    <Text
                      style={
                        darkMode
                          ? LoginModalStyle.descDark
                          : LoginModalStyle.desc
                      }>
                      We have sent OTP code to your email {email}. Enter your
                      OTP code to verify.
                    </Text>

                    <Text
                      style={{
                        fontWeight: 'bold',
                        color: '#FF0000',
                        fontSize: 10,
                      }}>
                      {'\n'}Note*: Check your spam folder if the OTP isn't in
                      your inbox.
                    </Text>

                    <View style={LoginModalStyle.input}>
                      <TextInput
                        style={
                          darkMode === false
                            ? LoginModalStyle.inputBox
                            : LoginModalStyle.inputBoxDark
                        }
                        keyboardType="numeric"
                        maxLength={6}
                        placeholder="OTP"
                        placeholderTextColor={
                          darkMode === false ? '#1e1e1e' : 'grey'
                        }
                        onChangeText={value => setOtp(value)}
                      />
                      {/* Countdown timer beside the input */}
                      <Text
                        style={LoginModalStyle.countdown}
                        onPress={countdown === 0 ? requestOtp : () => {}}>
                        {countdown === 0 ? 'Resend' : `${countdown}s`}
                      </Text>
                    </View>

                    <View style={LoginModalStyle.btnContainer}>
                      <Button
                        disabled={email == '' ? true : false}
                        isLoading={loading}
                        customStyle={
                          darkMode == false
                            ? {
                                primaryButton:
                                  otp == ''
                                    ? LoginModalStyle.continueBtnDisabled // Set grey background if email is empty
                                    : LoginModalStyle.continueBtn, // Normal background if email is provided
                                buttonText: LoginModalStyle.continueBtnText,
                              }
                            : {
                                primaryButtonDark:
                                  email == ''
                                    ? LoginModalStyle.continueBtnDarkDisabled // Set grey background if email is empty in dark mode
                                    : LoginModalStyle.continueBtnDark, // Normal background if email is provided in dark mode
                                buttonTextDark:
                                  LoginModalStyle.continueBtnTextDark,
                              }
                        }
                        text="Verify OTP"
                        onPress={verifyOtp}
                      />
                    </View>
                  </View>
                )}
              </View>
            ) : (
              <>
                {/* <View
                  style={
                    darkMode
                      ? LoginModalStyle.modalContentDark
                      : LoginModalStyle.modalContent
                  }>
                  <ActivityIndicator
                    animating={loadingGoogle}
                    size="large"
                    color="#42ccb4"
                  />
                </View> */}
                <View
                  style={
                    darkMode
                      ? LoginModalStyle.modalContentDark
                      : LoginModalStyle.modalContent
                  }>
                  <ActivityIndicator
                    animating={loadingGoogle}
                    size="large"
                    color="#42ccb4"
                  />
                  {loadingGoogle && (
                    <Text
                      style={{marginTop: 10, fontSize: 16, color: '#42ccb4'}}>
                      Loading, please wait...
                    </Text>
                  )}
                </View>
              </>
            )}
          </View>
        </Modal>
      )}
    </>
  );
};

export default LoginModal;
