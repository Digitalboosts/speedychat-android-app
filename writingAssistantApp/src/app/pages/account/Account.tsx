import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Alert, ToastAndroid, Appearance, NativeModules, Linking } from 'react-native';
import Icons from '../../components/icons/Icons';
import { AccountStyle } from './AccountStyle.style';
import { logoutAction } from '../../redux/authReducer/action';
import { toggleDarkMode } from '../../redux/appReducer/action';
import { HeaderTwo } from '../../components/atoms/headerTwo/HeaderTwo';

// assets
const pic = require('../../../assets/images/dummyUser.webp');
const topupStar = require('../../../assets/images/premium_icon.png');

// third party libraries
import { Image, Switch } from 'react-native-elements';
import { useDispatch, useSelector } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Dispatch } from 'redux';
import DeviceInfo from 'react-native-device-info';
import axios from 'axios';
import config from '../../../../config';

type RootStackParamList = {
  Main: undefined;
  linkKey:undefined;
  Referral: undefined;
  Wallet: undefined;
  PersonalInfo:undefined;
};

const linkListData = [
  {
    key: 'PersonalInfo',
    icon: 'account',
    text: 'Personal Info',
    linkData: 'PersonalInfo',
  },
  {
    key: 'Refer & Earn',
    icon: 'user-group',
    text: 'Refer & Earn',
    linkData: 'Referral',
  },
  { key: 'Security', icon: 'security', text: 'Security', linkData: 'Security' },
  { key: 'Language', icon: 'language', text: 'Language', linkData: 'Language' },
  {
    key: 'HelpCenter',
    icon: 'help',
    text: 'Help Center',
    linkData: 'HelpCenter',
  },
  {
    key: 'PrivacyPolicy',
    icon: 'privacy',
    text: 'Privacy Policy',
    linkData: 'PrivacyPolicy',
  },
  {
    key: 'AboutSpeedyChat',
    icon: 'about',
    text: 'About SpeedyChat',
    linkData: 'About',
  },
  {
    key: 'Logout',
    icon: 'logout',
    text: 'Logout',
    specialStyle: AccountStyle.logoutText,
    linkData: 'Home',
  },
];

