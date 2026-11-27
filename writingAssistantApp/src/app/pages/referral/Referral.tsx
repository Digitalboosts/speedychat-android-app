
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ToastAndroid,
  RefreshControl,
} from 'react-native';

// third party libraries
import axios from 'axios';
import moment from 'moment';
import randomColor from 'randomcolor';
import Share from 'react-native-share';
import { useSelector } from 'react-redux';
import { Image } from 'react-native-elements';
import { useNavigation } from '@react-navigation/native';
import Clipboard from '@react-native-community/clipboard';
import { responsiveFontSize } from 'react-native-responsive-dimensions';

// internal imports
import config from '../../../../config/index';
import { ReferralStyle } from './Referral.style';
import Icons from '../../components/icons/Icons';
import { referralImageBase64 } from "../../../assets/db"
import { HeaderTwo } from '../../components/atoms/headerTwo/HeaderTwo';
import useRefreshToken from '../../components/atoms/handleRefreshToken/useRefreshToken';
import useLogout from '../../hooks/useLogout';
const referralImage = require('../../../assets/images/referralImage.jpg');
const API_KEY = config.REACT_APP_API_BASE_URL;
import dynamicLinks from '@react-native-firebase/dynamic-links';

const Referral = () => {
  const refreshToken = useRefreshToken()
  const { handleLogout } = useLogout();

  const [refreshing, setRefreshing] = useState(false);

  const { user, token } = useSelector((store: any) => store.AuthReducer);
  const [referralHistory, setReferralHistory] = useState([]);
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const navigate = useNavigation<any>()
  // const [refreal, setRefreal] = useState()
  // console.log('refreal',refreal)
  const generateLink = async (screenName = user.referral_code) => {
    try {
      const link = await dynamicLinks().buildShortLink({
        link: `https://speedychatios.page.link/GMQ7?screenName=${screenName}`,
        domainUriPrefix: 'https://speedychatios.page.link',
        android: {
          packageName: 'com.writingassistantapp',
        },
      }, dynamicLinks.ShortLinkType.DEFAULT);
      console.log('Generated link:', link);
      // setRefreal(link)
      return link;
    } catch (error) {
      console.log('Generating Link Error:', error);
      throw error;
    }
  };

  const shareReferralcode = async () => {
    const shortLink = await generateLink(user.referral_code);
    const message = `Hey there! Grab free credits worth 25 by installing SpeedyChat, Sign up, and top up your wallet using my referral link ${shortLink ? shortLink : ''} .or enter my referral code ${user.referral_code} in the app to claim your free credits.\n\nLet’s Start optimizing your workflow today!\n\ninstall it now, add your name to the list of 100k users & increase your productivity in your work for various tasks. Hurry up!`;
    const shareOptions = {
      message: message,
      title: 'Share via',
      subject: 'Share via',
      url: `data:image/png;base64,<${referralImageBase64}>`,
    };
    await Share.open(shareOptions);
    
    try {
      const result = await Share.open(shareOptions);
    } catch (error) {
    }
  };

  const copyToClipboard = (referralCode: string) => {
    Clipboard.setString(referralCode);
    ToastAndroid.show('Refferal Code copied to clipboard!', ToastAndroid.SHORT);
  };

  useEffect(() => {
    fetchReferralHistory();
  }, []);

  const onRefresh = async () => {
    try {
      setRefreshing(true);
      await fetchReferralHistory();
    } catch (error: any) {
      if (error.response && error.response.status === 401) {
        try {
          const newToken = await refreshToken();
          await fetchReferralHistory();
        } catch (refreshError) {
          handleLogout();
        }
      }
    }finally{
      setRefreshing(false);
    }
  };

  const formatCreatedAt = (createdAt: moment.MomentInput) => {
    return moment(createdAt).format('Do MMM YYYY, hh:mm:ss A');
  };

  const fetchReferralHistory = async () => {
    try {
      const response = await axios.get(`${API_KEY}refferalhistory/?referral_code=${user.referral_code}`, {
        headers: {
          Authorization: `Bearer ${token.access}`,
        },
      });
      setReferralHistory(response.data.data);
    } catch (err: any) {
      if (err.response.status == 401) {
        try {
          const newToken = await refreshToken();
          const response = await axios.get(`${API_KEY}refferalhistory/?referral_code=${user.referral_code}`, {
            headers: {
              Authorization: `Bearer ${newToken.access}`,
            },
          });
          setReferralHistory(response.data.data);
        } catch (error) {
          handleLogout();
        }
      }
    }
  };

  const handleNavigate = () => {
    navigate.navigate('PrivacyPolicy')
  }
  const generateRandomColors = (count: number) => {
    return randomColor({
      count: count,
      luminosity: 'dark',
    });
  };

  // Generate random colors
  const randomColors = generateRandomColors(10);
  const renderReferralItem = ({ item, index }: any) => {
    const randomColorIndex = index % randomColors.length;
    const listItemStyle = {
      backgroundColor: randomColors[randomColorIndex],
    };

    return (
      <View style={ReferralStyle.referralItemContainer}>
        {/* Left side (name and email) */}
        <View style={[ReferralStyle.leftSide, listItemStyle]}>
          <Text style={ReferralStyle.leftSideText}>
            {item.name.slice(0, 1)}
          </Text>
        </View>
        <View style={ReferralStyle.rightSide}>
          <Text style={
            darkMode === false
              ? ReferralStyle.rightSideName
              : ReferralStyle.rightSideNameDark
          }>{item.name}</Text>
          <View style={ReferralStyle.referralBal}>
            <Text
              style={
                darkMode === false
                  ? ReferralStyle.timeStamp
                  : ReferralStyle.timeStampDark
              }
            >{formatCreatedAt(item.created_at)}</Text>
            <Text style={ReferralStyle.rightSideDesc}>
              {'+'} {item.balance}
            </Text>
          </View>
        </View>
      </View>
    );
  };
 
  return (
    <View
      style={
        darkMode === false
          ? ReferralStyle.container
          : ReferralStyle.containerDark
      }>
      {/* ------------- HEADER -------------------------------- */}
      <View style={ReferralStyle.heading}>
        <HeaderTwo heading="Refer & Earn" />
      </View>

      {/* ------------- REFERRAL DESCRIPTION -------------------------------- */}
      <View style={ReferralStyle.referralDetails}>
        <Image style={ReferralStyle.referralImage} source={referralImage} />
        <Text
          style={
            darkMode === false
              ? ReferralStyle.referralHeading
              : ReferralStyle.referralHeadingDark
          }>
          Gift 25 credits & Get 25 Credits
        </Text>
        <Text
          style={
            darkMode === false
              ? ReferralStyle.referralDesc
              : ReferralStyle.referralDescDark
          }>
          Share your referral link with friends: {'\n'}
          They get 25 credits when they enter your code; {'\n'}
          And you get 25 when they pay their first bill
          <Text style={ReferralStyle.tcApply} onPress={handleNavigate}> T&C apply.</Text>
        </Text>
      </View>

      {/* ------------- REFERRAL CODE AND WHATSAPP BUTTON -------------------------------- */}
      <View
        style={
          darkMode === false
            ? ReferralStyle.horizontalContainer
            : ReferralStyle.horizontalContainerDark
        }>
        <Text
          style={
            darkMode === false
              ? ReferralStyle.shareNowText
              : ReferralStyle.shareNowTextDark
          }>
          Share now
        </Text>
        <View style={ReferralStyle.codeContainer}>
          <TouchableOpacity
            onPress={() => copyToClipboard(user.referral_code)}
            style={
              darkMode === false
                ? ReferralStyle.referralContainer
                : ReferralStyle.referralContainerDark
            }>
            <Text
              style={
                darkMode === false
                  ? ReferralStyle.shareNowRefCode
                  : ReferralStyle.shareNowRefCodeDark
              }>
              {user.referral_code}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={shareReferralcode}
            style={ReferralStyle.shareButton}>
            <Icons
              name="share"
              color="#42ccb4"
              size={responsiveFontSize(3)}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* ------------- REFERRAL HISTORY SECTION -------------------------------- */}
      <View
        style={
          darkMode === false
            ? ReferralStyle.referralHistoryContainer
            : ReferralStyle.referralHistoryContainerDark
        }>
        <Text style={
          darkMode === false
            ? ReferralStyle.historyHeading
            : ReferralStyle.historyHeadingDark
        }>Referral History</Text>
        <FlatList
          data={referralHistory}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderReferralItem}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      </View>
    </View>
  );
};

export default Referral;
