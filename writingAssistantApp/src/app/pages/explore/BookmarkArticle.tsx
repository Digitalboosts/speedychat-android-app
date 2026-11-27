import React from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { BookmarkArticleStyle } from './BookmarkArticle.style';
import { useSelector } from 'react-redux';
import Icons from '../../components/icons/Icons';
import { Image, Text } from 'react-native-elements';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../interface/RootStackParamList.interface';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import useFormatDate from '../../hooks/useFormatDate';

const BookmarkArticle = () => {
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const { discoverData, discoverBookmarkData } = useSelector(
    (store: any) => store.DiscoverReducer,
  );

  // // Filtering news articles where ID is present in the second array
  // const filteredArticles = discoverData.filter((article: any) =>
  //   discoverBookmarkData?.favourate.includes(article._id),
  // );

  console.log('DddL:', discoverBookmarkData);
  // console.log('filteredArticles:', filteredArticles);

  return (
    <View
      style={
        darkMode
          ? BookmarkArticleStyle.containerDark
          : BookmarkArticleStyle.container
      }>
      {/* ------------- HEADER -------------------------------- */}
      <View
        style={
          darkMode === false
            ? BookmarkArticleStyle.heading
            : BookmarkArticleStyle.headingDark
        }>
        <View style={BookmarkArticleStyle.leftBtns}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icons name="arrow-left" color={darkMode ? "#fff" : "#1e1e1e"} />
          </TouchableOpacity>
          <Text style={darkMode ? BookmarkArticleStyle.headingTextDark : BookmarkArticleStyle.headingText}>Bookmarked</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Discover')}>
          <Icons name="compass" color={darkMode ? "#fff" : "#1e1e1e"} size={20} />
        </TouchableOpacity>
      </View>

      <View style={BookmarkArticleStyle.contentContainer}>
        <ScrollView style={BookmarkArticleStyle.articleContainer}>
          <View
            style={{
              marginBottom: responsiveHeight(5),
              marginTop: responsiveHeight(2),
            }}>
            {discoverBookmarkData?.length > 0 ? (
              discoverBookmarkData.map((ele, index) => (
                <TouchableOpacity
                  key={index}
                  style={darkMode ? BookmarkArticleStyle.articleBoxDark : BookmarkArticleStyle.articleBox}
                  onPress={() =>
                    navigation.navigate('SingleArticle', { data: ele })
                  }>
                  <View style={BookmarkArticleStyle.articleImageBox}>
                    <Image
                      source={{ uri: ele.featured_image }}
                      style={BookmarkArticleStyle.articleImage}
                    />
                  </View>
                  <Text style={darkMode ? BookmarkArticleStyle.articleHeadingDark : BookmarkArticleStyle.articleHeading}>
                    {ele.summary_dict.title}
                  </Text>
                  <Text style={darkMode ? BookmarkArticleStyle.articleSummaryDark : BookmarkArticleStyle.articleSummary}>
                    {ele.summary_dict.summary.slice(0, 150)}
                  </Text>

                  {/* FOOTER */}
                  <View style={BookmarkArticleStyle.articleFooter}>
                    <View style={BookmarkArticleStyle.sourcesIconBox}>
                      <Icons name="bookmark" color="#42ccb4" />
                      <Text
                        style={{
                          color: darkMode ? '#919eab' : '#1e1e1e',
                          fontSize: responsiveFontSize(1.5),
                        }}>
                        {' '}
                        Bookmarked
                      </Text>
                    </View>
                    <Text style={darkMode ? BookmarkArticleStyle.articleFooterDateDark : BookmarkArticleStyle.articleFooterDate}>
                      {useFormatDate(ele.created_at)}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))
            ) : (
              <View style={BookmarkArticleStyle.noDataContainer}>
                <Icons name="bookmark-outline" size={60} color="#42ccb4" />
                <Text
                  style={{
                    color: darkMode ? '#919eab' : '#1e1e1e',
                    fontSize: responsiveFontSize(2.5),
                    marginTop: responsiveHeight(2),
                    textAlign: 'center',
                  }}>
                  No Bookmarked Data Found
                </Text>
                <Text
                  style={{
                    color: darkMode ? '#727e8a' : '#3e3e3e',
                    fontSize: responsiveFontSize(2),
                    marginTop: responsiveHeight(1),
                    textAlign: 'center',
                  }}>
                  Start bookmarking articles to easily access them here.
                </Text>
              </View>
            )}
          </View>
        </ScrollView>
      </View>

    </View>
  );
};

export default BookmarkArticle;
