import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, ScrollView, Alert, ToastAndroid } from 'react-native';

// internal imports
import { Button } from '../../atoms/button/Button';
import { CategoryFormStyle } from './CategoryForm.style';
import * as Api from '../../../redux/fileReducer/action';
import { accessTokenFromRefresh, walletBalance, walletTransactionHistory } from '../../../redux/authReducer/action';
import { RootStackParamList } from '../../../navigations/BottomNavigation';
import useRefreshToken from '../../atoms/handleRefreshToken/useRefreshToken';

// third party libraries
import { Picker } from '@react-native-picker/picker';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Dispatch } from 'redux';
import useLogout from '../../../hooks/useLogout';
import DisclaimerText from '../../atoms/disclaimerText/DisclaimerText';
import AsyncStorage from '@react-native-async-storage/async-storage';
import config from '../../../../../config/index';
import { SpinnerCompo } from '../spinnerCompo/SpinnerCompo';
const API_KEY = config.REACT_APP_API_BASE_URL;

// interface
interface ICategoryForm {
  category: string;
  formData: any;
  onInputChange: any;
  // onSubmit?: any;
  onApiSuccess: any;
  onApiError: any;
}
interface IMoreSettings {
  formData: any;
  handleFieldChange: any;
  showTone: any;
  showLanguage: any;
}
const CategoryForm = ({
  category,
  formData,
  onInputChange,
  // onSubmit,
  onApiSuccess,
  onApiError,
  handleTopup,
  setFormData,
  setAmount,
}) => {
  const { token, account, allMessage, transactionHistory } = useSelector(store => store.AuthReducer);
  const [loading, setLoading] = useState(false);
  const [dailyLimit, setDailyLimit] = useState(false);
  const [dailyFreeLimitCount, setDailyFreeLimitCount] = useState(0);
  const price = allMessage.filter((tool) => tool.tool_name === category).map((tool) => tool.price)[0]
  const dispatch: Dispatch<any> = useDispatch();
  const refreshToken = useRefreshToken();
  const { handleLogout } = useLogout();
  const { darkMode } = useSelector(store => store.AppReducer);


  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleFieldChange = (fieldName: string, value: string) => {
    onInputChange(category, fieldName, value);
  };

  const DAILY_FREE_AI_ASSISTANT_LIMIT = allMessage.find((tool: any) => tool.tool_name === "DAILY_FREE_AI_ASSISTANT_LIMIT" && tool.status === "active").price;
  const aiAssitantFreeLimit = allMessage.some((tool: any) => tool.tool_name === "DAILY_FREE_AI_ASSISTANT_LIMIT" && tool.status === "active");
  // const [dailyAiAssistantLimitLeft, setDailyAiAssistantLimitLeft] = useState(DAILY_FREE_AI_ASSISTANT_LIMIT.c);
  function filterTransactions(transactions: any) {
    const today = new Date().toISOString().split('T')[0]; // Get today's date in YYYY-MM-DD format

    const totalNumberOfTransactions = transactions
      .filter((transaction: any) => {
        const transactionDate: any = new Date(transaction.timestamp);
        if (isNaN(transactionDate)) {
          return false; // Skip invalid dates
        }
        const formattedTransactionDate = transactionDate.toISOString().split('T')[0]; // Extract the date part of the transaction date
        return formattedTransactionDate === today;
      })
      .filter((transaction: any) => transaction.transaction_type === 'Debited from')
      .filter((transaction: any) => transaction.reason.includes('AI Assistant'))
      .filter((transaction: any) => transaction.amount === '0.00');
    setDailyFreeLimitCount(totalNumberOfTransactions.length);
    const dailyLimitExceeded = totalNumberOfTransactions.length >= DAILY_FREE_AI_ASSISTANT_LIMIT?.price;
    setDailyLimit(dailyLimitExceeded);
    return dailyLimitExceeded;
  }

  useEffect(() => {
    filterTransactions(transactionHistory);
  }, [transactionHistory]);

  useEffect(() => {
    setAmount(dailyFreeLimitCount >= DAILY_FREE_AI_ASSISTANT_LIMIT ? price : 0);
  }, [dailyFreeLimitCount])

  const handleCategorySubmit = () => {

    const apiFunctions = {
      'Blog Topic Ideas': Api.blogTopicIdea,
      'Blog Outlines': Api.blogOutline,
      'Blog Content': Api.blogContent,
      'Image Brief for Blog': Api.blogImageBrief,
      'Blog Title Generator': Api.blogTitleGenerator,
      'Blog Content Calendar': Api.blogContentCalendar,
      'Quick 1-Click Blog post': Api.blogQuickClick,
      'Rewrite Article with Keywords': Api.blogRewriteArticle,
      'Advanced Blog post': Api.blogAdvancedPost,
      'SEO-Optimized Blog Post': Api.blogSeoOptimizedPost,
      'Human Written Blog Post': Api.blogHumanWritten,
      'All in one Social Post': Api.allInOneSocialPost,
      'Hidden Fact Finder': Api.hiddenFactFinder,
      'Social Media Calendar': Api.socialMediaCalendar,
      'Facebook Post': Api.facebookPost,
      'Instagram Carousel': Api.instagramCarousel,
      'Instagram Caption': Api.instagramCaption,
      'LinkedIn Post': Api.linkedinPost,
      'Pinterest Pin': Api.pinterestPin,
      'Instagram Hashtag Generator': Api.instagramHashtagGenerator,
      'Script for YouTube Video': Api.youtubeScript,
      'Script for TikTok Video': Api.tiktokScript,
      'Script for Instagram Reel': Api.instagramReelsScript,
      'Twitter Post': Api.twitterPost,
      'Hook Generator': Api.hookGenerator,
      'Motivational Posts': Api.motivationalPosts,
      'TikTok Caption': Api.tiktokCaption,
      'Instagram Threads Generator': Api.instagramThreadsGenerator,
      'Replies for Instagram': Api.repliesForInstagram,
      'Replies for LinkedIn': Api.repliesForLinkedin,
      'Replies for Twitter': Api.repliesForTwitter,
      'Replies for Facebook': Api.repliesForFacebook,
      'YT Idea & Content Planner': Api.ytIdeaAndContentPlanner,
      'Title & Thumbnail Ideas': Api.ytTitleAndThumbnail,
      'YT Script Creator': Api.ytScriptCreator,
      'Description & Tags': Api.ytDescAndTags,
      'Timestamps': Api.ytTimestamps,
      'Shorts & Reels Creator': Api.ytShortsAndReels,
      'Explainer Video Script': Api.ytExplainerVideoScript,
      'Youtube Tag Generator': Api.ytTagGenerator,
      'Meta Title and Description': Api.metaTileAndDesc,
      'Create Topical Map': Api.createTopicalMap,
      'Clickbait Title Generator': Api.clickbaitTitleGenerator,
      'Quora Answer': Api.quoraAnswer,
      'Long-tail Keyword Generator': Api.longTailKeywordGenerator,
      'Related Keyword & On Page SEO Guide': Api.relatedKeywordAndOnpageSeoGuide,
      'Ad Copy': Api.adCopy,
      'Google Ad Copy': Api.googleAdCopy,
      'Ad Hook Creator': Api.adHookCreator,
      'Facebook Ad Copy': Api.fbAdCopy,
      'Ad Targeting Helper': Api.adTargetingHelper,
      'Find User Pain Point': Api.findYourPainPoint,
      'LinkedIn Ad': Api.linkedinAd,
      'TikTok Ads': Api.tiktokAds,
      'Add Emojis to Text': Api.addEmojiToText,
      'Text Improver': Api.textImprover,
      'Summarize Pro': Api.summarizerPro,
      'Rewrite Article (Plagiarism Free & AI Detector Bypass)': Api.rewriteArticleBypassPlagiarism,
      'Rewrite Article (Extreme AI Bypass)': Api.rewriteArticleBypassAi,
      'Domain Name Ideas': Api.domainNameIdeas,
      'Creative Home Page': Api.creativeHomepage,
      'Service Page Content': Api.servicePageContent,
      'About Us Page': Api.aboutUsPageContent,
      'Get Service Descriptions': Api.getServicesDescriptions,
      'Individual Service - Full Page': Api.individualService,
      'Image Content of the Landing Page': Api.landingPageImageContent,
      'Generate Email': Api.generateEmail,
      'Rewrite Email': Api.rewriteEmail,
      'Reply to Email': Api.replyToEmail,
      'Sales Email v1': Api.salesEmailV1,
      'Sales Email v2': Api.salesEmailV2,
      'Promotion E-Mail': Api.promotionEmail,
      'Email Subject Lines': Api.emailSubjectLine,
      'Abandoned Cart E-Mails': Api.abandonedCartEmails,
      'Lead Magnet Ideas': Api.leadMagnetIdeas,
      'Newsletter E-Mail': Api.newsletterEmail,
      'Cold Email': Api.coldEmail,
      'Follow-up Cold Email': Api.followUpColdEmails,
      'Application Writing': Api.generateApplication,
      'Product Description': Api.productDescription,
      'Tagline Generator': Api.taglineGenerator,
      'Optimize eBay Listing': Api.optimizeEbayListing,
      'Amazon Product Description': Api.amazonProductDescription,
      'Niche Idea Generator': Api.nicheIdeaGenerator,
      'Logo Design Ideas': Api.logoDesignIdeas,
      'AI Art': Api.aiArt,
      'Video to Article Converter': Api.videoToArticleConverter,
      'Article to Video Script Convertor': Api.articleToVideoConverter,
      'Blog to Reels Script': Api.blogToReelsScript,
      'YouTube video to Blog Post': Api.youtubeVideoToBlogpost,
      'Job Description Generator': Api.jobDescriptionGenerator,
      'Interview Scheduling Email Generator': Api.interviewSchedulingEmailGenerator,
      'Employee Confirmation Email': Api.employeeConfirmationEmail,
      'On-boarding Process Email': Api.onboardingProcessEmail,
      'Job Rejection Email Generator': Api.jobRejectionEmail,
      'Employee Survey Questionnaire Generator': Api.employeeSurveyQuestionaireGenerator,
      'Employee Referral Email Generator': Api.employeeReferralEmailGenerator,
      'Exit Interview Questionnaire Generator': Api.exitInterviewQuestionnaireGenerator,
      'Interview Assessment Questionnaire Generator': Api.interviewAssesmentQuestionnaireGenerator,
      'Interview Feedback / AI Assesment Feedback': Api.interViewOrAiFeedback,
      'Fun Friday Ideas': Api.funFridayIdeas,
      'Potential Candidate Reach Out Email Generator': Api.potentialCandidate,
      'Song Lyrics Designer': Api.songLyricsDesigner,
      'Generate Web Story': Api.generateWebStory
    };

    const apiFunction = apiFunctions[category];
    if (!apiFunction) return;

    const executeApiCall = async () => {
      try {

        // Update wallet balance and transaction history after a successful API call
        await Promise.all([
          dispatch(walletBalance(token)),
          dispatch(walletTransactionHistory(token))
        ]);
        // Make the API call
        const response = await dispatch(apiFunction({ formData, token: token.access }));

        if (response.status) {
          onApiSuccess(response.data.msg);

        }
      } catch (error) {
        if (error.response?.status === 401) {
          try {
            // Refresh token and retry API call if unauthorized
            const newToken = await refreshToken();
            const response = await dispatch(apiFunction({ formData, token: newToken.access }));

            if (response.status) {
              onApiSuccess(response.data.msg);
              // onSubmit(category);
            }
          } catch (err) {
            handleLogout();
          }
        } else if (error.response?.status === 502) {
          // Handle server overload error
          ToastAndroid.showWithGravityAndOffset(
            'Our server is experiencing heavy traffic. Please be patient.',
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50
          );
        } else {
          // Handle other errors (optional)
          console.error("An unexpected error occurred:", error);
        }
      }
    };

    executeApiCall();
    setFormData({})
    navigation.navigate('AllFiles', { toolName: 'AI Assistant', next: true });
  };



  const performHandleSubmit = () => {
    if (dailyFreeLimitCount < DAILY_FREE_AI_ASSISTANT_LIMIT) {
      Alert.alert(
        'Free Limit Alert',
        `You have used ${dailyFreeLimitCount} of your daily ${DAILY_FREE_AI_ASSISTANT_LIMIT} free requests.`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Proceed',
            onPress: () => handleCategorySubmit(),
            style: 'default',
          },
        ],
        { cancelable: true } // Allows the user to dismiss the alert by tapping outside
      );
    } else if (price > account) {
      Alert.alert(
        'Insufficient Credit Alert',
        `You have ${account} credits, but ${price} are required. Please add credits to proceed.`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Add Credits', onPress: () => handleTopup() },
        ],
        { cancelable: false },
      );
    } else if (dailyFreeLimitCount >= DAILY_FREE_AI_ASSISTANT_LIMIT) {
      Alert.alert(
        'Credit Deduction Alert',
        `${price} credits will be deducted. Please confirm to proceed.`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Confirm', onPress: () => handleCategorySubmit() },
        ],
        { cancelable: false },
      );
    }

  };

  const ArtWork = ({ }) => {
    return (
      <>
        <Text
          style={
            darkMode === false
              ? CategoryFormStyle.label
              : CategoryFormStyle.labelDark
          }>
          Which art form to use?
        </Text>
        <Picker
          style={CategoryFormStyle.setting}
          selectedValue={formData.art_form || ''}
          onValueChange={itemValue => handleFieldChange('art_form', itemValue)}>
          <Picker.Item label="Select" value="" />
          <Picker.Item label="Photography" value="photography" />
          <Picker.Item label="Illustration" value="illustration" />
          <Picker.Item label="Watercolor" value="watercolor" />
          <Picker.Item label="Oil painting" value="oilPainting" />
          <Picker.Item label="Comics" value="comics" />
          <Picker.Item label="Pixar 3D" value="pixar3D" />
          <Picker.Item
            label="Digital illustration"
            value="digitalIllustration"
          />
          <Picker.Item label="Artwork" value="artwork" />
          <Picker.Item label="Paperwork" value="paperwork" />
          <Picker.Item label="3D" value="3d Paperwork" />
          <Picker.Item label="Other" value="other" />
        </Picker>
      </>
    );
  };

  const MoreSettings = ({
    formData,
    handleFieldChange,
    showTone,
    showLanguage,
  }: IMoreSettings) => {
    return (
      <View
        style={
          darkMode === false
            ? CategoryFormStyle.moreSettings
            : CategoryFormStyle.moreSettingsDark
        }>
        <Text
          style={
            darkMode === false
              ? CategoryFormStyle.label
              : CategoryFormStyle.labelDark
          }>
          ⚙️ More Settings
        </Text>
        <View
          style={
            darkMode === false
              ? CategoryFormStyle.moreSettingsContainer
              : CategoryFormStyle.moreSettingsContainerDark
          }>
          {showTone && (
            <View
              style={
                darkMode === false
                  ? CategoryFormStyle.moreSettingsOptions
                  : CategoryFormStyle.moreSettingsOptionsDark
              }>
              <Text
                style={
                  darkMode === false
                    ? CategoryFormStyle.settingsLabel
                    : CategoryFormStyle.labelDark
                }>
                Tone
              </Text>
              <Picker
                selectedValue={formData.tone || ''}
                onValueChange={itemValue =>
                  handleFieldChange('tone', itemValue)
                }>
                <Picker.Item label="Default" value="" />
                <Picker.Item label="Authoritative" value="authoritative" />
                <Picker.Item label="Friendly" value="friendly" />
                <Picker.Item label="Professional" value="professional" />
                <Picker.Item label="Confident" value="confident" />
                <Picker.Item label="Persuasive" value="persuasive" />
                <Picker.Item label="Emotional" value="emotional" />
                <Picker.Item label="Formal" value="formal" />
                <Picker.Item label="Humorous" value="humorous" />
                <Picker.Item label="Informal" value="informal" />
                <Picker.Item label="Playful" value="playful" />
                <Picker.Item label="Otimistic" value="optimistic" />
                <Picker.Item label="Pessimistic" value="pessimistic" />
                <Picker.Item label="Ironic" value="ironic" />
                <Picker.Item label="Sarcastic" value="sarcastic" />
                <Picker.Item label="Serious" value="serious" />
                <Picker.Item label="Sympathetic" value="sympathetic" />
                <Picker.Item label="Warm" value="warm" />
                <Picker.Item label="Empathetic" value="empathetic" />
                <Picker.Item label="Cynical" value="cynical" />
                <Picker.Item label="Witty" value="witty" />
                <Picker.Item label="Adventorous" value="adventorous" />
                <Picker.Item label="Bold" value="bold" />
                <Picker.Item label="Cold" value="cold" />
                <Picker.Item label="Relaxed" value="relaxed" />
                <Picker.Item label="Luxury" value="luxury" />
                <Picker.Item label="Clinical" value="clinical" />
              </Picker>
            </View>
          )}

          {showLanguage && (
            <View
              style={
                darkMode === false
                  ? CategoryFormStyle.moreSettingsOptions
                  : CategoryFormStyle.moreSettingsOptionsDark
              }>
              <Text
                style={
                  darkMode === false
                    ? CategoryFormStyle.settingsLabel
                    : CategoryFormStyle.labelDark
                }>
                Language
              </Text>
              <Picker
                // style={CategoryFormStyle.setting}
                selectedValue={formData.language || ''}
                onValueChange={itemLang =>
                  handleFieldChange('language', itemLang)
                }>
                <Picker.Item label="English" value="english" />
              </Picker>
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={CategoryFormStyle.formContainer}>
      <ScrollView>
        {/* -------------------------------------------------------------------------------------- */}
        {/* BLOG TOOLS*/}
        {/* -------------------------------------------------------------------------------------- */}

        {/* ---------- Blog Topic Ideas ---------- */}
        {category === 'Blog Topic Ideas' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is the focus or niche of your blog?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.niche_of_blog || ''}
              onChangeText={text => handleFieldChange('niche_of_blog', text)}
              placeholder="Please specify your blog’s niche eg. Health, Beauty, Travel.."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* ---------- Blog Outline ---------- */}
        {category === 'Blog Outlines' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your blog topic.
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.blog_title || ''}
              onChangeText={text => handleFieldChange('blog_title', text)}
              placeholder="Type here your blog topic e.g. Fitness, Finance, Fashion"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Blog Content ---------- */}
        {category === 'Blog Content' && (
          <ScrollView style={CategoryFormStyle.form}>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your blog topic.
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.blog_title || ''}
              onChangeText={text => handleFieldChange('blog_title', text)}
              placeholder="Input your blog topics such as Traveling, and Model"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your blog outline here.
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              value={formData.blog_outline || ''}
              onChangeText={text => handleFieldChange('blog_outline', text)}
              placeholder="Please specify your key sections such as points for the introduction, main body paragraphs, conclusions, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={true}
              showLanguage={true}
            />
          </ScrollView>
        )}

        {/* ---------- Image Brief for Blog ---------- */}
        {category === 'Image Brief for Blog' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your blog outline here.
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              value={formData.blog_outline || ''}
              onChangeText={text => handleFieldChange('blog_outline', text)}
              placeholder="Please summarize your blog topics such as titles, topics, and key points here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* ---------- Blog Title Generator ---------- */}
        {category === 'Blog Title Generator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your Focus Keyword
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              // multiline
              // numberOfLines={7}
              textAlignVertical="top"
              value={formData.keyword || ''}
              onChangeText={text => handleFieldChange('keyword', text)}
              placeholder="Enter your content keywords such as tourist places in Delhi, and favorite fast food of noida."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              No. of Blog Titles you need?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.number_of_title || ''}
              placeholder="eg, 1,3,5"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              onChangeText={text => handleFieldChange('number_of_title', text)}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Blog Content Calendar ---------- */}
        {category === 'Blog Content Calendar' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your target keyword
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.target_keyword || ''}
              onChangeText={text => handleFieldChange('target_keyword', text)}
              placeholder="Please specify your topics such as beauty salon, gym, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Quick 1-Click Blog post ---------- */}
        {category === 'Quick 1-Click Blog post' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your blog title?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.blog_title || ''}
              onChangeText={text => handleFieldChange('blog_title', text)}
              placeholder="Type here your blog title e.g. Common SEO Mistakes, Email Marketing Metrics, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Rewrite Article with Keywords ---------- */}
        {category === 'Rewrite Article with Keywords' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your Existing Article
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Paste your Content here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.existing_article || ''}
              onChangeText={text => handleFieldChange('existing_article', text)}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your Focus Keyword
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.focus_keyword || ''}
              onChangeText={text => handleFieldChange('focus_keyword', text)}
              placeholder="Please enter your Focus Keyword"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your second Focus Keyword
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.second_focus_keyword || ''}
              onChangeText={text =>
                handleFieldChange('second_focus_keyword', text)
              }
              placeholder="Please enter your other focus keyword."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Advanced Blog post ---------- */}
        {category === 'Advanced Blog post' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your blog title?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.blog_title || ''}
              onChangeText={text => handleFieldChange('blog_title', text)}
              placeholder="Enter your blog title here "
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Who is your target audience ?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.target_audience || ''}
              onChangeText={text => handleFieldChange('target_audience', text)}
              placeholder="Enter your target audience here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your Focus Keyword(s)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.focus_keyword || ''}
              onChangeText={text => handleFieldChange('focus_keyword', text)}
              placeholder="eg: Artificial Intelligence, Future"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Word Count
            </Text>
            <View style={darkMode == false ? CategoryFormStyle.setting : CategoryFormStyle.settingDark}>
              <Picker
                style={darkMode == false ? CategoryFormStyle.setting : CategoryFormStyle.settingDark}
                selectedValue={formData.word_count || ''}
                onValueChange={itemValue =>
                  handleFieldChange('word_count', itemValue)
                }>
                <Picker.Item label="Select" value="" />
                <Picker.Item label="0 to 500" value="0to100" />
                <Picker.Item label="500 to 1000" value="500to10000" />
                <Picker.Item label="1000 to 2000" value="1000to20000" />
                <Picker.Item label="other" value="other" />
              </Picker>
            </View>
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={true}
              showLanguage={false}
            />
          </>
        )}

        {/* ---------- SEO-Optimized Blog Post ---------- */}
        {category === 'SEO-Optimized Blog Post' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your Focus Keyword
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.focus_keyword || ''}
              onChangeText={text => handleFieldChange('focus_keyword', text)}
              placeholder="Please enter your Focus Keyword"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What are the keywords you want to incorporate into your blog post?
              (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="e.g., Vegan baking, vegan recipes, vegan desserts, baking substitutes"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.keyword || ''}
              onChangeText={text => handleFieldChange('keyword', text)}
            />
          </>
        )}

        {/* ---------- Human Written Blog Post ---------- */}
        {category === 'Human Written Blog Post' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your blog title?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.blog_title || ''}
              onChangeText={text => handleFieldChange('blog_title', text)}
              placeholder="Please specify your blog title e.g. Flavourful Feasts, Foodie Fair, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* -------------------------------------------------------------------------------------- */}
        {/* SOCIAL MEDIA TOOLS */}
        {/* -------------------------------------------------------------------------------------- */}

        {/* ---------- All in one Social Post ---------- */}
        {category === 'All in one Social Post' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your post about?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              value={formData.post_about || ''}
              onChangeText={text => handleFieldChange('post_about', text)}
              placeholder="Mention here the description for your post. E.g. Traveling to GOA."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Hidden Fact Finder ---------- */}
        {category === 'Hidden Fact Finder' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your keyword here to get a list of hidden facts.
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.fact_keyword || ''}
              onChangeText={text => handleFieldChange('fact_keyword', text)}
              placeholder="Specify your keyword here to unlock the hidden facts"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              How many Facts do you want?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.number_of_fact || ''}
              onChangeText={text => handleFieldChange('number_of_fact', text)}
              placeholder="E.g., 10"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Social Media Calendar ---------- */}
        {category === 'Social Media Calendar' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Product/Brand Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.brand_name || ''}
              onChangeText={text => handleFieldChange('brand_name', text)}
              placeholder="Type your Product/Brand name here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Describe your Product / Service
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="What are you promoting, who are you tartgeting, and what is the main benefit?"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.product_or_service || ''}
              onChangeText={text =>
                handleFieldChange('product_or_service', text)
              }
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What are the Social Medias ?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Enter the Social Medias that you use. Eg: Instagram, Twitter, LinkedIn...."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.social_media_platform || ''}
              onChangeText={text =>
                handleFieldChange('social_media_platform', text)
              }
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Facebook Post ---------- */}
        {category === 'Facebook Post' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your post about?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              value={formData.post_about || ''}
              onChangeText={text => handleFieldChange('post_about', text)}
              placeholder="Type your description about your post such as traveling to Goa."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Instagram Carousel ---------- */}
        {category === 'Instagram Carousel' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your post about?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              value={formData.about_post || ''}
              onChangeText={text => handleFieldChange('about_post', text)}
              placeholder="Enter the niche of your post."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              No. of slides required?
            </Text>
            <View style={CategoryFormStyle.setting}>
              <Picker
                style={CategoryFormStyle.setting}
                selectedValue={formData.slides || ''}
                onValueChange={itemValue =>
                  handleFieldChange('slides', itemValue)
                }>
                <Picker.Item label="Select" value="" />
                <Picker.Item label="2 - 3" value="2-3" />
                <Picker.Item label="3 - 5" value="3-5" />
                <Picker.Item label="More than 5" value="moreThan5" />
                <Picker.Item label="other" value="other" />
              </Picker>
            </View>
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Instagram Caption ---------- */}
        {category === 'Instagram Caption' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your post about?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              value={formData.about_post || ''}
              onChangeText={text => handleFieldChange('about_post', text)}
              placeholder="Please specify what is your picture related to e.g. enjoying snowfall, I Love my bike, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- LinkedIn Post ---------- */}
        {category === 'LinkedIn Post' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your post about?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              value={formData.about_post || ''}
              onChangeText={text => handleFieldChange('about_post', text)}
              placeholder="Enter the description for your post such as XYZ company is hiring, open to work, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Pinterest Pin ---------- */}
        {category === 'Pinterest Pin' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your post about?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              value={formData.about_post || ''}
              onChangeText={text => handleFieldChange('about_post', text)}
              placeholder="Enter the description of your post."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Instagram Hashtag Generator ---------- */}
        {category === 'Instagram Hashtag Generator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your Profile About?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.about_profile || ''}
              onChangeText={text => handleFieldChange('about_profile', text)}
              placeholder="Eg: E-Learning, Cooking"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              {' '}
              Title of the Post
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.post_title || ''}
              onChangeText={text => handleFieldChange('post_title', text)}
              placeholder="Eg: Independence Day 29% Offer"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your post about?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              value={formData.about_post || ''}
              onChangeText={text => handleFieldChange('about_post', text)}
              placeholder="Enter a description of your post such as Groom makeup, skincare, motivational, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Script for YouTube Video ---------- */}
        {category === 'Script for YouTube Video' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your YouTube Video title?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.yt_video_title || ''}
              onChangeText={text => handleFieldChange('yt_video_title', text)}
              placeholder="eg., 10 Ways to improve Your Mental Health"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What are the key talking points or topics that need to be included
              in your video? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Please list the main topics for your video. e.g, Introduction, Product Features etc.."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.key_points || ''}
              onChangeText={text => handleFieldChange('key_points', text)}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Who is your target audience for your video? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.target_audience || ''}
              onChangeText={text => handleFieldChange('target_audience', text)}
              placeholder="Please specify your intended viewer group. eg., Your adults, Working professional, Students etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={true}
              showLanguage={false}
            />
          </>
        )}

        {/* ---------- Script for TikTok Video ---------- */}
        {category === 'Script for TikTok Video' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is the main theme or topic of your TikTok video?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.topic_of_tiktok || ''}
              onChangeText={text => handleFieldChange('topic_of_tiktok', text)}
              placeholder="e.g., My Daily Skincare Routine&quot, Easy Cooking Hacks etc.."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What are the key talking points or topics that need to be included
              in your video? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Please list the main topics for your video. e.g., Introduction, Product Features etc.."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.key_points || ''}
              onChangeText={text => handleFieldChange('key_points', text)}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Who is your target audience for your video? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.target_audience || ''}
              onChangeText={text => handleFieldChange('target_audience', text)}
              placeholder="Please specify your intended viewer group.  e.g., Young adults, Working professionals, Students etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* ---------- Script for Instagram Reel ---------- */}
        {category === 'Script for Instagram Reel' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is the topic or title of your Instagram Reel?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.topic || ''}
              onChangeText={text => handleFieldChange('topic', text)}
              placeholder="e.g., Summer Travel Vlog, Healthy Smoothie Recipe, Fashion Haul etc.."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What are the key talking points or topics that need to be included
              in your video? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Please list the main topics for your video. e.g., Introduction, Product Features etc.."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.key_points || ''}
              onChangeText={text => handleFieldChange('key_points', text)}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Who is your target audience for your video? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.target_audience || ''}
              onChangeText={text => handleFieldChange('target_audience', text)}
              placeholder="Please specify your intended viewer group.  e.g., Young adults, Working professionals, Students etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* ---------- Twitter Post ---------- */}
        {category === 'Twitter Post' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is the topic you wish the tweet to be about?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.topic || ''}
              onChangeText={text => handleFieldChange('topic', text)}
              placeholder="e.g., Mental Health Awareness, Climate Change, Latest Technology Trends etc.."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What mood do you want to convey in the tweet?
            </Text>
            <View style={CategoryFormStyle.setting}>
              <Picker
                style={CategoryFormStyle.setting}
                selectedValue={formData.mood || ''}
                onValueChange={itemValue =>
                  handleFieldChange('mood', itemValue)
                }>
                <Picker.Item label="Select" value="" />
                <Picker.Item label="Humorous" value="humorous" />
                <Picker.Item label="Informative" value="informative" />
                <Picker.Item label="Inspirational" value="inspirational" />
                <Picker.Item
                  label="Thought-Provoking"
                  value="thoughtProvoking"
                />
                <Picker.Item label="Conversational" value="conversational" />
                <Picker.Item label="Formal" value="formal" />
                <Picker.Item label="Casual" value="casual" />
                <Picker.Item label="Motivational" value="motivational" />
                <Picker.Item label="Sarcastic" value="sarcastic" />
                <Picker.Item label="Nostalgic" value="nostalgic" />
                <Picker.Item label="Playful" value="playful" />
                <Picker.Item label="Poetic" value="poetic" />
                <Picker.Item label="Satirical" value="satirical" />
                <Picker.Item label="Passionate" value="passionate" />
                <Picker.Item label="Uplifting" value="uplifting" />
                <Picker.Item label="Empowering" value="empowering" />
                <Picker.Item label="Supportive" value="supportive" />
                <Picker.Item label="Mysterious" value="mysterious" />
                <Picker.Item label="Celebratory" value="celebratory" />
                <Picker.Item label="Romantic" value="romantic" />
                <Picker.Item label="Heartfelt" value="heartfelt" />
                <Picker.Item label="Curious" value="curious" />
                <Picker.Item label="Bold" value="bold" />
                <Picker.Item label="Adventurous" value="adventurous" />
                <Picker.Item label="Other" value="other" />
              </Picker>
            </View>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Who is your Target Audience? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.target_audience || ''}
              onChangeText={text => handleFieldChange('target_audience', text)}
              placeholder="Please specify your intended viewer group.  e.g., Young adults, Working professionals, Students etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* ---------- Hook Generator ---------- */}
        {category === 'Hook Generator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is the Main Topic or Theme of your content?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.topic_or_theme || ''}
              onChangeText={text => handleFieldChange('topic_or_theme', text)}
              placeholder="e.g., sustainable fashion, graphic design trends in 2023, Travel Vlog etc..."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What type of content are you creating a hook for?
            </Text>
            <View style={CategoryFormStyle.setting}>
              <Picker
                style={CategoryFormStyle.setting}
                selectedValue={formData.hook || ''}
                onValueChange={itemValue =>
                  handleFieldChange('hook', itemValue)
                }>
                <Picker.Item label="Select" value="" />
                <Picker.Item label="Advertisement" value="advertisement" />
                <Picker.Item label="Article" value=" article" />
                <Picker.Item label="Blog Post" value=" blogPost" />
                <Picker.Item
                  label="Book Introduction"
                  value="bookIntroduction"
                />
                <Picker.Item label="Brand Story" value="brandStory" />
                <Picker.Item label="Brochure" value="brochure" />
                <Picker.Item label="E-book" value="eBook" />
                <Picker.Item label="Email" value="email" />
                <Picker.Item label="Landing Page" value="landingPage" />
                <Picker.Item
                  label="Marketing Collateral"
                  value="marketingCollateral"
                />
                <Picker.Item label="Newsletter" value="newsletter" />
                <Picker.Item label="Press Release" value="pressRelease" />
                <Picker.Item
                  label="Product Description"
                  value="productDescription"
                />
                <Picker.Item
                  label="Social Media Posts"
                  value="socialMediaPosts"
                />
                <Picker.Item
                  label="Shorts/Reels Script"
                  value="shorts/ReelsScript"
                />
                <Picker.Item label="Website Content" value="websiteContent" />
                <Picker.Item label="YouTube Script" value="youTubeScript" />
                <Picker.Item label="Other" value="other" />
              </Picker>
            </View>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Who is your Target Audience? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.target_audience || ''}
              onChangeText={text => handleFieldChange('target_audience', text)}
              placeholder="Please specify your intended viewer group.  e.g., Young adults, Working professionals, Students etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* ---------- Motivational Posts ---------- */}
        {category === 'Motivational Posts' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is the Main Topic or Theme for this motivational post?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.topic_theme || ''}
              onChangeText={text => handleFieldChange('topic_theme', text)}
              placeholder="e.g., Struggling to find time, Fear of launching something etc..."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Who is your Target Audience? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.target_audience || ''}
              onChangeText={text => handleFieldChange('target_audience', text)}
              placeholder="Please specify your intended viewer group.  e.g., Young adults, Working professionals, Students etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* ---------- TikTok Caption ---------- */}
        {category === 'TikTok Caption' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is the main theme or topic of your TikTok video?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.topic || ''}
              onChangeText={text => handleFieldChange('topic', text)}
              placeholder="e.g., My Daily Skincare Routine, Easy Cooking Hacks etc.."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* ---------- Instagram Threads Generator ---------- */}
        {category === 'Instagram Threads Generator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Can you share what the Instagram Thread is about?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.instagram_thread || ''}
              onChangeText={text => handleFieldChange('instagram_thread', text)}
              placeholder="Please describe the topic of your Instagram Thread. e.g., Fashion tips, Food recipes, Daily fitness routine."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Who is your Target Audience? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.target_audience || ''}
              onChangeText={text => handleFieldChange('target_audience', text)}
              placeholder="Please specify your intended viewer group.  e.g., Young adults, Working professionals, Students etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Replies for Instagram ---------- */}
        {category === 'Replies for Instagram' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Please share the message or comment you received?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="e.g., Great job on the project!"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.comment || ''}
              onChangeText={text => handleFieldChange('comment', text)}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Context of the conversation (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Please specify the context of the conversation, e.g., Discussing business strategies etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.conversation || ''}
              onChangeText={text => handleFieldChange('conversation', text)}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={true}
              showLanguage={false}
            />
          </>
        )}

        {/* ---------- Replies for LinkedIn ---------- */}
        {category === 'Replies for LinkedIn' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Please share the message or comment you received?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="e.g., Great job on the project!"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.comment || ''}
              onChangeText={text => handleFieldChange('comment', text)}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Context of the conversation (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Please specify the context of the conversation, e.g., Discussing business strategies etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.conversation || ''}
              onChangeText={text => handleFieldChange('conversation', text)}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={true}
              showLanguage={false}
            />
          </>
        )}

        {/* ---------- Replies for Twitter ---------- */}
        {category === 'Replies for Twitter' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Please share the message or comment you received?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="e.g., Great job on the project!"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.comment || ''}
              onChangeText={text => handleFieldChange('comment', text)}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Context of the conversation (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Please specify the context of the conversation, e.g., Discussing business strategies etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.conversation || ''}
              onChangeText={text => handleFieldChange('conversation', text)}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={true}
              showLanguage={false}
            />
          </>
        )}

        {/* ---------- Replies for Facebook ---------- */}
        {category === 'Replies for Facebook' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Please share the message or comment you received?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="e.g., Great job on the project!"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.comment || ''}
              onChangeText={text => handleFieldChange('comment', text)}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Context of the conversation (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Please specify the context of the conversation, e.g., Discussing business strategies etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.conversation || ''}
              onChangeText={text => handleFieldChange('conversation', text)}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={true}
              showLanguage={false}
            />
          </>
        )}

        {/* -------------------------------------------------------------------------------------- */}
        {/* YOUTUBE TOOLS */}
        {/* -------------------------------------------------------------------------------------- */}

        {/* ---------- YT Idea & Content Planner ---------- */}
        {category === 'YT Idea & Content Planner' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is the specific niche you want to create YouTube videos for?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.niche || ''}
              onChangeText={text => handleFieldChange('niche', text)}
              placeholder="e.g., Cooking, Travel, Fitness, Photography etc.."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* ---------- Title & Thumbnail Ideas ---------- */}
        {category === 'Title & Thumbnail Ideas' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your keyword(s)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              value={formData.keyword || ''}
              onChangeText={text => handleFieldChange('keyword', text)}
              placeholder="Paste the message here."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- YT Script Creator ---------- */}
        {category === 'YT Script Creator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your video title & the points you want to cover?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Video title, what your audience is looking for, points you want to cover."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.video_title_points || ''}
              onChangeText={text =>
                handleFieldChange('video_title_points', text)
              }
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Description & Tags ---------- */}
        {category === 'Description & Tags' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your video script.
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Paste here the title and content of your script."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.video_title || ''}
              onChangeText={text => handleFieldChange('video_title', text)}
            />
          </>
        )}

        {/* ---------- Timestamps ---------- */}
        {category === 'Timestamps' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your video script with timestamps.
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              value={formData.video_script || ''}
              onChangeText={text => handleFieldChange('video_script', text)}
              placeholder="Paste here your video content with timestamps."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* ---------- Shorts & Reels Creator ---------- */}
        {category === 'Shorts & Reels Creator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your title or points you want to cover in your video
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="I want to talk about idea1, idea 2..."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.title || ''}
              onChangeText={text => handleFieldChange('title', text)}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Explainer Video Script ---------- */}
        {category === 'Explainer Video Script' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Describe your Product / Service
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="What are you promoting, who are you targeting, and what is the main benefit?"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.service || ''}
              onChangeText={text => handleFieldChange('service', text)}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter Minimum words
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.minimum_word || ''}
              onChangeText={text => handleFieldChange('minimum_word', text)}
              placeholder="Enter Minimum words"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter Maximum words
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.maximum_word || ''}
              onChangeText={text => handleFieldChange('maximum_word', text)}
              placeholder="Enter Maximum words"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Youtube Tag Generator ---------- */}
        {category === 'Youtube Tag Generator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your video script.
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              value={formData.video_script || ''}
              onChangeText={text => handleFieldChange('video_script', text)}
              placeholder="Mention here your video content. e.g. Explore breathtaking landscapes in this 15-second journey through natures wonders, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* -------------------------------------------------------------------------------------- */}
        {/* SEO TOOLS */}
        {/* -------------------------------------------------------------------------------------- */}

        {/* ---------- Meta Title and Description ---------- */}
        {category === 'Meta Title and Description' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              {' '}
              Enter your target keyword
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.target_keyword || ''}
              onChangeText={text => handleFieldChange('target_keyword', text)}
              placeholder="Enter Minimum words"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Create Topical Map ---------- */}
        {category === 'Create Topical Map' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your target keyword
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.target_keyword || ''}
              onChangeText={text => handleFieldChange('target_keyword', text)}
              placeholder="Type here your target keyword e.g. weather in Delhi,  best product"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Number of Titles you need?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.number_of_title || ''}
              onChangeText={text => handleFieldChange('number_of_title', text)}
              placeholder="Example: 10"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Clickbait Title Generator ---------- */}
        {category === 'Clickbait Title Generator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your keyword(s)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              value={formData.target_keyword || ''}
              onChangeText={text => handleFieldChange('target_keyword', text)}
              placeholder="Mention your keyword here."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Number of Titles you need?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.number_of_title || ''}
              onChangeText={text => handleFieldChange('number_of_title', text)}
              placeholder="Example: 10"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Quora Answer ---------- */}
        {category === 'Quora Answer' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Product/Brand Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.brand_name || ''}
              onChangeText={text => handleFieldChange('brand_name', text)}
              placeholder="Type your Product/Brand name here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Describe Niche
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Describe your Niche"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.niche || ''}
              onChangeText={text => handleFieldChange('niche', text)}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your Quora Question ?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Enter the Quora question you need the answer for"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.quora_question || ''}
              onChangeText={text => handleFieldChange('quora_question', text)}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Long-tail Keyword Generator ---------- */}
        {category === 'Long-tail Keyword Generator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your target keyword
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.target_keyword || ''}
              onChangeText={text => handleFieldChange('target_keyword', text)}
              placeholder="Please specify your target keyword here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Related Keyword & On Page SEO Guide ---------- */}
        {category === 'Related Keyword & On Page SEO Guide' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What's Your Business About?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Example: A landscaping company in Tempe Arizona"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.describe_your_business || ''}
              onChangeText={text =>
                handleFieldChange('describe_your_business', text)
              }
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* -------------------------------------------------------------------------------------- */}
        {/* ADVERTISING TOOLS */}
        {/* -------------------------------------------------------------------------------------- */}

        {/* ---------- Ad Copy ---------- */}
        {category === 'Ad Copy' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Product Name?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.product_name || ''}
              onChangeText={text => handleFieldChange('product_name', text)}
              placeholder="e.g., iPhone 12, Samsung Galaxy Note 20, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your product description
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Product Description"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.product_description || ''}
              onChangeText={text =>
                handleFieldChange('product_description', text)
              }
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Google Ad Copy ---------- */}
        {category === 'Google Ad Copy' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your Focus Keyword
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.focus_keyword || ''}
              onChangeText={text => handleFieldChange('focus_keyword', text)}
              placeholder="Please enter your focus keyword"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Who is the target audience for the ad? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.target_audience || ''}
              onChangeText={text => handleFieldChange('target_audience', text)}
              placeholder="e.g., young professionals interested in tech products."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is the advertising goal of the ad? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.ads_goal || ''}
              onChangeText={text => handleFieldChange('ads_goal', text)}
              placeholder="e.g., drive traffic, increase sales, increase website visits, drive app downloads, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Ad Hook Creator---------- */}
        {category === 'Ad Hook Creator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Describe your Product / Service
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="What are you promoting, who are you targeting, and what is the main benefit?"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.product_description || ''}
              onChangeText={text =>
                handleFieldChange('product_description', text)
              }
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Facebook Ad Copy---------- */}
        {category === 'Facebook Ad Copy' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Describe your Product / Service
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="What are you promoting, who are you targeting, and what is the main benefit?"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.product_description || ''}
              onChangeText={text =>
                handleFieldChange('product_description', text)
              }
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              No. of Ad Copies you need?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.no_of_ads || ''}
              onChangeText={text => handleFieldChange('no_of_ads', text)}
              placeholder="Enter the number e.g., 1, 3, 5 ..."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Ad Targeting Helper---------- */}
        {category === 'Ad Targeting Helper' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Describe your Product / Service
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="What are you promoting, who are you targeting, and what is the main benefit?"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.product_description || ''}
              onChangeText={text =>
                handleFieldChange('product_description', text)
              }
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Your Target Location (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.target_location || ''}
              onChangeText={text => handleFieldChange('target_location', text)}
              placeholder="United States, France, Canada, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Find User Pain Point---------- */}
        {category === 'Find User Pain Point' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What's Your Business About?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Example: A landscaping company in Tempe Arizona"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.business_description || ''}
              onChangeText={text =>
                handleFieldChange('business_description', text)
              }
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Your Target Location (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.target_location || ''}
              onChangeText={text => handleFieldChange('target_location', text)}
              placeholder="United States, France, Canada, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What are you selling or promoting? (Include key features of your
              product or service)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Example: We offer freshly baked cakes made with high-quality, locally-sourced ingredients. / We offer an intensive 3-month personalised fitness program designed specifically for your body type and fitness goals."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.selling_promoting || ''}
              onChangeText={text =>
                handleFieldChange('selling_promoting', text)
              }
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- LinkedIn Ad---------- */}
        {category === 'LinkedIn Ad' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Product/Brand Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.brand_name || ''}
              onChangeText={text => handleFieldChange('brand_name', text)}
              placeholder="Type your Product/Brand name here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Describe your Product / Service
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="What are you promoting, who are you targeting, and what is the main benefit?"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.product_description || ''}
              onChangeText={text =>
                handleFieldChange('product_description', text)
              }
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Who is your target audience ?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.target_audience || ''}
              onChangeText={text => handleFieldChange('target_audience', text)}
              placeholder="Enter your target audience here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* ---------- ---------- */}
        {category === 'TikTok Ads' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What's the focus of your TikTok ad?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.ad_purpose || ''}
              onChangeText={text => handleFieldChange('ad_purpose', text)}
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              placeholder="Describe your ad purpose, e.g., Promoting a new product for XYZ, Increasing app downloads for ABC"
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Who is your Target Audience? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.target_audience || ''}
              onChangeText={text => handleFieldChange('target_audience', text)}
              placeholder="Please specify your intended viewer group.  e.g., Young adults, Working professionals, Students etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* -------------------------------------------------------------------------------------- */}
        {/* WRITING ASSISTANT */}
        {/* -------------------------------------------------------------------------------------- */}

        {/* ---------- Add Emojis to Text ---------- */}
        {category === 'Add Emojis to Text' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your text to add emojis.
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              value={formData.text_to_emojis || ''}
              onChangeText={text => handleFieldChange('text_to_emojis', text)}
              placeholder="Paste here the text you want the emoji for. e.g.  I am sad, I am happy."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* ---------- Text Improver ---------- */}
        {category === 'Text Improver' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter the text that you want to re-write or improve.
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              value={formData.text || ''}
              onChangeText={text => handleFieldChange('text', text)}
              placeholder="Paste the text here to improve your existing content."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={true}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Summarize Pro ---------- */}
        {category === 'Summarize Pro' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter the Text you want to summarize
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Paste the text here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.paragraph || ''}
              onChangeText={text => handleFieldChange('paragraph', text)}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Rewrite Article (Plagiarism Free & AI Detector Bypass) ---------- */}
        {category ===
          'Rewrite Article (Plagiarism Free & AI Detector Bypass)' && (
            <>
              <Text
                style={
                  darkMode === false
                    ? CategoryFormStyle.label
                    : CategoryFormStyle.labelDark
                }>
                Provide your Article/Blogpost or any other content to rewrite.
              </Text>
              <TextInput
                style={
                  darkMode === false
                    ? CategoryFormStyle.textAreaInput
                    : CategoryFormStyle.textAreaInputDark
                }
                multiline
                numberOfLines={7}
                textAlignVertical="top"
                placeholder="Please paste the AI-produced content that you'd like to be revised to sound more human."
                placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
                value={formData.article || ''}
                onChangeText={text => handleFieldChange('article', text)}
              />
              <MoreSettings
                formData={formData}
                handleFieldChange={handleFieldChange}
                showTone={false}
                showLanguage={true}
              />
            </>
          )}

        {/* ---------- Rewrite Article (Extreme AI Bypass) ---------- */}
        {category === 'Rewrite Article (Extreme AI Bypass)' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Provide your Article/Blogpost or any other content to rewrite.
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Please paste the AI-produced content that you'd like to be revised to sound more human."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.article || ''}
              onChangeText={text => handleFieldChange('article', text)}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* -------------------------------------------------------------------------------------- */}
        {/* WEBSITE CONTENT */}
        {/* -------------------------------------------------------------------------------------- */}

        {/* ---------- Domain Name Ideas ---------- */}
        {category === 'Domain Name Ideas' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Describe what your Website or App is about?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              value={formData.about_website || ''}
              onChangeText={text => handleFieldChange('about_website', text)}
              placeholder="Type here a description of your website e.g. My website is an e-commerce Platform."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter the TLD or extention you want (like .com, in. .ai, .org)
              (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.tld || ''}
              onChangeText={text => handleFieldChange('tld', text)}
              placeholder="Please specify what extension you want for your website e.g. .com, .in , .org, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* ---------- Creative Home Page ---------- */}
        {category === 'Creative Home Page' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Product/Brand Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.brand_name || ''}
              onChangeText={text => handleFieldChange('brand_name', text)}
              placeholder="Type your Product/Brand name here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What are you selling or promoting? (Include key features of your
              product or service)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Example: We offer freshly baked cakes made with high-quality, locally-sourced ingredients. / We offer an intensive 3-month personalised fitness program designed specifically for your body type and fitness goals."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.selling_or_promoting || ''}
              onChangeText={text =>
                handleFieldChange('selling_or_promoting', text)
              }
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Who is your Ideal Customer? (describe their interests)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Example: A local business owner who is in need of professional, creative, and effective website design to improve their online presence."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.ideal_customer || ''}
              onChangeText={text => handleFieldChange('ideal_customer', text)}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Service Page Content ---------- */}
        {category === 'Service Page Content' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Product/Brand Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.brand_name || ''}
              onChangeText={text => handleFieldChange('brand_name', text)}
              placeholder="Type your Product/Brand name here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What are you selling or promoting? (Include key features of your
              product or service)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Example: We offer freshly baked cakes made with high-quality, locally-sourced ingredients. / We offer an intensive 3-month personalised fitness program designed specifically for your body type and fitness goals."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.selling_or_promoting || ''}
              onChangeText={text =>
                handleFieldChange('selling_or_promoting', text)
              }
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What Results or Benefits can customers expect from using your
              product or service?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Example: Implementing GravityWrite's generated copy can result in a 200% to 300% increase in your conversion rate."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.benefits || ''}
              onChangeText={text => handleFieldChange('benefits', text)}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- About Us Page ---------- */}
        {category === 'About Us Page' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Product/Brand Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.brand_name || ''}
              onChangeText={text => handleFieldChange('brand_name', text)}
              placeholder="Type your Product/Brand name here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What's Your Business About?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Example: A landscaping company in Tempe Arizona"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.selling_or_promoting || ''}
              onChangeText={text =>
                handleFieldChange('selling_or_promoting', text)
              }
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What are you selling or promoting? (Include key features of your
              product or service)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Example: We offer freshly baked cakes made with high-quality, locally-sourced ingredients. / We offer an intensive 3-month personalised fitness program designed specifically for your body type and fitness goals."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.describe_your_business || ''}
              onChangeText={text =>
                handleFieldChange('describe_your_business', text)
              }
            />
          </>
        )}

        {/* ---------- Get Service Descriptions ---------- */}
        {category === 'Get Service Descriptions' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Product/Brand Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.brand_name || ''}
              onChangeText={text => handleFieldChange('brand_name', text)}
              placeholder="Type your Product/Brand name here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What Service(s) do you Provide?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.service || ''}
              onChangeText={text => handleFieldChange('service', text)}
              placeholder="Consulting, Marketing, Design"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              No. of Words for Each Service (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.no_of_word || ''}
              onChangeText={text => handleFieldChange('no_of_word', text)}
              placeholder="20"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Individual Service - Full Page ---------- */}
        {category === 'Individual Service - Full Page' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Describe your Product / Service
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="What are you promoting, who are you targeting, and what is the main benefit?"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.product_services || ''}
              onChangeText={text => handleFieldChange('product_services', text)}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter Maximum words
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.max_word || ''}
              onChangeText={text => handleFieldChange('max_word', text)}
              placeholder="Enter Maximum words"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={true}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Image Content of the Landing Page ---------- */}
        {category === 'Image Content of the Landing Page' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter the content of your Website
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Paste your content here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.content_of_website || ''}
              onChangeText={text =>
                handleFieldChange('content_of_website', text)
              }
            />

            <ArtWork />
          </>
        )}

        {/* -------------------------------------------------------------------------------------- */}
        {/* EMAIL TOOLS */}
        {/* -------------------------------------------------------------------------------------- */}

        {/* ---------- Generate Email ---------- */}
        {category === 'Generate Email' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Sender's name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.sender_name || ''}
              onChangeText={text => handleFieldChange('sender_name', text)}
              placeholder="eg: Sourav Kumar"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Receiver's Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.receiver_name || ''}
              onChangeText={text => handleFieldChange('receiver_name', text)}
              placeholder="eg: Rabinarayan"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Email Subject
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.subject || ''}
              onChangeText={text => handleFieldChange('subject', text)}
              placeholder="Regrettably absent today due to sickness"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Email Outline
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Email outline here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.reason || ''}
              onChangeText={text => handleFieldChange('reason', text)}
            />
          </>
        )}

        {/* ---------- Rewrite Email ---------- */}
        {category === 'Rewrite Email' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Paste your previous email
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Paste your previous email here to make it properly arranged with concise & clear points."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.previous_email || ''}
              onChangeText={text => handleFieldChange('previous_email', text)}
            />
          </>
        )}

        {/* ---------- Reply to Email ---------- */}
        {category === 'Reply to Email' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Paste you received email
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Paste your previous email here to make it properly arranged with concise & clear points."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.previous_email || ''}
              onChangeText={text => handleFieldChange('previous_email', text)}
            />
          </>
        )}

        {/* ---------- Sales Email v1 ---------- */}
        {category === 'Sales Email v1' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What are you selling or promoting? (Include key features of your
              product or service)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Example: We offer freshly baked cakes made with high-quality, locally-sourced ingredients. / We offer an intensive 3-month personalised fitness program designed specifically for your body type and fitness goals."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.selling_promoting_product || ''}
              onChangeText={text =>
                handleFieldChange('selling_promoting_product', text)
              }
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Who is your Ideal Customer? (describe their interests)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Example: A local business owner who is in need of professional, creative, and effective website design to improve their online presence."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.ideal_customer || ''}
              onChangeText={text => handleFieldChange('ideal_customer', text)}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter Minimum words
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.min_word || ''}
              onChangeText={text => handleFieldChange('min_word', text)}
              placeholder="Enter Minimum Words"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter Maximum words
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.max_word || ''}
              onChangeText={text => handleFieldChange('max_word', text)}
              placeholder="Enter Maximum Words"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Product/Brand Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.brand_name || ''}
              onChangeText={text => handleFieldChange('brand_name', text)}
              placeholder="Type your Product/Brand name here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={true}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Sales Email v2 ---------- */}
        {category === 'Sales Email v2' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What are you selling or promoting? (Include key features of your
              product or service)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Example: We offer freshly baked cakes made with high-quality, locally-sourced ingredients. / We offer an intensive 3-month personalised fitness program designed specifically for your body type and fitness goals."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.selling_promoting_product || ''}
              onChangeText={text =>
                handleFieldChange('selling_promoting_product', text)
              }
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Product/Brand Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.ideal_customer || ''}
              onChangeText={text => handleFieldChange('ideal_customer', text)}
              placeholder="Type your Product/Brand name here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Who is your Ideal Customer? (describe their interests)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Example: A local business owner who is in need of professional, creative, and effective website design to improve their online presence."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.brand_name || ''}
              onChangeText={text => handleFieldChange('brand_name', text)}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Promotion E-Mail ---------- */}
        {category === 'Promotion E-Mail' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Describe your Product / Service
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="What are you promoting, who are you targeting, and what is the main benefit?"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.product_or_service || ''}
              onChangeText={text =>
                handleFieldChange('product_or_service', text)
              }
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Email Subject Lines ---------- */}
        {category === 'Email Subject Lines' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What's the primary goal or reason you're reaching out to the
              recipient?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.primary_goal || ''}
              onChangeText={text => handleFieldChange('primary_goal', text)}
              placeholder="e.g., collaboration, job offer, product introduction, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What type of email are you planning to send?
            </Text>
            <View style={CategoryFormStyle.setting}>
              <Picker
                style={CategoryFormStyle.setting}
                selectedValue={formData.email_type || ''}
                onValueChange={itemValue =>
                  handleFieldChange('email_type', itemValue)
                }>
                <Picker.Item label="Select" value="" />
                <Picker.Item
                  label="Cold Outreach Emails"
                  value="coldOutreachEmails"
                />
                <Picker.Item
                  label="Job Application Emails"
                  value="jobApplicationEmails"
                />
                <Picker.Item
                  label="Networking Follow-up Emails"
                  value="networkingFollow-upEmails"
                />
                <Picker.Item
                  label="Promotional Emails"
                  value="promotionalEmails"
                />
                <Picker.Item
                  label="Newsletter Emails"
                  value="newsletterEmails"
                />
                <Picker.Item
                  label="Transactional Emails (Order Confirmations; Receipts; Password Resets)"
                  value="transactionalEmails"
                />
                <Picker.Item
                  label="Welcome Emails (for new subscribers or customers)"
                  value="welcomeEmails"
                />
                <Picker.Item
                  label="Feedback and Survey Emails"
                  value="feedbackAndSurveyEmails"
                />
                <Picker.Item
                  label="Event Invitation Emails"
                  value="eventInvitationEmails"
                />
                <Picker.Item
                  label="Event Invitation Emails"
                  value="eventInvitationEmails"
                />
                <Picker.Item
                  label="Re-engagement or Win-back Emails"
                  value="re-engagementOrWin-backEmails"
                />
                <Picker.Item label="Other" value="other" />
              </Picker>
            </View>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Please provide the draft of the email you're sending. (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Please paste the entire email if you've drafted."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.email_draft || ''}
              onChangeText={text => handleFieldChange('email_draft', text)}
            />
          </>
        )}

        {/* ---------- Abandoned Cart E-Mails ---------- */}
        {category === 'Abandoned Cart E-Mails' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Product/Brand Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.brand_name || ''}
              onChangeText={text => handleFieldChange('brand_name', text)}
              placeholder="Type your Product/Brand name here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What are you selling or promoting? (Include key features of your
              product or service)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Example: We offer freshly baked cakes made with high-quality, locally-sourced ingredients. / We offer an intensive 3-month personalised fitness program designed specifically for your body type and fitness goals."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.selling_promoting_product || ''}
              onChangeText={text =>
                handleFieldChange('selling_promoting_product', text)
              }
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Lead Magnet Ideas ---------- */}
        {category === 'Lead Magnet Ideas' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What's Your Business About?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.business_descriptions || ''}
              onChangeText={text =>
                handleFieldChange('business_descriptions', text)
              }
              placeholder="Example: A landscaping company in Tempe Arizona"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Who is your Ideal Customer? (describe their interests)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Example: A local business owner who is in need of professional, creative, and effective website design to improve their online presence."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.ideal_customer || ''}
              onChangeText={text => handleFieldChange('ideal_customer', text)}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Newsletter E-Mail ---------- */}
        {category === 'Newsletter E-Mail' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              {' '}
              Product/Brand Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.business_descriptions || ''}
              onChangeText={text =>
                handleFieldChange('business_descriptions', text)
              }
              placeholder="Type your Product/Brand name here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What's Your Business About?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Example: A landscaping company in Tempe Arizona"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.ideal_customer || ''}
              onChangeText={text => handleFieldChange('ideal_customer', text)}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Specify the theme (or the main topic )for this newsletter.
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Eg: Summer Specials at our Coffee Shop"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.Themes || ''}
              onChangeText={text => handleFieldChange('Themes', text)}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What’s the 1st update or topic you want to cover in the
              newsletter?
            </Text>

            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Introduction of our new summer drink menu, featuring refreshing iced coffees."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.first_topic || ''}
              onChangeText={text => handleFieldChange('first_topic', text)}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What’s the 2nd update or topic you want to feature in the
              newsletter?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Buy One, Get One Free on all our pastries every Friday"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.second_topic || ''}
              onChangeText={text => handleFieldChange('second_topic', text)}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What’s the 3rd update or topic you want to feature in the
              newsletter?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="An invitation to our ‘Coffee Tasting Event’ where customers can sample different coffee beans sourced from local farms"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.third_topic || ''}
              onChangeText={text => handleFieldChange('third_topic', text)}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={true}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Cold Email ---------- */}
        {category === 'Cold Email' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              {' '}
              What's the primary goal or reason you're reaching out to the
              recipient?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.primary_goal || ''}
              onChangeText={text => handleFieldChange('primary_goal', text)}
              placeholder="e.g., collaboration, job offer, product introduction, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Provide the full details and highlights of the person you're
              reaching out to?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Please enter person's profile details."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.ideal_customer || ''}
              onChangeText={text => handleFieldChange('ideal_customer', text)}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Describe yourself? (Include Name, Company or Organization, role,
              etc...)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Please, briefly describe who you are."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.describe_your_self || ''}
              onChangeText={text =>
                handleFieldChange('describe_your_self', text)
              }
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What unique opportunity, benefit, or solution are you offering to
              the recipient?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.unique_opportunity || ''}
              onChangeText={text =>
                handleFieldChange('unique_opportunity', text)
              }
              placeholder="Please specify the solution you provide or what you want to pitch"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              After reading your email, what specific action would you like the
              recipient to take?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.specific_action || ''}
              onChangeText={text => handleFieldChange('specific_action', text)}
              placeholder="e.g., schedule a call, reply to the email, check out a link, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={true}
              showLanguage={false}
            />
          </>
        )}

        {/* ---------- Follow-up Cold Email ---------- */}
        {category === 'Follow-up Cold Email' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Please share the original cold email you sent.
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Please paste the email content you sent"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.original_cold_email || ''}
              onChangeText={text =>
                handleFieldChange('original_cold_email', text)
              }
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Did the recipient reply? If yes, please share their response.
              (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Please write down the recipient's response"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.recipient_reply || ''}
              onChangeText={text => handleFieldChange('recipient_reply', text)}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Any new updates or offers for the follow-up? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Please enter any new details or updates."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.new_update || ''}
              onChangeText={text => handleFieldChange('new_update', text)}
            />
          </>
        )}

        {/* -------------------------------------------------------------------------------------- */}
        {/* EMAIL TOOLS */}
        {/* -------------------------------------------------------------------------------------- */}

        {/* ---------- Application Writing ---------- */}
        {category === 'Application Writing' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Sender's name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.sender_name || ''}
              onChangeText={text => handleFieldChange('sender_name', text)}
              placeholder="Enter Minimum Words"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Receiver's Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.receiver_name || ''}
              onChangeText={text => handleFieldChange('receiver_name', text)}
              placeholder="Enter Minimum Words"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Application Subject
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.subject || ''}
              onChangeText={text => handleFieldChange('subject', text)}
              placeholder="Enter Minimum Words"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Application Outline
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Application Outline here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.reason || ''}
              onChangeText={text => handleFieldChange('reason', text)}
            />
          </>
        )}

        {/* -------------------------------------------------------------------------------------- */}
        {/* ECOMMERCE TOOLS */}
        {/* -------------------------------------------------------------------------------------- */}

        {/* ---------- Product Description ---------- */}
        {category === 'Product Description' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your product description
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Product Description"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.product_description || ''}
              onChangeText={text =>
                handleFieldChange('product_description', text)
              }
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Product Name?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.product_name || ''}
              onChangeText={text => handleFieldChange('product_name', text)}
              placeholder="e.g., iPhone 12, Samsung Galaxy Note 20, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Tagline Generator ---------- */}
        {category === 'Tagline Generator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Product/Brand Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.brand_name || ''}
              onChangeText={text => handleFieldChange('brand_name', text)}
              placeholder="Type your Product/Brand name here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What are you selling or promoting? (Include key features of your
              product or service)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Example: We offer freshly baked cakes made with high-quality, locally-sourced ingredients. / We offer an intensive 3-month personalised fitness program designed specifically for your body type and fitness goals."
              value={formData.selling_or_promoting || ''}
              onChangeText={text =>
                handleFieldChange('selling_or_promoting', text)
              }
            />
          </>
        )}

        {/* ---------- Optimize eBay Listing ---------- */}
        {category === 'Optimize eBay Listing' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter Product Name or Keyword
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.product_or_keyword || ''}
              onChangeText={text =>
                handleFieldChange('product_or_keyword', text)
              }
              placeholder="Eg: Apple iPhone 12 Pro Max"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              List any specific features of the product (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Eg: Weight, Size, Bundle set, UNIT, or any other specific information"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.specific_features_product || ''}
              onChangeText={text =>
                handleFieldChange('specific_features_product', text)
              }
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Amazon Product Description ---------- */}
        {category === 'Amazon Product Description' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Product Name?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.product_name || ''}
              onChangeText={text => handleFieldChange('product_name', text)}
              placeholder="e.g., iPhone 12, Samsung Galaxy Note 20, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Please describe your product, including its key features,
              benefits, and any other relevant details.
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Please provide a detailed description of your product."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.product_description || ''}
              onChangeText={text =>
                handleFieldChange('product_description', text)
              }
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Who is your Target Audience? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.target_audience || ''}
              onChangeText={text => handleFieldChange('target_audience', text)}
              placeholder="Please specify your intended viewer group.  e.g., Young adults, Working professionals, Students etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* -------------------------------------------------------------------------------------- */}
        {/* IDEA GENERATION */}
        {/* -------------------------------------------------------------------------------------- */}

        {/* ---------- Niche Idea Generator ---------- */}
        {category === 'Niche Idea Generator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What are you interested in?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.interest || ''}
              onChangeText={text => handleFieldChange('interest', text)}
              placeholder="e.g., Health, Technology, Fashion etc.."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* -------------------------------------------------------------------------------------- */}
        {/* IMAGE PROMPTS */}
        {/* -------------------------------------------------------------------------------------- */}

        {/* ---------- Logo Design Ideas ---------- */}
        {category === 'Logo Design Ideas' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Product/Brand Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.brand_name || ''}
              onChangeText={text => handleFieldChange('brand_name', text)}
              placeholder="Type your Product/Brand name here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What's Your Business About?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Example: A landscaping company in Tempe Arizona"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.business_descriptions || ''}
              onChangeText={text =>
                handleFieldChange('business_descriptions', text)
              }
            />
          </>
        )}

        {/* ---------- AI Art ---------- */}
        {category === 'AI Art' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What subject do you want to have in the image?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.image_subject || ''}
              onChangeText={text => handleFieldChange('image_subject', text)}
              placeholder="eg: flamingo in a busy street"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What action should the subject be doing? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.action || ''}
              onChangeText={text => handleFieldChange('action', text)}
              placeholder="taking a photograph"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is the time and day of the environment? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.time_day || ''}
              onChangeText={text => handleFieldChange('time_day', text)}
              placeholder="evening time with pink sky"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <ArtWork />
          </>
        )}

        {/* -------------------------------------------------------------------------------------- */}
        {/* RE-PURPOSE CONTENT */}
        {/* -------------------------------------------------------------------------------------- */}

        {/* ---------- Video to Article Converter ---------- */}
        {category === 'Video to Article Converter' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your Video Transcript
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Eg: 0:00 - Intro"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.video_transcript || ''}
              onChangeText={text => handleFieldChange('video_transcript', text)}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Article to Video Script Convertor ---------- */}
        {category === 'Article to Video Script Convertor' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your whole article below
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              value={formData.article || ''}
              onChangeText={text => handleFieldChange('article', text)}
              placeholder="Please specify your need for your video e.g., introduction, title, conclusion, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Blog to Reels Script ---------- */}
        {category === 'Blog to Reels Script' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your blog post or article
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="blog post or article you want to convert into a video script"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.blog_post || ''}
              onChangeText={text => handleFieldChange('blog_post', text)}
            />
          </>
        )}

        {/* ---------- YouTube video to Blog Post ---------- */}
        {category === 'YouTube video to Blog Post' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Provide the YouTube video transcript
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Please provide the YouTube video transcript that needs to be transformed into a blog post."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.yt_video || ''}
              onChangeText={text => handleFieldChange('yt_video', text)}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={true}
              showLanguage={true}
            />
          </>
        )}

        {/* -------------------------------------------------------------------------------------- */}
        {/* HR TOOLS */}
        {/* -------------------------------------------------------------------------------------- */}

        {/* ---------- Job Description Generator ---------- */}
        {category === 'Job Description Generator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Role
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.role || ''}
              onChangeText={text => handleFieldChange('role', text)}
              placeholder="Full Stack Developer"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Company Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.company_name || ''}
              onChangeText={text => handleFieldChange('company_name', text)}
              placeholder="ABC company"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Tell about your Company?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="We make saas products on ai based content generation"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.about_company || ''}
              onChangeText={text => handleFieldChange('about_company', text)}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Requirements
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="2-5 years of experience in developing react application. Need to have ability to work individually"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.requirements || ''}
              onChangeText={text => handleFieldChange('requirements', text)}
            />
            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* ---------- Interview Scheduling Email Generator ---------- */}
        {category === 'Interview Scheduling Email Generator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Company Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.company_name || ''}
              onChangeText={text => handleFieldChange('company_name', text)}
              placeholder="ABC company"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Role
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.role || ''}
              onChangeText={text => handleFieldChange('role', text)}
              placeholder="Full Stack Developer"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is the interview date and time?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.Interview_date_time || ''}
              onChangeText={text =>
                handleFieldChange('Interview_date_time', text)
              }
              placeholder="Eg: October 19, 11:00AM"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is the interview address? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Eg: 1600 Pennsylvania Avenue NW, Washington, DC, 20500"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.interview_address || ''}
              onChangeText={text =>
                handleFieldChange('interview_address', text)
              }
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is the interview mode ?
            </Text>
            <View style={CategoryFormStyle.setting}>
              <Picker
                style={CategoryFormStyle.setting}
                selectedValue={formData.Interview_mode || ''}
                onValueChange={itemValue =>
                  handleFieldChange('Interview_mode', itemValue)
                }>
                <Picker.Item label="Select" value="" />
                <Picker.Item label="Offline" value="ofline" />
                <Picker.Item label="Online" value="online" />
                <Picker.Item label="Other" value="other" />
              </Picker>
            </View>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Any other information you want to add ? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Eg: Dress code: Formal"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.other_information || ''}
              onChangeText={text =>
                handleFieldChange('other_information', text)
              }
            />
          </>
        )}

        {/* ---------- Employee Confirmation Email ---------- */}
        {category === 'Employee Confirmation Email' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Company Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.company_Name || ''}
              onChangeText={text => handleFieldChange('company_Name', text)}
              placeholder="ABC company"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your employee name ?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.employee_name || ''}
              onChangeText={text => handleFieldChange('employee_name', text)}
              placeholder="Eg: Rahul, Mohit"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Role
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.role || ''}
              onChangeText={text => handleFieldChange('role', text)}
              placeholder="Full Stack Developer"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Work location
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.work_location || ''}
              onChangeText={text => handleFieldChange('work_location', text)}
              placeholder="Eg: Downtown Manhattan, New York"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* ---------- On-boarding Process Email ---------- */}
        {category === 'On-boarding Process Email' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Company Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.company_name || ''}
              onChangeText={text => handleFieldChange('company_name', text)}
              placeholder="ABC company"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your employee name ?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.employee_name || ''}
              onChangeText={text => handleFieldChange('employee_name', text)}
              placeholder="Eg: Rahul, Mohit"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Role
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.role || ''}
              onChangeText={text => handleFieldChange('role', text)}
              placeholder="Full Stack Developer"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Work location
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.work_location || ''}
              onChangeText={text => handleFieldChange('work_location', text)}
              placeholder="Eg: Downtown Manhattan, New York"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is the joining date and Reporting time?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.reporting_time || ''}
              onChangeText={text => handleFieldChange('reporting_time', text)}
              placeholder="Eg: July 10 2023, 9:00 AM"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              {' '}
              Any other information you want to add ?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Eg: Dress code: Formal"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.other_information || ''}
              onChangeText={text =>
                handleFieldChange('other_information', text)
              }
            />
          </>
        )}

        {/* ---------- Job Rejection Email Generator ---------- */}
        {category === 'Job Rejection Email Generator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Company Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.company_name || ''}
              onChangeText={text => handleFieldChange('company_name', text)}
              placeholder="ABC company"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Role
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.role || ''}
              onChangeText={text => handleFieldChange('role', text)}
              placeholder="Full Stack Developer"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* ---------- Employee Survey Questionnaire Generator ---------- */}
        {category === 'Employee Survey Questionnaire Generator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your survey objectives ?
            </Text>
            <View style={CategoryFormStyle.setting}>
              <Picker
                style={CategoryFormStyle.setting}
                selectedValue={formData.survey_objectives || ''}
                onValueChange={itemValue =>
                  handleFieldChange('survey_objectives', itemValue)
                }>
                <Picker.Item label="Select" value="" />
                <Picker.Item
                  label="Improving Workplace Morale"
                  value="improvingWorkplaceMorale"
                />
                <Picker.Item
                  label="Identifying Areas of Concern"
                  value="identifyingAreasOfConcern"
                />
                <Picker.Item
                  label="Assessing Employee Engagement"
                  value="assessingEmployeeEngagement"
                />
                <Picker.Item label="Job Satisfaction" value="jobSatisfaction" />
                <Picker.Item
                  label="Evaluating Communication Effectiveness"
                  value="evaluatingCommunicationEffectiveness"
                />
                <Picker.Item
                  label="Measuring Employee Well-being"
                  value="measuringEmployeeWell-being"
                />
                <Picker.Item
                  label="Identifying Training and Development Needs"
                  value="identifyingTrainingAndDevelopmentNeeds"
                />
                <Picker.Item
                  label="Evaluating Diversity and Inclusion"
                  value="evaluatingDiversityAndInclusion"
                />
                <Picker.Item
                  label="Understanding Career Growth and Advancement"
                  value="Understanding Career Growth and Advancement"
                />
                <Picker.Item
                  label="Evaluating Work Environment and Facilities"
                  value="Evaluating Work Environment and Facilities"
                />
                <Picker.Item
                  label="Measuring Job Performance"
                  value="Measuring Job Performance"
                />
                <Picker.Item
                  label="Improving Employee Benefits"
                  value="Improving Employee Benefits"
                />
                <Picker.Item
                  label="Measuring Employee Retention Factors"
                  value="Measuring Employee Retention Factors"
                />
                <Picker.Item
                  label="Assessing Team Dynamics"
                  value="Assessing Team Dynamics"
                />
                <Picker.Item
                  label="Measuring Employee Motivation"
                  value="Measuring Employee Motivation"
                />
                <Picker.Item
                  label="Monitoring Employee Satisfaction Over Time"
                  value="Monitoring Employee Satisfaction Over Time"
                />
                <Picker.Item
                  label="Evaluating Workload Distribution"
                  value="Evaluating Workload Distribution"
                />
                <Picker.Item
                  label="Identifying Leadership Potential"
                  value="Identifying Leadership Potential"
                />
                <Picker.Item label="Other" value="other" />
              </Picker>
            </View>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your Industry or Field ?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.Industry_or_Field || ''}
              onChangeText={text =>
                handleFieldChange('Industry_or_Field', text)
              }
              placeholder="Eg: Technology, Education, Education, etc"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* ---------- Employee Referral Email Generator ---------- */}
        {category === 'Employee Referral Email Generator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Company Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.company_name || ''}
              onChangeText={text => handleFieldChange('company_name', text)}
              placeholder="ABC company"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Role
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.role || ''}
              onChangeText={text => handleFieldChange('role', text)}
              placeholder="Full Stack Developer"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What are the roles and responsibilities of the job ?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Designing and implementing software solutions. Writing clean and maintainable code using best practices."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.roles_responsibilities || ''}
              onChangeText={text =>
                handleFieldChange('roles_responsibilities', text)
              }
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What are the eligibility criteria for the job?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Minimum of 2 years experience in a related role."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.eligibility_criteria || ''}
              onChangeText={text =>
                handleFieldChange('eligibility_criteria', text)
              }
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Any other information you want to add ? (Optional)
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Eg: Dress code: Formal"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.other_information || ''}
              onChangeText={text =>
                handleFieldChange('other_information', text)
              }
            />
          </>
        )}

        {/* ---------- Exit Interview Questionnaire Generator ---------- */}
        {category === 'Exit Interview Questionnaire Generator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your Industry or Field ?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.Industry_or_Field || ''}
              onChangeText={text =>
                handleFieldChange('Industry_or_Field', text)
              }
              placeholder="Eg: Technology ,Education, Education,etc"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Role
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.role || ''}
              onChangeText={text => handleFieldChange('role', text)}
              placeholder="Full Stack Developer"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* ---------- Interview Assessment Questionnaire Generator ---------- */}
        {category === 'Interview Assessment Questionnaire Generator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Role
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.role || ''}
              onChangeText={text => handleFieldChange('role', text)}
              placeholder="Full Stack Developer"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Tell us about your experience?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              value={formData.your_experience || ''}
              onChangeText={text => handleFieldChange('your_experience', text)}
              placeholder="Eg: Fresher, 2 years of experience"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}

        {/* ---------- Interview Feedback / AI Assesment Feedback ---------- */}
        {category === 'Interview Feedback / AI Assesment Feedback' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Role
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.role || ''}
              onChangeText={text => handleFieldChange('role', text)}
              placeholder="Full Stack Developer"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your meeting Transcript
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Eg: Enter your interview transcript here"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.meeting_transcript || ''}
              onChangeText={text =>
                handleFieldChange('meeting_transcript', text)
              }
            />
          </>
        )}

        {/* ---------- Fun Friday Ideas ---------- */}
        {category === 'Fun Friday Ideas' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Where would you prefer the Fun Friday event to take place?
            </Text>
            <View style={CategoryFormStyle.setting}>
              <Picker
                style={CategoryFormStyle.setting}
                selectedValue={formData.fun_friday || ''}
                onValueChange={itemValue =>
                  handleFieldChange('fun_friday', itemValue)
                }>
                <Picker.Item label="Select" value="" />
                <Picker.Item label="At the office" value="At the office" />
                <Picker.Item
                  label="Open space (Eg: Play ground)"
                  value="Open space (Eg: Play ground)"
                />
                <Picker.Item
                  label="Virtually (online)"
                  value="Virtually (online)"
                />
                <Picker.Item label="other" value="other" />
              </Picker>
            </View>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is your group size / how many people are participating?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.participating || ''}
              onChangeText={text => handleFieldChange('participating', text)}
              placeholder="10 members"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              How long do you have to prepare for the event ?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.duration || ''}
              onChangeText={text => handleFieldChange('duration', text)}
              placeholder="Eg: 1 day, 3 hours, etc."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              How long is the event going to be?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.role || ''}
              onChangeText={text => handleFieldChange('role', text)}
              placeholder="Eg: 1 day, 1 hour, 1 week long (like chris ma & chris child)"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Anything else you want to note? (Optional)
            </Text>

            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Eg: I don’t want any games which can clutter the office / mess with the office"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.other_things || ''}
              onChangeText={text => handleFieldChange('other_things', text)}
            />
          </>
        )}

        {/* ---------- Potential Candidate Reach Out Email Generator ---------- */}
        {category === 'Potential Candidate Reach Out Email Generator' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Company Name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.company_name || ''}
              onChangeText={text => handleFieldChange('company_name', text)}
              placeholder="ABC company"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Tell about your Company?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="We make saas products on ai based content generation"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.about_company || ''}
              onChangeText={text => handleFieldChange('about_company', text)}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Role
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.role || ''}
              onChangeText={text => handleFieldChange('role', text)}
              placeholder="Full Stack Developer"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What are the roles and responsibilities of the job ?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Designing and implementing software solutions. Writing clean and maintainable code using best practices."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.roles_responsibilities || ''}
              onChangeText={text =>
                handleFieldChange('roles_responsibilities', text)
              }
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              what is the candidate name?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.candidate_name || ''}
              onChangeText={text => handleFieldChange('candidate_name', text)}
              placeholder="Eg: Rahul,Mohit"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              where/how you found their profile ?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.found_their_profile || ''}
              onChangeText={text =>
                handleFieldChange('found_their_profile', text)
              }
              placeholder="Eg: LinkedIn, Referral, Company Website"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Tell more about the person you’re contacting ?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.textAreaInput
                  : CategoryFormStyle.textAreaInputDark
              }
              multiline
              numberOfLines={7}
              textAlignVertical="top"
              placeholder="Eg: She has published several influential papers and leads a research team at the Green Earth Institute."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={formData.more_about_the_person || ''}
              onChangeText={text =>
                handleFieldChange('more_about_the_person', text)
              }
            />
          </>
        )}

        {/* -------------------------------------------------------------------------------------- */}
        {/* MUSIC TOOLS */}
        {/* -------------------------------------------------------------------------------------- */}

        {/* ---------- Song Lyrics Designer ---------- */}
        {category === 'Song Lyrics Designer' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What is the concept, theme or idea for the song lyrics?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.theme_or_idea || ''}
              onChangeText={text => handleFieldChange('theme_or_idea', text)}
              placeholder="Friendship is an unbreakable bond."
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              What genre do you want for your song?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.genre || ''}
              onChangeText={text => handleFieldChange('genre', text)}
              placeholder="e.g., pop, country, hip-hop, rock, jazz"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              How many verses would you like in the song?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.no_of_verses || ''}
              onChangeText={text => handleFieldChange('no_of_verses', text)}
              placeholder="Eg: 4"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              How would you like the overall mood or emotion of the song to
              feel?
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.mood_or_emotion || ''}
              onChangeText={text => handleFieldChange('mood_or_emotion', text)}
              placeholder="e.g., uplifting, happy, sad, calm, energetic etc"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />

            <MoreSettings
              formData={formData}
              handleFieldChange={handleFieldChange}
              showTone={false}
              showLanguage={true}
            />
          </>
        )}

        {/* -------------------------------------------------------------------------------------- */}
        {/* WEB STORY */}
        {/* -------------------------------------------------------------------------------------- */}

        {/* ---------- Generate Web Story ---------- */}
        {category === 'Generate Web Story' && (
          <>
            <Text
              style={
                darkMode === false
                  ? CategoryFormStyle.label
                  : CategoryFormStyle.labelDark
              }>
              Enter your URL
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? CategoryFormStyle.input
                  : CategoryFormStyle.inputDark
              }
              value={formData.url || ''}
              onChangeText={text => handleFieldChange('url', text)}
              placeholder="Please paste your copied URL here E.g. https://en.wikipedia.org/wiki/Internet"
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
            />
          </>
        )}
      </ScrollView>
      <View style={CategoryFormStyle.buttonContainer}>
        <Button text="Create content" onPress={performHandleSubmit} />
      </View>
      <DisclaimerText color="#1e1e1e" />
      {loading && <SpinnerCompo isVisible={loading} />}

    </View>
  );
};

export default CategoryForm;
