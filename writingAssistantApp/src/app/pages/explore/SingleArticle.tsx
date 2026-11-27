import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  TouchableOpacity,
  View,
  Text,
  Share,
  ToastAndroid,
  Dimensions,
  Animated,
  PanResponder,
  StyleSheet,
  Modal,
  BackHandler,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { SingleArticleStyle } from './SingleArticle.style';
import { WebView } from 'react-native-webview';
import Icons from '../../components/icons/Icons';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../interface/RootStackParamList.interface';
import {
  getDiscoverBookmarkData,
  getDiscoverData,
  resetDiscoverData,
} from '../../redux/discoverReducer/action';
import axios from 'axios';
import { Dispatch } from 'redux';
import config from '../../../../config';
import { BlurView } from '@react-native-community/blur';
import useFormatDate from '../../hooks/useFormatDate';
import LoginModal from '../../components/molecules/loginModal/LoginModal';

const API_KEY = config?.REACT_APP_API_BASE_URL;
const { width, height } = Dimensions.get('window');

const SingleArticle = ({ route }) => {
  const [loading, setLoading] = useState(false);
  const { discoverData, discoverBookmarkData } = useSelector((store: any) => store?.DiscoverReducer);
  const { token, isAuth, freeToken } = useSelector((store: any) => store?.AuthReducer);
  const { darkMode } = useSelector((store: any) => store?.AppReducer);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showWebView, setShowWebView] = useState(false);
  const [sourceUrl, setSourceUrl] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [limit, setLimit] = useState(0);
  const [newLimit, setNewLimit] = useState(10);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lastTap, setLastTap] = useState<number | null>(null);
  const finalToken = isAuth ? token?.access : freeToken;
  const { data } = route?.params;
  const dispatch: Dispatch<any> = useDispatch();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  console.log("firebase data: ", data)
  console.log("discoverData: ", discoverData)
  const handleCloseModal = () => {
    setIsModalVisible(false); // This will hide the modal
  };

// useEffect(() => {

