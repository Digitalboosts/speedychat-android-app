import React, {FunctionComponent, useEffect, useState} from 'react';
import {
  AppState,
  Image,
  Pressable,
  Text,
  ToastAndroid,
  View,
} from 'react-native';
import googleIcon from '../../../../assets/images/google_icon.webp';
import {ISOcialLogin} from './SocialLogin.interface';
import {SocialLoginStyle} from './SocialLogin.style';
import dynamicLinks, {
  FirebaseDynamicLinksTypes,
} from '@react-native-firebase/dynamic-links';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import {useDispatch, useSelector} from 'react-redux';
import {
  getAllMessage,
  getUser,
  login,
  register,
  walletBalance,
  walletTransactionHistory,
} from '../../../redux/authReducer/action';
import config from '../../../../../config/index';
import {Dispatch} from 'redux';
import {SpinnerCompo} from '../../molecules/spinnerCompo/SpinnerCompo';
import {
  gtAboutUsContent,
  gtPrivacyPolicyContent,
} from '../../../redux/appReducer/action';
import {getAllTemp} from '../../../redux/toolReducer/action';
import analytics from '@react-native-firebase/analytics';
import axios from 'axios';
import DeviceInfo from 'react-native-device-info';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../interface/RootStackParamList.interface';
const google_passs = config.GOOGLE_LOGIN_PASSWORD;
const WEBCLIENTID = config.WEBCLIENTID;
const API_KEY = config.REACT_APP_API_BASE_URL;

GoogleSignin.configure({webClientId: WEBCLIENTID});
interface SocialLoginProps {
  setLoadingGoogle: (googleloading: boolean) => void;
  onLoginSuccess: () => void; // Fix: it should be a function that takes a boolean
}

export const SocialLogin: FunctionComponent<SocialLoginProps> = ({
  setLoadingGoogle,
  onLoginSuccess,
  handleClose,
}) => {
  const dispatch: Dispatch<any> = useDispatch();
  const [userInfo, setUserInfo] = useState<any>(null);
  const {darkMode} = useSelector(store => store.AppReducer);
  const {user, token} = useSelector(store => store.AuthReducer);
  const [referrer, setReferrer] = useState();
  const initial_referral = referrer;
  const [deviceDetails, setDeviceDetails] = useState(null);

   const navigation =
      useNavigation<NativeStackNavigationProp<RootStackParamList>>();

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

  const registerDevice = async newTokenFromGoogle => {
    const userData: any = await dispatch(getUser(newTokenFromGoogle));
    // Prepare the payload for device registration
    const payload = {
      device_id: deviceDetails?.deviceId,
      user_name: userData?.data?.name,
      user_id: userData?.data.user_id,
      db_name: userData?.data.db_name,
    };
    // Perform device registration
    try {
      const res = await axios.put(`${API_KEY}device/registration/`, payload, {
        headers: {
          Authorization: `Bearer ${newTokenFromGoogle}`,
        },
      });
    } catch (deviceError) {
      ToastAndroid.showWithGravityAndOffset(
        'Device registration failed. Please try again later.',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
    }
  };

  const handleGoogleSignIn = async () => {
    setLoadingGoogle(true); // Indicate loading starts

    try {
      // Revoke access and sign out if the user is already signed in
      if (userInfo) {
        await GoogleSignin.revokeAccess();
        await GoogleSignin.signOut();
        setUserInfo(null);
      }

      // Check if Google Play services are available
      await GoogleSignin.hasPlayServices();

      // Trigger Google Sign-In flow
      const googleUserInfo = await GoogleSignin.signIn();
      setUserInfo(googleUserInfo);
      const googleToken = googleUserInfo.idToken;

      const {idToken, accessToken} = await GoogleSignin.getTokens();

      // Prepare API request
      const url = `${API_KEY}social/media/login/`;
      const body = {google_access_token: accessToken, app: true};

      try {
        // Send token to the server
        const response = await axios.post(url, body, {
          headers: {'Content-Type': 'application/json'},
        });


        if (response.status <= 201) {
          handleClose();
          ToastAndroid.showWithGravityAndOffset(
            'Login Successful',
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
          const newTokenFromGoogle = response.data.token.access;

          registerDevice(newTokenFromGoogle);

          // Dispatch required actions with the new token
          // If additional payload is required
          const pptPayload = {token: newTokenFromGoogle, key: 'ppt'};
          dispatch(getAllTemp(pptPayload));
          dispatch({
            type: 'GOOGLE_LOGIN_SUCCESS',
            payload: response.data.token,
          });
          dispatch(getUser(newTokenFromGoogle));
          dispatch(getAllMessage(newTokenFromGoogle));
          dispatch(walletBalance(newTokenFromGoogle));
          dispatch(walletTransactionHistory(newTokenFromGoogle));
          dispatch(gtPrivacyPolicyContent());
          dispatch(gtAboutUsContent(token));

          navigation.navigate('Main');
        }
      } catch (apiError: any) {
        console.error('API Error:', apiError);

        // Reset state on failure
        await GoogleSignin.revokeAccess();
        await GoogleSignin.signOut();
        setUserInfo(null);
      }
    } catch (signInError: any) {
      console.error('Google Sign-In Error:', signInError.message);

      // Reset state on failure
      await GoogleSignin.revokeAccess();
      await GoogleSignin.signOut();
      setUserInfo(null);
    } finally {
      // Always reset the loading state
      setLoadingGoogle(false);
    }
  };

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

  return (
    <View style={SocialLoginStyle.socialLoginContainer}>
      <Pressable
        style={
          darkMode === false
            ? SocialLoginStyle.googleButton
            : SocialLoginStyle.googleButtonDark
        }
        // disabled={googleloading}
        onPress={handleGoogleSignIn}>
        <Image style={SocialLoginStyle.buttonIcon} source={googleIcon} />
        <Text
          style={
            darkMode === false
              ? SocialLoginStyle.googleText
              : SocialLoginStyle.googleTextDark
          }>
          Continue with Google
        </Text>
      </Pressable>
      {/* {loading && <SpinnerCompo isVisible={loading} />} */}
    </View>
  );
};