export const Account = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const colorScheme = Appearance.getColorScheme();
  const { user, token } = useSelector((store: any) => store.AuthReducer);
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const phoneDarkMode = colorScheme === 'dark' ? true : false;
  const [isEnabled, setIsEnabled] = useState(phoneDarkMode);
  const [updateRequire, setUpdateRequire] = useState(false);
  const [appVersion, setAppVersion] = useState();
  const API_KEY = config.REACT_APP_API_BASE_URL;

  console.log("color:", colorScheme)
  console.log("PhoneDarkMode:", phoneDarkMode)
  console.log("Enabled:", isEnabled)


  const profilePic = user.profile_image ? { uri: user.profile_image } : pic;

  const toggleSwitch = () => {
    setIsEnabled((previousState: boolean) => !previousState);
    dispatch(toggleDarkMode(!isEnabled));
  };

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleWallet = () => {
    navigation.navigate('Wallet');
  };
  const handlePress = (linkKey: string) => {
    if (linkKey === 'Referral') {
      navigation.navigate('Referral');
    } else {
      navigation.navigate(linkKey, {});
    }
  };

  const renderLink = (linkData: any) => {
    if (linkData.key === 'Logout') {
      return (
        <TouchableOpacity
          key={linkData.key}
          style={AccountStyle.link}
          onPress={() => handleLogout()}>
          <View style={AccountStyle.linkLeft}>
            <Icons
              name={linkData.icon}
              color={darkMode === false ? '#1E1E1E' : '#ffffff'}
            />
            <Text
              style={
                darkMode === false
                  ? [AccountStyle.linkText, linkData.specialStyle]
                  : [AccountStyle.linkTextDark, linkData.specialStyle]
              }>
              {linkData.text}
            </Text>
          </View>
          <Icons
            name="arrow-right"
            color={darkMode === false ? '#1E1E1E' : '#ffffff'}
          />
        </TouchableOpacity>
      );
    }

    return (
      <TouchableOpacity
        key={linkData.key}
        style={AccountStyle.link}
        onPress={() => handlePress(linkData.linkData)}>
        <View style={AccountStyle.linkLeft}>
          <Icons
            name={linkData.icon}
            color={darkMode === false ? '#1E1E1E' : '#ffffff'}
          />
          <Text
            style={
              darkMode === false
                ? [AccountStyle.linkText, linkData.specialStyle]
                : [AccountStyle.linkTextDark, linkData.specialStyle]
            }>
            {linkData.text}
          </Text>
        </View>
        <Icons
          name="arrow-right"
          color={darkMode === false ? '#1E1E1E' : '#ffffff'}
        />
      </TouchableOpacity>
    );
  };


  const clearWidgetText = () => {
    const { WidgetTextModule } = NativeModules;
    if (WidgetTextModule) {
      WidgetTextModule.clearText();
    }
  };
  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', onPress: () => {
          clearWidgetText()
          performLogout()
        } },
      ],
      { cancelable: false },
    );
  };
  const handleGoogleSignOut = async () => {
    try {
      await GoogleSignin.revokeAccess();
      await GoogleSignin.signOut();
    } catch (error) {
    }
  };

  const performLogout = () => {
    handleGoogleSignOut();
    dispatch(logoutAction());
    ToastAndroid.showWithGravityAndOffset(
      'Logout successful',
      ToastAndroid.LONG,
      ToastAndroid.BOTTOM,
      25,
      50,
    );
   navigation.navigate("Main")
  };

  useEffect(() => {
    setIsEnabled(darkMode);
  }, [darkMode]);

  const fetchVersionData = async () => {
    try {
      const version = await DeviceInfo.getVersion();
      console.log('version', version);
      setAppVersion(version);
      // setCurrentVersion(version);
      const response = await axios.get(`${API_KEY}get/app/version/`);
      const fetchedVersion = response.data.data[0].iosVersion;
      console.log('fetchedVersion', fetchedVersion);
      if (fetchedVersion && fetchedVersion !== version) {
        setUpdateRequire(true);
      } else {
        setUpdateRequire(true);
      }
    } catch (error) {}
  };
  useEffect(() => {
    fetchVersionData();
  }, []);

  const handleUpdateClick = () => {
    const appPackageName = 'com.writingassistantapp'; // Replace with the actual package name of the app
    const playStoreUrl = `market://details?id=${appPackageName}`;

    Linking.openURL(playStoreUrl).catch(err =>
      console.error('Failed to open Play Store: ', err),
    );

    // const websiteURL = 'https://play.google.com/store/apps/details?id=com.writingassistantapp';
    // Linking.openURL(websiteURL);
  };
  

  return (
    <View
      style={
        darkMode === false ? AccountStyle.container : AccountStyle.containerDark
      }>
      {/* ------------- HEADER -------------------------------- */}
      <View style={AccountStyle.heading}>
        <HeaderTwo heading="Account" />
      </View>
      {/* ------------- PROFILE CONTAINER -------------------------------- */}
      <TouchableOpacity
        onPress={() => navigation.navigate('PersonalInfo')}
        style={AccountStyle.profileContainer}>
        <View style={AccountStyle.profileDetail}>
          <Image style={AccountStyle.profilePic} source={profilePic} />
          <View style={AccountStyle.userDetail}>
            <Text
              style={
                darkMode === false ? AccountStyle.name : AccountStyle.nameDark
              }>
              {user.name}
            </Text>
            <Text
              style={
                darkMode === false ? AccountStyle.email : AccountStyle.emailDark
              }>
              {user.email}
            </Text>
          </View>
        </View>
        <Icons
          name="arrow-right"
          color={darkMode === false ? '#1E1E1E' : '#ffffff'}
        />
      </TouchableOpacity>

      {/* ------------- WALLET CONTAINER -------------------------------- */}

      <TouchableOpacity
        onPress={handleWallet}
        style={AccountStyle.walletContainer}>
        <LinearGradient
          colors={darkMode === false ? ['#42ccb4', '#40dec1'] : ['#365450', '#365440']}
          style={AccountStyle.topUp}>
          <Image style={AccountStyle.topUpImage} source={topupStar} />
          <View style={AccountStyle.topUpText}>
            <Text style={AccountStyle.topUpHeading}>Quick and Secure Refills!</Text>
            <Text style={AccountStyle.topUpDesc}>
            Your Gateway to Uninterrupted Services!
            </Text>
          </View>
          {/* <Icons name="arrow-right" color="#ffffff" /> */}
        </LinearGradient>
      </TouchableOpacity>

      {/* ------------- GENERAL -------------------------------- */}
      <View style={AccountStyle.linkListContainer1}>
        <View style={AccountStyle.linkListHeading}>
          <Text
            style={
              darkMode === false
                ? AccountStyle.linkListHeadingText
                : AccountStyle.linkListHeadingTextDark
            }>
            General
          </Text>
          <Text style={AccountStyle.linkListHeadingLine}></Text>
        </View>
        <View style={AccountStyle.linkList}>
        <TouchableOpacity
            style={AccountStyle.link}
            onPress={handleUpdateClick}>
            <View style={AccountStyle.linkLeft}>
              <Icons
                name="update"
                color={darkMode === false ? '#1E1E1E' : '#ffffff'}
              />
              <Text
                style={
                  darkMode === false
                    ? AccountStyle.linkText
                    : AccountStyle.linkTextDark
                }>
                {updateRequire ? 'App Update Available' : 'App Version'}
              </Text>
            </View>
            {/* Conditionally render the Chip with app version */}
            <View style={{flexDirection: 'row', gap: 20}}>
              <View style={AccountStyle.chip}>
                <Text style={AccountStyle.chipText}>
                  {updateRequire ? 'Update Now' : `v${appVersion}`}
                </Text>
              </View>
              <Icons
                name="arrow-right"
                color={darkMode === false ? '#1E1E1E' : '#ffffff'}
              />
            </View>
          </TouchableOpacity>
          {linkListData.slice(0, 3)?.map(linkData => renderLink(linkData))}
          <View style={AccountStyle.link}>
            <View style={AccountStyle.linkLeft}>
              <Icons
                name="moon"
                color={darkMode === false ? '#1E1E1E' : '#ffffff'}
              />
              <Text
                style={
                  darkMode === false
                    ? AccountStyle.linkText
                    : AccountStyle.linkTextDark
                }>
                Dark Mode
              </Text>
            </View>
            <Switch
              trackColor={{ false: '#767577', true: '#42ccb4' }}
              thumbColor={isEnabled ? '#ffffff' : '#f4f3f4'}
              ios_backgroundColor="#3e3e3e"
              onValueChange={toggleSwitch}
              value={isEnabled}
            />
          </View>
        </View>
      </View>

      {/* ------------- ABOUT -------------------------------- */}
      <View style={AccountStyle.linkListContainer2}>
        <View style={AccountStyle.linkListHeading}>
          <Text
            style={
              darkMode === false
                ? AccountStyle.linkListHeadingText
                : AccountStyle.linkListHeadingTextDark
            }>
            About
          </Text>
          <Text style={AccountStyle.linkListHeadingLine}></Text>
        </View>
        <View style={AccountStyle.linkList}>
          {linkListData.slice(3)?.map(linkData => renderLink(linkData))}
        </View>
      </View>
    </View>
  );
};
