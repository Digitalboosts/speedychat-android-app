import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  Image,
  Animated,
  Easing,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { ExploreStyle } from './Explore.style';
import { CategoryButton } from '../../components/atoms/categoryButton/CategoryButton';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {
  getDiscoverBookmarkData,
  getDiscoverData,
  resetDiscoverData,
} from '../../redux/discoverReducer/action';
import { Dispatch } from 'redux';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../interface/RootStackParamList.interface';
import Icons from '../../components/icons/Icons';
import useFormatDate from '../../hooks/useFormatDate';
import LoginModal from '../../components/molecules/loginModal/LoginModal';

const Explore = () => {
  // const category = ['All', 'Science', 'Technology', 'Sports', 'Entertainment'];
  const dispatch: Dispatch<any> = useDispatch();
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const { allMessage, token, freeToken, isAuth } = useSelector((store: any) => store.AuthReducer);
  const { discoverData, discoverBookmarkData } = useSelector((store: any) => store.DiscoverReducer);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const scrollViewRef = useRef<ScrollView>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [finalData, setFinalData] = useState([]);
  const [isLoadingMore, setIsLoadingMore] = useState(false); // State to handle loading more data
  const [limit, setLimit] = useState(0); // State to manage current data limit
  const [newLimit, setNewLimit] = useState(10); // State to manage current data limit
  const [isPaused, setIsPaused] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [showLoader, setShowLoader] = useState(false); // Track loader visibility
  const loaderAnim = useRef(new Animated.Value(0)).current; // Animation value for loader
  const category1 = allMessage.filter((tool: any) => tool.tool_name === 'NewsApp').map((tool: any) => tool.msg)[0];
  let jsonStr = category1.replace(/'/g, '"');
  const category = JSON.parse(jsonStr);
  const [filteredData, setFilteredData] = useState(category);
  const finalToken = isAuth ? token.access : freeToken;
  const marqueeAnim = useRef(new Animated.Value(0)).current;

  console.log("discoverData:", discoverData)

  // Animate loader appearance
  const showAnimatedLoader = () => {
    Animated.timing(loaderAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  // Animate loader disappearance
  const hideAnimatedLoader = () => {
    Animated.timing(loaderAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setShowLoader(false));
  };

  const handleCloseModal = () => {
    setIsModalVisible(false); // This will hide the modal
  };

  // filter data based on the category
  useEffect(() => {
    if (activeCategory === 'All') {
      setFinalData(discoverData);
    } else {
      setFinalData(
        discoverData.filter((item: any) => item.categories.toLowerCase() === activeCategory.toLowerCase()),
      );
    }
  }, [activeCategory, discoverData]);

  // manage state when category clicked
  const handleCategoryPress = (categoryName: string) => {
    setActiveCategory(categoryName);
    if (categoryName === 'All') {
      setFilteredData(category);
    } else {
      const selectedCategory = category.find((cat: any) => cat === categoryName);
      setFilteredData(selectedCategory ? [selectedCategory] : []);
    }
  };

  // fetch the discover data when enters into the discover page and before that reset the previous redux data
  useFocusEffect(
    useCallback(() => {
      // Clear state before fetching new data
      dispatch(resetDiscoverData());
      setIsLoading(true);
      console.log("limit: ", limit);
      console.log("newLimit: ", newLimit);
      dispatch(getDiscoverData(finalToken, limit, newLimit))
        .then(() => {
          setIsLoading(false);
        })
        .catch(() => {
          setIsLoading(false);
        });
      return () => {
      };
    }, [])
  );



  // Animation handling
  const startMarquee = () => {
    Animated.loop(
      Animated.timing(marqueeAnim, {
        toValue: -500, // Adjust based on content width
        duration: 10000, // Speed of the marquee
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
  };

  const stopMarquee = () => {
    marqueeAnim.stopAnimation();
  };

  useEffect(() => {
    startMarquee(); // Start marquee initially

    return () => {
      stopMarquee(); // Stop animation on component unmount
    };
  }, []);

  // Play/Pause toggle logic
  const toggleMarquee = () => {
    if (isPaused) {
      startMarquee(); // Resume marquee
    } else {
      stopMarquee(); // Pause marquee
    }
    setIsPaused(!isPaused);
  };

  const loadMoreData = () => {
    console.log("helllllllllllllll")
    if (!isLoadingMore && finalData.length >= 10) {
      showAnimatedLoader();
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
          setIsLoading(false);
        })
        .finally(() => {
          setIsLoadingMore(false);
          hideAnimatedLoader();
        });
    }
  };


  const renderArticleItem = ({ item, darkMode, navigation }) => (
    <TouchableOpacity
      style={darkMode ? ExploreStyle.articleBoxDark : ExploreStyle.articleBox}
      onPress={() => navigation.navigate('SingleArticle', { data: item })}
    >
      <View style={ExploreStyle.articleImageBox}>
        <Image source={{ uri: item?.featured_image }} style={ExploreStyle.articleImage} />
      </View>
      <Text style={darkMode ? ExploreStyle.articleHeadingDark : ExploreStyle.articleHeading}>
        {item?.summary_dict?.title}
      </Text>
      <Text style={darkMode ? ExploreStyle.articleSummaryDark : ExploreStyle.articleSummary}>
        {item?.summary_dict?.summary.slice(0, 150)}
      </Text>
      <View style={ExploreStyle.articleFooter}>
        <View style={ExploreStyle.sourcesIconBox}>
          {item?.reference_url?.map((e, i) => (
            <Image key={i} source={{ uri: e?.logo }} style={ExploreStyle.sourcesIcon} />
          ))}
          <Text
            style={{
              color: darkMode ? '#919eab' : '#1e1e1e',
              fontSize: responsiveFontSize(1.5),
            }}
          >
            {' '}
            {item?.reference_url?.length} Sources
          </Text>
        </View>
        <Text
          style={darkMode ? ExploreStyle.articleFooterDateDark : ExploreStyle.articleFooterDate}
        >
          {useFormatDate(item?.created_at)}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <>
      <View
        style={darkMode ? ExploreStyle.containerDark : ExploreStyle.container}>
        {/* ------------- HEADER -------------------------------- */}
        <View
          style={
            darkMode === false ? ExploreStyle.heading : ExploreStyle.headingDark
          }>
          <View style={ExploreStyle.leftBtns}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Icons name="arrow-left" color={darkMode ? '#fff' : '#1e1e1e'} />
            </TouchableOpacity>
            <Text
              style={
                darkMode
                  ? ExploreStyle.headingTextDark
                  : ExploreStyle.headingText
              }>
              Discover
            </Text>
          </View>
          <TouchableOpacity
            onPress={() =>
              isAuth
                ? navigation.navigate('BookmarkArticle')
                : setIsModalVisible(true)
            }>
            <Icons
              name="bookmark"
              color={darkMode ? '#fff' : '#1e1e1e'}
              size={23}
            />
          </TouchableOpacity>
        </View>

        {/* Category Buttons */}
        <View style={ExploreStyle.categoryBtns}>
          <ScrollView
            ref={scrollViewRef}
            horizontal
            showsHorizontalScrollIndicator={false}>
            <CategoryButton
              text="All"
              isActive={activeCategory === 'All'}
              onPress={() => handleCategoryPress('All')}
            />
            {category
              .filter(categoryName => categoryName !== 'All')
              .map((categoryName, index) => (
                <CategoryButton
                  key={categoryName}
                  text={categoryName}
                  isActive={activeCategory === categoryName}
                  onPress={() => handleCategoryPress(categoryName)}
                />
              ))}
          </ScrollView>
        </View>

        <View style={ExploreStyle.contentContainer}>
          <View style={ExploreStyle.topStories}>
            <View style={ExploreStyle.topStoriesTextBox}>
              <Text style={ExploreStyle.topStoriesText}>Top Stories</Text>
            </View>

            <View
              style={{
                position: 'relative',
                zIndex: -1,
                backgroundColor: darkMode ? '#1c252e' : '#fbfbfb',
              }}>
              <Animated.View
                style={[
                  ExploreStyle.topStoriesContentWrapper,
                  { transform: [{ translateX: marqueeAnim }] },
                ]}>
                {discoverData.map((ele, index) => (
                  <Pressable
                    key={index}
                    style={ExploreStyle.topStoriesContent}
                    onPress={() =>
                      navigation.navigate('SingleArticle', { data: ele })
                    }>
                    <Image
                      source={{ uri: ele.featured_image }}
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 10,
                        marginRight: 10,
                      }}
                    />
                    <View>
                      <Text
                        style={{
                          fontWeight: '700',
                          color: darkMode ? '#fff' : '#1e1e1e',
                        }}>
                        {ele?.summary_dict?.title?.slice(0, 30)}
                      </Text>
                      <Text
                        style={{
                          fontSize: responsiveFontSize(1.2),
                          color: darkMode ? '#fff' : '#1e1e1e',
                        }}>
                        {useFormatDate(ele.created_at)}
                      </Text>
                    </View>
                  </Pressable>
                ))}
              </Animated.View>
            </View>
          </View>
          {isLoading && (
            <ActivityIndicator size="large" color={darkMode ? '#333' : '#1e1e1e'} />

          )}
          <FlatList
            data={finalData}
            keyExtractor={(item, index) => `${item?.id || index}`}
            renderItem={({ item }) => renderArticleItem({ item, darkMode, navigation })}
            contentContainerStyle={{
              // marginBottom: responsiveHeight(5),
              // marginTop: responsiveHeight(2),
              borderWidth: 1,
              borderColor: 'transparent',
              paddingTop: responsiveHeight(2),
            }}
            onEndReached={() => {
              if (!isLoadingMore) {
                loadMoreData();
              }
            }}
            // onEndReached={loadMoreData}
            onEndReachedThreshold={0.5}
            ListFooterComponent={
              isLoadingMore && (
                <Animated.View
                  style={{
                    position: 'absolute',
                    bottom: 10,
                    left: 0,
                    right: 0,
                    height: 110,
                    backgroundColor: darkMode ? '#333' : 'rgba(255, 255, 255, 0.7)',
                    justifyContent: 'center',
                    alignItems: 'center',
                    // marginBottom: 20,
                    transform: [{
                      translateY: loaderAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [50, 0], // Slide up effect
                      })
                    }],
                  }}
                >
                  <ActivityIndicator size="large" color={darkMode ? '#333' : '#1e1e1e'} />
                </Animated.View>
              )
            }
          />
        </View>
      </View>
      <LoginModal
        visible={isModalVisible}
        onClose={handleCloseModal}
        heading="Thanks for trying SpeedyChat"
        desc="Log in or sign up to access your chat history, file chat, and more"
      />
    </>
  );
};

export default Explore;
