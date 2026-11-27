import React, {useRef, useState} from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
  Pressable,
  Share,
  StyleSheet,
} from 'react-native';

// internal imports
import {LoginStyle} from './Login.style';
import Icons from '../../components/icons/Icons';
import {Button} from '../../components/atoms/button/Button';
import {SocialLogin} from '../../components/atoms/socialLogin/SocialLogin';
import {RootStackParamList} from '../../interface/RootStackParamList.interface';
import {SpinnerCompo} from '../../components/molecules/spinnerCompo/SpinnerCompo';

// third party libraries
import {Image, Text} from 'react-native-elements';
import {useNavigation, useRoute} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useSelector} from 'react-redux';

import logo from '../../../assets/images/logo_Icon.webp';
import WebView from 'react-native-webview';

export function Login() {
  const webViewRef = useRef(null);
  const [sourceUrl, setSourceUrl] = useState('');
  const [showWebView, setShowWebView] = useState(false);
  const [googleloading, setLoadingGoogle] = useState(false);
  const {darkMode} = useSelector((store: any) => store.AppReducer);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleEmail = () => {
    navigation.navigate('CompleteProfile');
    // if (validateForm()) {
    //   // Continue with login
    //   saveCredentials();
    //   setLoadingGoogle(true);
    //   dispatch(login(formData))
    //     .then(async (res: any) => {
    //       // Log the login event to Analytics
    //       await analytics().logEvent('login', {
    //         method: 'email',
    //       });

    //       console.log('email signin logged');
    //       setLoadingGoogle(false);
    //       if (res.status <= 201) {
    //         const pptPayload = {
    //           token: res.data.token.access,
    //           key: 'ppt',
    //         };
    //         const resumePayload = {
    //           token: res.data.token.access,
    //           key: 'resume',
    //         };
    //         const dispatchPromises = [
    //           dispatch(getAllMessage(res.data.token)),
    //           dispatch(getUser(res.data.token.access)),
    //           dispatch(walletBalance(res.data.token)),
    //           dispatch(walletTransactionHistory(res.data.token)),
    //           dispatch(gtPrivacyPolicyContent()),
    //           dispatch(gtAboutUsContent(res.data.token)),
    //           dispatch(getAllTemp(pptPayload)),
    //           dispatch(getAllTemp(resumePayload)),
    //         ];

    //         try {
    //           // Await all dispatch promises
    //           await Promise.all(dispatchPromises);

    //           // Navigate to 'Main' page
    //           navigation.dispatch(
    //             CommonActions.reset({
    //               index: 0,
    //               routes: [{name: 'Main'}],
    //             }),
    //           );
    //         } catch (error) {
    //           console.log('Error in dispatching actions:', error);
    //           ToastAndroid.showWithGravityAndOffset(
    //             'An error occurred while fetching data',
    //             ToastAndroid.LONG,
    //             ToastAndroid.BOTTOM,
    //             25,
    //             50,
    //           );
    //         }
    //       } else if (res.response && res.response.status >= 400) {
    //         throw new Error(res.response.data.error);
    //       }
    //     })
    //     .catch((err: any) => {
    //       console.log('login errror', err);
    //       setLoadingGoogle(false);
    //       ToastAndroid.showWithGravityAndOffset(
    //         err.response.data.error,
    //         ToastAndroid.LONG,
    //         ToastAndroid.BOTTOM,
    //         25,
    //         50,
    //       );
    //     })
    //     .finally(() => {});
    // }
  };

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

  return (
    <>
      {showWebView ? (
        <View style={{flex: 1}}>
          {/* Header with back button, URL, share button, and three dots */}
          <View style={LoginStyle.webViewHeaderContainer}>
            {/* Back button */}
            <TouchableOpacity
              onPress={handleBackPress}
              style={LoginStyle.iconContainer}>
              <Icons name="arrow-left" size={20} color="#1e1e1e" />
            </TouchableOpacity>

            {/* URL Display */}
            <TextInput
              style={LoginStyle.urlInput}
              value={sourceUrl}
              onChangeText={text => setSourceUrl(text)} // Allow user to edit URL
              autoCapitalize="none"
              autoCorrect={false}
            />

            {/* Share button */}
            <TouchableOpacity
              onPress={handleShare}
              style={LoginStyle.iconContainer}>
              <Icons name="share" size={20} color="#1e1e1e" />
            </TouchableOpacity>

            {/* Three dots menu */}
            <TouchableOpacity
              onPress={handleThreeDots}
              style={LoginStyle.iconContainer}>
              <Icons name="download" size={20} color="#1e1e1e" />
            </TouchableOpacity>
          </View>

          {/* WebView */}
          <WebView
            ref={webViewRef}
            source={{uri: sourceUrl}}
            style={{flex: 1}}
          />
        </View>
      ) : (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View
            style={
              darkMode === false
                ? LoginStyle.container
                : LoginStyle.containerDark
            }>
            {/* ------------ HEADER CONTAINER -------------- */}
            <View style={LoginStyle.headerContainer}>
              <Pressable
                onPress={() => {
                  navigation.navigate('Main'); // Ensure 'Main' is a valid route
                }}>
                <Text style={LoginStyle.headerText}>Cancel</Text>
              </Pressable>
            </View>

            {/* ------------ MAIN CONTAINER ---------------- */}

            <View style={LoginStyle.mainContainer}>
              <View style={LoginStyle.imageContainer}>
                <Image style={LoginStyle.logoImage} source={logo}></Image>
              </View>

              <View style={LoginStyle.btnContainer}>
                <Button text="Continue with email" onPress={handleEmail} />
                <SocialLogin setLoadingGoogle={setLoadingGoogle} />
              </View>

              <View style={LoginStyle.extraLinkContainer}>
                <TouchableOpacity
                  onPress={() => {
                    setShowWebView(true);

                    setSourceUrl('https://app.speedychat.io/privacy-policy');
                  }}>
                  <Text style={LoginStyle.extraLinkTextLink}>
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
                  <Text style={LoginStyle.extraLinkTextLink}>
                    {'  '}Terms of service
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Spinner Container */}
            {googleloading && <SpinnerCompo isVisible={googleloading} />}
          </View>
        </TouchableWithoutFeedback>
      )}
    </>
  );
}
