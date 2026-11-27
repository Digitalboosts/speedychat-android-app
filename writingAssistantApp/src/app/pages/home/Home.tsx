import React, { useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  Linking,
  ToastAndroid,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// third party libraries
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { Image, Text } from 'react-native-elements';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import Geolocation from 'react-native-geolocation-service';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// internal imports
import { HomeStyle } from './Home.style';
import { paidTools } from '../../../assets/db';
import { Carousel } from '../../components/molecules/Carousel/Carousel';
import {
  adDetails,
  getAllMessage,
  getFreeToken,
} from '../../redux/authReducer/action';
import useRefreshToken from '../../components/atoms/handleRefreshToken/useRefreshToken';
import { RootStackParamList } from '../../interface/RootStackParamList.interface';
import config from '../../../../config/index';
const API_KEY = config.REACT_APP_API_BASE_URL;
import useLogout from '../../hooks/useLogout';
import { Dispatch } from 'redux';
import Icons from '../../components/icons/Icons';
import LoginModal from '../../components/molecules/loginModal/LoginModal';

// assets
const referImage = require('../../../assets/images/refer.webp');
const logo = require('../../../assets/images/expediChatLogo.webp');
const dummyImage = require('../../../assets/images/dummyUser.webp');
const viewAllWhite = require('../../../assets/images/viewAllWhite.webp');
const viewAllGreen = require('../../../assets/images/viewAllGreen.webp');

// TOOLS ICONS
const barcode = require('../../../assets/images/barcode.webp');
const splitter = require('../../../assets/images/splitter.webp');
const compress = require('../../../assets/images/compress.webp');
const merge = require('../../../assets/images/merge.webp');
const pdfToJpg = require('../../../assets/images/pdfToJpg.webp');
const eSign = require('../../../assets/images/base64-to-pdf.webp');
const wordCount = require('../../../assets/images/wordCount.webp');
const textToPdf = require('../../../assets/images/textToPdf.webp');
const imageToPdf = require('../../../assets/images/img-to-pdf.webp');
const moreToolsBoxBgImg = require('../../../assets/images/moreToolsBoxBgImg.webp');

export const Home = () => {
  // console.log('API_KEY:', API_KEY);
  const { user, token, allMessage, homeAd, freeToken, isAuth } = useSelector(
    (store: RootState) => store.AuthReducer,
  );
  console.log("tokenhome:",token)
  const dispatch: Dispatch<any> = useDispatch();
  const refreshToken = useRefreshToken();
  const { handleLogout } = useLogout();
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleCloseModal = () => {
    setIsModalVisible(false); // This will hide the modal
  };

  const { darkMode } = useSelector((store: RootState) => store.AppReducer);
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const blogTool = allMessage.find(
    tool => tool.tool_name === 'Blog Tools' && tool.status === 'active',
  );
  const youtubeTool = allMessage.find(
    tool => tool.tool_name === 'Youtube Tools' && tool.status === 'active',
  );
  const seoTool = allMessage.find(
    tool => tool.tool_name === 'SEO Tools' && tool.status === 'active',
  );
  const emailTool = allMessage.find(
    tool => tool.tool_name === 'E-mail Tools' && tool.status === 'active',
  );
  const hrTool = allMessage.find(
    tool => tool.tool_name === 'HR Tools' && tool.status === 'active',
  );
  const ideaGenerationTool = allMessage.find(
    tool => tool.tool_name === 'Idea Generation' && tool.status === 'active',
  );
  const advertisingTool = allMessage.find(
    tool => tool.tool_name === 'Advertising Tools' && tool.status === 'active',
  );
  const DAILY_FREE_AI_ASSISTANT_LIMIT = allMessage.find(
    tool =>
      tool.tool_name === 'DAILY_FREE_AI_ASSISTANT_LIMIT' &&
      tool.status === 'active',
  );
  const pdfToJpgActive = allMessage.find(
    tool => tool.tool_name === 'PDF to JPG' && tool.status === 'active',
  );
  const imageToPdfActive = allMessage.find(
    tool => tool.tool_name === 'Image to PDF' && tool.status === 'active',
  );
  const wordCountActive = allMessage.find(
    tool => tool.tool_name === 'Word Count' && tool.status === 'active',
  );
  const mergePdfActive = allMessage.find(
    tool => tool.tool_name === 'Merge PDF' && tool.status === 'active',
  );
  const textToPdfActive = allMessage.find(
    tool => tool.tool_name === 'Text to PDF' && tool.status === 'active',
  );
  const compresPdfActive = allMessage.find(
    tool => tool.tool_name === 'Compress PDF' && tool.status === 'active',
  );
  const pdfSplitterActive = allMessage.find(
    tool => tool.tool_name === 'PDF Splitter' && tool.status === 'active',
  );
  const barcodeScannerActive = allMessage.find(
    tool => tool.tool_name === 'Barcode Scanner' && tool.status === 'active',
  );
  const base64ToPdfActive = allMessage.find(
    tool => tool.tool_name === 'Base64 to PDF' && tool.status === 'active',
  );
  const pdfToBase64Active = allMessage.find(
    tool => tool.tool_name === 'PDF to Base64' && tool.status === 'active',
  );
  const zipExtractorActive = allMessage.find(
    tool => tool.tool_name === 'ZIP Extractor' && tool.status === 'active',
  );

  // interface
  interface RootState {
    AuthReducer: {
      user: any;
      token: string;
      allMessage: any[];
      ad: any;
      target_url: string;
    };
    AppReducer: {
      darkMode: boolean;
    };
  }

  type RootStackParamList = {
    Main: undefined;
    Assistant: { category: string };
    Referral: undefined;
    Account: undefined;
  };

  console.log('freeToken123:', freeToken);

  // useFocusEffect(
  //   React.useCallback(() => {
  //     const fetchData = async () => {
  //       try {
  //         const response = await dispatch(getAllMessage(token.access));
  //       } catch (error: any) {
  //         if (error.response && error.response.status === 401) {
  //           try {
  //             await refreshToken().then(res => {
  //               const refreshedResponse = dispatch(getAllMessage(res));
  //             });
  //           } catch (refreshError) {
  //             // handleLogout();
  //           }
  //         } else if (error.response && error.response.status === 502) {
  //           ToastAndroid.showWithGravityAndOffset(
  //             'Our server is experiencing heavy traffic. Please be patient.',
  //             ToastAndroid.LONG,
  //             ToastAndroid.BOTTOM,
  //             25,
  //             50,
  //           );
  //         }
  //       }
  //     };
  //     fetchData();
  //   }, []),
  // );

  // useFocusEffect(
  //   React.useCallback(() => {
  //     const fetchData = async () => {
  //       const LAST_AD_FETCH_DATE = 'LAST_AD_FETCH_DATE';

  //       try {
  //         const lastFetchDate = await AsyncStorage.getItem(LAST_AD_FETCH_DATE);
  //         const currentDate = new Date().toISOString().split('T')[0];

  //         if (lastFetchDate !== currentDate) {
  //           // const position: any = await new Promise((resolve, reject) => {
  //           //   Geolocation.getCurrentPosition(resolve, reject, {
  //           //     enableHighAccuracy: true,
  //           //     timeout: 15000,
  //           //     maximumAge: 10000,
  //           //   });
  //           // });

  //           // const { latitude, longitude } = position.coords;
  //           const country = 'india';
  //           const ads_placement = 'home_slider';

  //           try {
  //             const response = await dispatch(
  //               adDetails(token, country, ads_placement),
  //             );
  //             await AsyncStorage.setItem(LAST_AD_FETCH_DATE, currentDate);
  //           } catch (error: any) {
  //             if (error.response && error.response.status === 401) {
  //               try {
  //                 const res = await refreshToken();
  //                 const response = await dispatch(
  //                   adDetails(res, country, ads_placement),
  //                 );
  //                 await AsyncStorage.setItem(LAST_AD_FETCH_DATE, currentDate);
  //               } catch (refreshError) {
  //                 handleLogout();
  //               }
  //             } else if (error.response && error.response.status === 502) {
  //               ToastAndroid.showWithGravityAndOffset(
  //                 'Our server is experiencing heavy traffic. Please be patient.',
  //                 ToastAndroid.LONG,
  //                 ToastAndroid.BOTTOM,
  //                 25,
  //                 50,
  //               );
  //             }
  //           }
  //         }
  //       } catch (error) {
  //         // console.error("Geolocation error:", error);
  //       }
  //     };

  //     fetchData();
  //   }, []),
  // );

  const handleAccountPress = () => {
    isAuth ? navigation.navigate('Account') : setIsModalVisible(true);
  };

  const handleCategoryPress = (selectedAssitantCategory: string) => {
    navigation.navigate('Assistant', { category: selectedAssitantCategory });
  };

  const handleRefer = () => {
    isAuth ? navigation.navigate('Referral') : setIsModalVisible(true);
  };

  const finalPaidToolList = () => {
    const activeToolsNames = allMessage
      .filter(tool => tool.status.toLowerCase() === 'active')
      .map(tool => tool.tool_name);

    return paidTools.filter(tool => {
      const toolNameLowerCase = tool.name.toLowerCase();
      return activeToolsNames.some(
        name => name.toLowerCase() === toolNameLowerCase,
      );
    });
  };

  const handleCTA = (target_url: any) => {
    const cta_url = `${target_url}`;
    Linking.openURL(cta_url);
  };

  return (
    <>
      <View
        style={
          darkMode === false ? HomeStyle.container : HomeStyle.containerDark
        }>
        {/* HEADER */}
        <View style={HomeStyle.headerContainer}>
          <View style={HomeStyle.logoContainer}>
            <Image source={logo} style={HomeStyle.logo} />

            <View style={HomeStyle.iconContainer}>
              <Icons
                name={'wallet'}
                size={25}
                color="#fff"
                onPress={() =>
                  isAuth
                    ? navigation.navigate('Wallet', { previousScreen: 'Home' })
                    : setIsModalVisible(true)
                }
              />
              <Image
                onPress={handleAccountPress}
                style={HomeStyle.account}
                source={
                  user.profile_image ? { uri: user.profile_image } : dummyImage
                }
              />
            </View>
          </View>
          <View
            style={
              darkMode === false
                ? HomeStyle.inwardCurveBar
                : HomeStyle.inwardCurveBarDark
            }></View>
        </View>

        {/* SCROLLABLE BODY */}

        <ScrollView
          contentContainerStyle={HomeStyle.scrollContainer}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={true}>
          {/* -------------------------------------------------- */}
          {/* AI ASSITANT */}
          {/* -------------------------------------------------- */}

          <View
            style={
              darkMode === false
                ? HomeStyle.aiAssistantContainer
                : HomeStyle.aiAssistantContainerDark
            }>
            <Carousel adSlider={homeAd} handleCTA={handleCTA} />

            {/* -------------------------------------------------- */}
            {/* EXPLORE AI ASSITANT */}
            {/* -------------------------------------------------- */}

            {blogTool && youtubeTool && (
              <View
                style={
                  darkMode === false
                    ? HomeStyle.exploreAiAssistant
                    : HomeStyle.exploreAiAssistantDark
                }>
                <Text
                  style={
                    darkMode === false
                      ? HomeStyle.homeHeading
                      : HomeStyle.homeHeadingDark
                  }>
                  EXPLORE AI ASSISTANT
                </Text>
                <View style={HomeStyle.assistantGridBox}>
                  {/* Row 1 */}
                  <View style={HomeStyle.row1}>
                    {/* Tool 1 */}
                    {blogTool && (
                      <TouchableOpacity
                        style={HomeStyle.toolBox}
                        onPress={() => handleCategoryPress('Blog Tools')}>
                        <View style={HomeStyle.tool}>
                          <Text style={HomeStyle.toolIcon}>📊</Text>
                        </View>
                        <Text
                          style={
                            darkMode === false
                              ? HomeStyle.aiAssitantText
                              : HomeStyle.aiAssitantTextDark
                          }>
                          Blog
                        </Text>
                        <Text
                          style={
                            darkMode === false
                              ? HomeStyle.aiAssitantText
                              : HomeStyle.aiAssitantTextDark
                          }>
                          Tools
                        </Text>
                      </TouchableOpacity>
                    )}
                    {/* Tool 2 */}
                    {emailTool && (
                      <TouchableOpacity
                        style={HomeStyle.toolBox}
                        onPress={() => handleCategoryPress('E-mail Tools')}>
                        <View style={HomeStyle.tool2}>
                          <Text style={HomeStyle.toolIcon}>📧</Text>
                        </View>
                        <Text
                          style={
                            darkMode === false
                              ? HomeStyle.aiAssitantText
                              : HomeStyle.aiAssitantTextDark
                          }>
                          Email
                        </Text>
                        <Text
                          style={
                            darkMode === false
                              ? HomeStyle.aiAssitantText
                              : HomeStyle.aiAssitantTextDark
                          }>
                          Tools
                        </Text>
                      </TouchableOpacity>
                    )}
                    {/* {youtubeTool &&
                  <TouchableOpacity
                    style={HomeStyle.toolBox}
                    onPress={() => handleCategoryPress('Youtube Tools')}>
                    <View style={HomeStyle.tool}>
                      <Text style={HomeStyle.toolIcon}>📺</Text>
                    </View>
                    <Text
                      style={
                        darkMode === false
                          ? HomeStyle.aiAssitantText
                          : HomeStyle.aiAssitantTextDark
                      }>
                      Youtube
                    </Text>
                    <Text
                      style={
                        darkMode === false
                          ? HomeStyle.aiAssitantText
                          : HomeStyle.aiAssitantTextDark
                      }>
                      Tools
                    </Text>
                  </TouchableOpacity>} */}
                    {/* Tool 3 */}
                    <TouchableOpacity
                      style={HomeStyle.toolBox}
                      onPress={() => handleCategoryPress('Social Media Tools')}>
                      <View style={HomeStyle.tool}>
                        <Text style={HomeStyle.toolIcon}>📱</Text>
                      </View>
                      <Text
                        style={
                          darkMode
                            ? HomeStyle.aiAssitantTextDark
                            : HomeStyle.aiAssitantText
                        }>
                        SocialMedia
                      </Text>
                      <Text
                        style={
                          darkMode
                            ? HomeStyle.aiAssitantTextDark
                            : HomeStyle.aiAssitantText
                        }>
                        Tools
                      </Text>
                    </TouchableOpacity>
                    {/* Refer Now Box */}
                    <TouchableOpacity onPress={handleRefer}>
                      <View style={HomeStyle.referNow}>
                        <Image
                          style={HomeStyle.referNowImage}
                          source={referImage}
                        />
                      </View>
                      <Text
                        style={
                          darkMode === false
                            ? HomeStyle.referNowText
                            : HomeStyle.referNowTextDark
                        }>
                        Refer
                      </Text>
                      <Text
                        style={
                          darkMode === false
                            ? HomeStyle.referNowText
                            : HomeStyle.referNowTextDark
                        }>
                        Now
                      </Text>
                    </TouchableOpacity>
                  </View>

                  {/* Row 2 */}
                  <View style={HomeStyle.row2}>
                    {/* Tool 4 */}
                    {seoTool && (
                      <TouchableOpacity
                        style={HomeStyle.toolBox}
                        onPress={() => handleCategoryPress('SEO Tools')}>
                        <View style={HomeStyle.tool}>
                          <Text style={HomeStyle.toolIcon}>🔍</Text>
                        </View>
                        <Text
                          style={
                            darkMode === false
                              ? HomeStyle.aiAssitantText
                              : HomeStyle.aiAssitantTextDark
                          }>
                          Seo
                        </Text>
                        <Text
                          style={
                            darkMode === false
                              ? HomeStyle.aiAssitantText
                              : HomeStyle.aiAssitantTextDark
                          }>
                          Tools
                        </Text>
                      </TouchableOpacity>
                    )}
                    {/* Tool 5 */}
                    {advertisingTool && (
                      <TouchableOpacity
                        style={HomeStyle.toolBox}
                        onPress={() =>
                          handleCategoryPress('Advertising Tools')
                        }>
                        <View style={HomeStyle.tool2}>
                          <Text style={HomeStyle.toolIcon}>🚀</Text>
                        </View>
                        <Text
                          style={
                            darkMode === false
                              ? HomeStyle.aiAssitantText
                              : HomeStyle.aiAssitantTextDark
                          }>
                          Ads
                        </Text>
                        <Text
                          style={
                            darkMode === false
                              ? HomeStyle.aiAssitantText
                              : HomeStyle.aiAssitantTextDark
                          }>
                          Tools
                        </Text>
                      </TouchableOpacity>
                    )}
                    {/* {hrTool &&
                  <TouchableOpacity
                    style={HomeStyle.toolBox}
                    onPress={() => handleCategoryPress('HR Tools')}>
                    <View style={HomeStyle.tool2}>
                      <Text style={HomeStyle.toolIcon}>🧑‍💻</Text>
                    </View>
                    <Text
                      style={
                        darkMode === false
                          ? HomeStyle.aiAssitantText
                          : HomeStyle.aiAssitantTextDark
                      }>
                      Hr
                    </Text>
                    <Text
                      style={
                        darkMode === false
                          ? HomeStyle.aiAssitantText
                          : HomeStyle.aiAssitantTextDark
                      }>
                      Tools
                    </Text>
                  </TouchableOpacity>} */}
                    {/* Tool 6 */}
                    <TouchableOpacity
                      style={HomeStyle.toolBox}
                      onPress={() => handleCategoryPress('Website Content')}>
                      <View style={HomeStyle.tool2}>
                        <Text style={HomeStyle.toolIcon}>🌐</Text>
                      </View>
                      <Text
                        style={
                          darkMode
                            ? HomeStyle.aiAssitantTextDark
                            : HomeStyle.aiAssitantText
                        }>
                        Website
                      </Text>
                      <Text
                        style={
                          darkMode
                            ? HomeStyle.aiAssitantTextDark
                            : HomeStyle.aiAssitantText
                        }>
                        Tools
                      </Text>
                    </TouchableOpacity>
                    {/* Tool 7 */}
                    <TouchableOpacity
                      style={HomeStyle.toolBox}
                      onPress={() => handleCategoryPress('E-Commerce Tools')}>
                      <View style={HomeStyle.tool2}>
                        <Text style={HomeStyle.toolIcon}>🛒</Text>
                      </View>
                      <Text
                        style={
                          darkMode
                            ? HomeStyle.aiAssitantTextDark
                            : HomeStyle.aiAssitantText
                        }>
                        E-commerce
                      </Text>
                      <Text
                        style={
                          darkMode
                            ? HomeStyle.aiAssitantTextDark
                            : HomeStyle.aiAssitantText
                        }>
                        Tools
                      </Text>
                    </TouchableOpacity>
                    {/* Tool 8 */}
                    <TouchableOpacity
                      style={HomeStyle.toolBox}
                      onPress={() => navigation.navigate('Assistant', {})}>
                      <View style={HomeStyle.tool2}>
                        <Image
                          style={HomeStyle.viewAllWhite}
                          source={viewAllWhite}
                        />
                      </View>
                      <Text
                        style={
                          darkMode === false
                            ? HomeStyle.aiAssitantText
                            : HomeStyle.aiAssitantTextDark
                        }>
                        View
                      </Text>
                      <Text
                        style={
                          darkMode === false
                            ? HomeStyle.aiAssitantText
                            : HomeStyle.aiAssitantTextDark
                        }>
                        All
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}
          </View>

          {/* -------------------------------------------------- */}
          {/* MORE TOOLS */}
          {/* -------------------------------------------------- */}

          {paidTools && (
            <View
              style={
                darkMode === false
                  ? HomeStyle.moreToolsContainer
                  : HomeStyle.moreToolsContainerDark
              }>
              <Text
                style={[
                  darkMode === false
                    ? HomeStyle.homeHeading
                    : HomeStyle.homeHeadingDark,
                  { paddingHorizontal: responsiveWidth(3) },
                ]}>
                PREMIUM TOOLS
              </Text>
              <ScrollView
                horizontal
                style={HomeStyle.moreToolsboxes}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                removeClippedSubviews={true}>
                {finalPaidToolList().map(({ id, name, desc, icon, link }) => {
                  return (
                    <TouchableOpacity
                      key={id}
                      onPress={() => {
                        if (link) {
                          isAuth
                            ? navigation.navigate(link)
                            : setIsModalVisible(true);
                        }
                      }}>
                      <ImageBackground
                        source={moreToolsBoxBgImg}
                        resizeMode="cover"
                        style={HomeStyle.moreToolBox}
                        imageStyle={{
                          top: responsiveHeight(-1),
                          left: responsiveWidth(12),
                          right: 0,
                          bottom: 0,
                          width: responsiveWidth(28),
                          height: responsiveWidth(27.5),
                          borderTopRightRadius: 25,
                        }}>
                        <View style={HomeStyle.imageContainer}>
                          <Image
                            source={icon}
                            style={HomeStyle.moreToolsImage}
                          />
                        </View>
                        <View>
                          <Text
                            style={
                              darkMode === false
                                ? HomeStyle.moreToolsHeading
                                : HomeStyle.moreToolsHeadingDark
                            }>
                            {name}
                          </Text>
                          <Text
                            style={
                              darkMode === false
                                ? HomeStyle.moreToolsDesc
                                : HomeStyle.moreToolsDescDark
                            }>
                            {desc}
                          </Text>
                        </View>
                      </ImageBackground>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>
          )}

          {/* -------------------------------------------------- */}
          {/* EXPLORE TOOLS */}
          {/* -------------------------------------------------- */}

          <View
            style={
              darkMode === false
                ? HomeStyle.exploreToolsContainer
                : HomeStyle.exploreToolsContainerDark
            }>
            <Text
              style={
                darkMode === false
                  ? HomeStyle.homeHeading
                  : HomeStyle.homeHeadingDark
              }>
              YOUR GO-TO TOOLS
            </Text>
            <View style={HomeStyle.exploreTools}>
              {/* Row 1 */}
              <View style={HomeStyle.exploreToolRow}>
                {/* Tool 1 */}
                {pdfToJpgActive && <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('UploadFile', {
                      tool: 'PDF to JPG',
                      desc: 'Transform PDFs into high-quality JPG images instantly with this reliable tool.',
                    })
                  }
                  style={HomeStyle.exploreToolBox}>
                  <View style={HomeStyle.exploreTool}>
                    <Image
                      style={HomeStyle.exploreToolIcon}
                      source={pdfToJpg}
                    />
                  </View>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    PDF to
                  </Text>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    JPG
                  </Text>
                </TouchableOpacity>}
                {/* Tool 2 */}
                {imageToPdfActive && <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('UploadFile', {
                      tool: 'Image to PDF',
                      desc: 'Convert your image files into high-quality, universally accessible PDF documents.',
                    })
                  }
                  style={HomeStyle.exploreToolBox}>
                  <View style={HomeStyle.exploreTool}>
                    <Image
                      style={HomeStyle.exploreToolIcon}
                      source={imageToPdf}
                    />
                  </View>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    Image to
                  </Text>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    PDF
                  </Text>
                </TouchableOpacity>}
                {/* Tool 3 */}
                {wordCountActive && <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('UploadFile', {
                      tool: 'Word Count',
                      desc: 'Effortlessly track your words and be relaxed from manual counting burdens. Simplify your task with ease.',
                    })
                  }
                  style={HomeStyle.exploreToolBox}>
                  <View style={HomeStyle.exploreTool}>
                    <Image
                      style={HomeStyle.exploreToolIcon}
                      source={wordCount}
                    />
                  </View>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    Word
                  </Text>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    Count
                  </Text>
                </TouchableOpacity>}
                {/* Tool 4 */}
                {mergePdfActive && <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('UploadFile', {
                      tool: 'Merge PDF',
                      desc: 'Combine multiple PDFs into one file efficiently and arrange them to your preference.',
                    })
                  }
                  style={HomeStyle.exploreToolBox}>
                  <View style={HomeStyle.exploreTool}>
                    <Image style={HomeStyle.exploreToolIcon} source={merge} />
                  </View>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    Merge
                  </Text>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    PDF
                  </Text>
                </TouchableOpacity>}
                {/* Tool 5 */}
                {textToPdfActive && <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('TextEditor', {
                      tool: 'Text to PDF',
                      fileName: '',
                    })
                  }
                  style={HomeStyle.exploreToolBox}>
                  <View style={HomeStyle.exploreTool}>
                    <Image
                      style={HomeStyle.exploreToolIcon}
                      source={textToPdf}
                    />
                  </View>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    Text to
                  </Text>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    PDF
                  </Text>
                </TouchableOpacity>}
              </View>

              {/* Row 2 */}
              <View style={[HomeStyle.exploreToolRow, { marginTop: 20 }]}>
                {/* Tool 6 */}
                {compresPdfActive && <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('UploadFile', {
                      tool: 'Compress PDF',
                      desc: 'Instantly reduce the file size by compressing PDF files while maintaining the same quality.',
                    })
                  }
                  style={HomeStyle.exploreToolBox}>
                  <View style={HomeStyle.exploreTool}>
                    <Image
                      style={HomeStyle.exploreToolIcon}
                      source={compress}
                    />
                  </View>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    Compress
                  </Text>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    PDF
                  </Text>
                </TouchableOpacity>}
                {/* Tool 7 */}
                {pdfSplitterActive && <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('UploadFile', {
                      tool: 'PDF Splitter',
                      desc: 'Split and organize your PDFs, and create a new document from specific pages.',
                    })
                  }
                  style={HomeStyle.exploreToolBox}>
                  <View style={HomeStyle.exploreTool}>
                    <Image
                      style={HomeStyle.exploreToolIcon}
                      source={splitter}
                    />
                  </View>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    PDF
                  </Text>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    Splitter
                  </Text>
                </TouchableOpacity>}
                {/* Tool 8 */}
                {barcodeScannerActive && <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('UploadFile', {
                      tool: 'Barcode Scanner',
                      desc: 'Efficiently scan any barcode for instant information retrieval.',
                    })
                  }
                  style={HomeStyle.exploreToolBox}>
                  <View style={HomeStyle.exploreTool}>
                    <Image style={HomeStyle.exploreToolIcon} source={barcode} />
                  </View>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    Barcode
                  </Text>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    Scanner
                  </Text>
                </TouchableOpacity>}
                {/* Tool 9 */}
                {base64ToPdfActive && <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('UploadFile', {
                      tool: 'Base64 to PDF',
                      desc: 'Convert your Base64 encoded files into PDF format with the help of this tool.',
                    })
                  }
                  style={HomeStyle.exploreToolBox}>
                  <View style={HomeStyle.exploreTool}>
                    <Image style={HomeStyle.exploreToolIcon} source={eSign} />
                  </View>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    Base64
                  </Text>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    to PDF
                  </Text>
                </TouchableOpacity>}
                {/* view all */}
                <TouchableOpacity
                  onPress={() => navigation.navigate('Tools')}
                  style={HomeStyle.toolBox}>
                  <View style={HomeStyle.exploreTool}>
                    <Image
                      style={HomeStyle.viewAllWhite}
                      source={viewAllGreen}
                    />
                  </View>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    View
                  </Text>
                  <Text
                    style={
                      darkMode === false
                        ? HomeStyle.aiAssitantText
                        : HomeStyle.aiAssitantTextDark
                    }>
                    All
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* </View> */}

          {/* -------------------------------------------------- */}
          {/* EXPLORE MORE */}
          {/* -------------------------------------------------- */}
        </ScrollView>
      </View>
      {blogTool && emailTool && <LoginModal
        visible={isModalVisible}
        onClose={handleCloseModal}
        heading="Login to continue"
        desc="Log in or sign up to access premium tools, file chat, AI Assistant, and more"
      />}
    </>
  );
};