//     const fetchData = async () => {
//         try {
//             setLoading(true);
//             dispatch(resetDiscoverData());
//             await dispatch(getDiscoverData(finalToken, limit, newLimit));
//         } catch (error) {
//             console.error("Error fetching discover data:", error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     fetchData();
// }, []);


  useEffect(() => {
    dispatch(getDiscoverBookmarkData(finalToken));
  }, [dispatch, finalToken]);

  const loadMoreData = () => {
    if (!isLoadingMore && discoverData.length >= 10) {
      setIsLoadingMore(true);

      setLimit(prevLimit => {
        const updatedLimit = prevLimit + 10;
        console.log("Updated limit:", updatedLimit);
        return updatedLimit;
      });

      setNewLimit(prevNewLimit => {
        const updatedNewLimit = prevNewLimit + 10;
        console.log("Updated newLimit:", updatedNewLimit);
        return updatedNewLimit;
      });

      // Use updated values directly for the API call
      const updatedLimit = limit + 10;
      const updatedNewLimit = newLimit + 10;

      dispatch(getDiscoverData(finalToken, updatedLimit, updatedNewLimit))
        .then(() => {
          setIsLoadingMore(false);
        })
        .finally(() => {
          setIsLoadingMore(false);
          // hideAnimatedLoader();
        });
    }
  };

  useEffect(() => {
    if (discoverData?.length) {
      const initialIndex = discoverData?.findIndex(
        item => item?._id === data?._id,
      );
      console.log("initialIndex:", initialIndex);

      if (initialIndex !== -1) {
        setCurrentIndex(initialIndex);
      } else {
        const updatedDiscoverData = [data, ...discoverData];
        dispatch({
          type: 'UPDATE_DISCOVER_DATA',
          payload: updatedDiscoverData,
        });
        setCurrentIndex(0);
      }
    }
  }, [data]);

  useEffect(() => {
    console.log("data123:", data)
    console.log("discoverData123:", discoverData)
  }, [data, discoverData])

  useEffect(() => {
    if (discoverData?.length > 0) {
      const checkBookmarked = Array.isArray(discoverBookmarkData)
        ? discoverBookmarkData?.some(
          (bookmark: any) => bookmark?._id === discoverData[currentIndex]?._id,
        )
        : false;

      setIsBookmarked(checkBookmarked);
    }
  }, [discoverBookmarkData, discoverData, currentIndex]);

  const handleBookmark = async (id: string) => {
    const url = `${API_KEY}news/favourite/?favourite=${isBookmarked ? false : true
      }&news_id=${id}`;
    const options = {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${finalToken}`,
        'Content-Type': 'application/json',
      },
    };

    try {
      const response = await axios(url, options);
      console.log('bookmarkResponse:', response);
      if (response?.status === 202) {
        ToastAndroid.showWithGravityAndOffset(
          isBookmarked
            ? 'Removed from bookmarks successfully'
            : 'Bookmarked successfully',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
        dispatch(getDiscoverBookmarkData(finalToken));
      }
    } catch (error) {
      console.error('Error bookmarking the news item:', error);
    }
  };

  const handleSourceClick = (url: string) => {
    setModalVisible(false);
    setSourceUrl(url);
    setShowWebView(true);
  };

  const handleBackPress = () => {
    if (showWebView) {
      setShowWebView(false);
      return true;
    }
    return false;
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackPress,
    );

    return () => backHandler.remove();
  }, [showWebView]);





  const handleShare = (item: any) => {
    const link = 'https://app.speedychat.io/discover';
    const message = `${item?.summary_dict?.title}\n\n${item?.summary_dict?.summary}\n\nMore info: ${link}`;

    Share.share({
      message: message,
      url: item?.featured_image,
      title: item?.summary_dict?.title,
    });
  };

  const position = useRef(new Animated.ValueXY()).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const nextCard = direction => {
    if (direction === 'up') {
      setCurrentIndex(prevIndex => {
        let newIndex = (prevIndex + 1) % discoverData?.length;

        if (newIndex == discoverData?.length - 5) {
          loadMoreData();
        } else {
          newIndex = (prevIndex + 1) % discoverData?.length;
        }
        return newIndex;
      });
    } else if (direction === 'down') {
      setCurrentIndex(prevIndex =>
        prevIndex === 0 ? discoverData?.length - 1 : prevIndex - 1,
      );
    }

    position.setValue({ x: 0, y: 0 });
    fadeAnim.setValue(0);

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (evt, gestureState) => {
      const { dx, dy } = gestureState;
      return Math.abs(dy) > 20 || Math.abs(dx) > 20;
    },
    onPanResponderMove: Animated.event(
      [null, { dx: position.x, dy: position.y }],
      { useNativeDriver: false },
    ),
    onPanResponderRelease: (evt, { dx, dy }) => {
      if (Math.abs(dy) > 120) {
        // Handle vertical swipe (up/down)
        Animated.timing(position, {
          toValue: { x: 0, y: dy > 0 ? height : -height },
          duration: 300,
          useNativeDriver: true,
        }).start(() => nextCard(dy > 0 ? 'down' : 'up'));
      } else if (Math.abs(dx) > 120) {
        if (dx < 0) {
          // Swipe left
          setModalVisible(true);
          Animated.spring(position, {
            toValue: { x: 0, y: 0 },
            friction: 5,
            useNativeDriver: true,
          }).start();
        } else {
          // Swipe right
          handleShare(discoverData[currentIndex]);
          Animated.spring(position, {
            toValue: { x: 0, y: 0 },
            friction: 5,
            useNativeDriver: true,
          }).start();
        }
      } else {
        // Return to original position if swipe is not strong enough
        Animated.spring(position, {
          toValue: { x: 0, y: 0 },
          friction: 5,
          useNativeDriver: true,
        }).start();
      }
    },
  });

  const handleDoubleTap = () => {
    const now = Date.now();

    if (lastTap && now - lastTap < 1000) {
      console.log('Double Tapped');
      handleBookmark(discoverData[currentIndex]?._id);
    }

    setLastTap(now);
  };

  const renderCard = (item: any, index: any) => {
    if (index < currentIndex) return null;
    const isCurrent = index === currentIndex;
    const isNext = index === currentIndex + 1;

    return (
      // <View key={item._id} style={{ paddingHorizontal: responsiveWidth(3) }}>
      <Animated.View
        {...(isCurrent ? panResponder.panHandlers : {})}
        key={item._id}
        style={[
          darkMode
            ? SingleArticleStyle.articleBoxDark
            : SingleArticleStyle.articleBox,
          {
            position: 'absolute',
            top: 0,
            zIndex: discoverData?.length - index, // Ensures proper stacking
            // opacity: isCurrent ? 1 : 0.8,
            transform: isCurrent
              ? position.getTranslateTransform()
              : [{ scale: isNext ? 0.96 : 0.92 }], // Slight scaling effect for the next card
          },
        ]}
        {...(isCurrent ? panResponder.panHandlers : {})}
      >
        <Image
          source={{ uri: item?.featured_image }}
          style={SingleArticleStyle.articleImage}
        />
        <Text style={SingleArticleStyle.badge}>SpeedyChat</Text>
        <Pressable
          onPress={
            isAuth ? handleDoubleTap : () => setIsModalVisible(true)
          }
          style={SingleArticleStyle.articleContentBox}>
          <View>
            <Text
              style={
                darkMode
                  ? SingleArticleStyle.articleHeadingDark
                  : SingleArticleStyle.articleHeading
              }>
              {item?.summary_dict?.title}
            </Text>
            {/* <Text
              style={
                darkMode
                  ? SingleArticleStyle.articleSummaryDark
                  : SingleArticleStyle.articleSummary
              }>
              {item.summary_dict.summary}
            </Text> */}

            <Text
              style={
                darkMode
                  ? SingleArticleStyle.articleSummaryDark
                  : SingleArticleStyle.articleSummary
              }>
              {renderSummaryWithKeywords(
                item?.summary_dict?.summary,
                item?.summary_dict?.keywords,
              )}
            </Text>
          </View>
          <Text
            style={
              darkMode
                ? SingleArticleStyle.articleNoteDark
                : SingleArticleStyle.articleNote
            }>
            Tap on below sources to get more detailed information
          </Text>
        </Pressable>

        <View style={SingleArticleStyle.articleFooter}>
          <TouchableOpacity
            onPress={() => setModalVisible(true)}
            style={SingleArticleStyle.sourcesIconBox}>
            {discoverData[currentIndex]?.reference_url?.map(
              (e: any, i: any) => (
                <Image
                  key={i}
                  source={{ uri: e.logo }}
                  style={SingleArticleStyle.sourcesIcon}
                />
              ),
            )}
            <Text
              style={{
                color: darkMode ? '#919eab' : '#1e1e1e',
                fontSize: responsiveFontSize(1.5),
              }}>
              {discoverData[currentIndex]?.reference_url?.length} Sources
            </Text>
          </TouchableOpacity>
          <Text
            style={
              darkMode
                ? SingleArticleStyle.articleFooterDateDark
                : SingleArticleStyle.articleFooterDate
            }>
            {useFormatDate(item?.created_at)}
          </Text>
        </View>
      </Animated.View>
      // </View>
    );
  };

  const renderSummaryWithKeywords = (summary: any, keywords: any) => {
    console.log("keywords: ", keywords)
    const keywordRegex = new RegExp(
      `\\b(${keywords?.map((k: any) => k?.Concept).join('|')})\\b`,
      'gi',
    );
    const parts = summary?.split(keywordRegex);
    console.log("parts: ", parts)

    return parts?.map((part: any, index: any) => {
      const keyword = keywords?.find((k: any) => k?.Concept.toLowerCase() === part?.toLowerCase(),);
      if (keyword) {
        return (
          <Text style={{ color: '#00a76f', fontWeight: 'bold', fontSize: responsiveFontSize(2) }} onPress={() => handleSourceClick(keyword?.Wikipedia_URL)}>
            {part}
          </Text>
        );
      }
      return <Text key={index}>{part}</Text>;
    });
  };

  return (
    <>
      {showWebView ? (
        <View style={{ flex: 1 }}>
          <TouchableOpacity
            onPress={handleBackPress}
            style={{
              marginVertical: responsiveHeight(2),
              marginLeft: responsiveWidth(3),
            }}>
            <Icons name="arrow-left" color="#1e1e1e" />
          </TouchableOpacity>
          <WebView
            source={{ uri: sourceUrl }}
            style={{
              flex: 1,
            }}
          />
        </View>
      ) : (
        <View
          style={
            darkMode
              ? SingleArticleStyle.containerDark
              : SingleArticleStyle.container
          }>
          <View style={SingleArticleStyle.articleHeader}>
            <TouchableOpacity onPress={navigation.goBack}>
              <Icons name="arrow-left" color={darkMode ? '#fff' : '#1e1e1e'} />
            </TouchableOpacity>
            <View style={SingleArticleStyle.articleBoxRightCta}>
              <TouchableOpacity
                style={{ marginTop: responsiveHeight(0.5) }}
                onPress={() => handleShare(discoverData[currentIndex])}>
                <Icons name="share" color={darkMode ? '#fff' : '#1e1e1e'} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  isAuth
                    ? handleBookmark(discoverData[currentIndex]?._id)
                    : setIsModalVisible(true)
                }>
                <Icons
                  name={isBookmarked ? 'bookmark' : 'bookmark-border'}
                  color="#42ccb4"
                />
              </TouchableOpacity>
            </View>
          </View>
          {
            loading ? (
              <View style={[darkMode && { backgroundColor: "#131920" }, { justifyContent: 'center', alignItems: 'center', margin: 'auto', height: "90%", width: "100%" }]}>
                <ActivityIndicator size="large" color={darkMode ? '#fff' : '#1e1e1e'} />
              </View>
            ) : (
              <View style={SingleArticleStyle.outerBox}>
                {discoverData?.map(renderCard)}
              </View>
            )
          }
          {/* <View style={SingleArticleStyle.outerBox}>
            {discoverData?.map(renderCard)}
          </View> */}
        </View>
      )}

      <Modal animationType="slide" transparent={true} visible={modalVisible}>
        <BlurView
          style={SingleArticleStyle.blurView}
          blurType="dark"
          blurAmount={4}
        />
        <TouchableOpacity
          activeOpacity={1}
          style={SingleArticleStyle.modalContainer}>
          <View
            style={
              darkMode
                ? SingleArticleStyle.modalContentDark
                : SingleArticleStyle.modalContent
            }>
            {discoverData[currentIndex]?.reference_url
              ?.slice(0, 4)
              .map((e, i) => (
                <TouchableOpacity
                  key={i}
                  style={SingleArticleStyle.sourcesBox}
                  onPress={() => handleSourceClick(e?.url)}>
                  <Image
                    source={{ uri: e?.logo }}
                    style={SingleArticleStyle.sourcesIconUrls}
                  />
                  <Text
                    style={
                      darkMode
                        ? SingleArticleStyle.sourcesNameDark
                        : SingleArticleStyle.sourcesName
                    }>
                    {e?.domain}
                  </Text>
                </TouchableOpacity>
              ))}
            <TouchableOpacity
              style={SingleArticleStyle.modalBackground}
              onPress={() => setModalVisible(false)}>
              <Text
                style={{
                  color: '#fff',
                  fontSize: responsiveFontSize(2),
                }}>
                X
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
      <LoginModal
        visible={isModalVisible}
        onClose={handleCloseModal}
        heading="Thanks for trying SpeedyChat"
        desc="Log in or sign up to access your chat history, file chat, and more"
      />
    </>
  );
};

export default SingleArticle;
