import React, { useState, useRef, useEffect } from 'react';
import {
  Text,
  SafeAreaView,
  ScrollView,
  View,
  TouchableOpacity,
  ToastAndroid,
  Alert,
  BackHandler,
  Keyboard,
  Animated,
} from 'react-native';

// third party libraries
import axios from 'axios';
import ImgToBase64 from 'react-native-image-base64';
import { useDispatch, useSelector } from 'react-redux';
import ImagePicker, { ImageOrVideo } from 'react-native-image-crop-picker';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { actions, RichEditor, RichToolbar } from 'react-native-pell-rich-editor';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

// internal imports
import { OutputStyle } from './Output.Style';
import config from '../../../../config/index';
import Icons from '../../components/icons/Icons';
import { textToPdf } from '../../redux/toolReducer/action';
import {
  getAllAITools,
  makeHumanizedContent,
} from '../../redux/fileReducer/action';
import { RootStackParamList } from '../../interface/RootStackParamList.interface';
import { SpinnerCompo } from '../../components/molecules/spinnerCompo/SpinnerCompo';
import useRefreshToken from '../../components/atoms/handleRefreshToken/useRefreshToken';
import { HumanizeBtn } from '../../components/atoms/humanizeBtn/HumanizeBtn';
import { Button } from '../../components/atoms/button/Button';
import Clipboard from '@react-native-community/clipboard';
import { Dispatch } from 'redux';
const API_KEY = config.REACT_APP_API_BASE_URL;

const handleHead1 = () => <Text style={{ color: '#ffffff' }}>H1</Text>;
const handleHead2 = () => <Text style={{ color: '#ffffff' }}>H2</Text>;
const handleHead3 = () => <Text style={{ color: '#ffffff' }}>H3</Text>;
const handleHead4 = () => <Text style={{ color: '#ffffff' }}>H4</Text>;
const handleHead5 = () => <Text style={{ color: '#ffffff' }}>H5</Text>;
const handleHead6 = () => <Text style={{ color: '#ffffff' }}>H6</Text>;

export const Output = ({ route }: any) => {
  const catResponse = route.params.response;
  const toolName = route.params.toolName;
  const id = route.params.response._id;

  const { allAIAssistantList } = useSelector(store => store.FileReducer);
  const {
    summaryAllFiles,
    resumeAllFiles,
    pptAllFiles,
    scannedToTextAllFiles,
    scannedToNativeAllFiles,
    humanizeContentAllFiles,
    undetectableSeoAllFiles,
  } = useSelector(store => store.ToolReducer) || {};
  const selectedFile = allAIAssistantList.data.find(file => file._id === id);
  
  const { token, allMessage, account } = useSelector(
    (store: any) => store.AuthReducer,
  );
  const humanizeContentPrice = allMessage
    .filter((tool: any) => tool.tool_name === 'Humanize Content')
    .map((tool: any) => tool.price)[0];
  const handleCopyIcon = () => (
    <Text
      onPress={() => {
        copyToClipboard();
      }}
      style={{ color: '#ffffff' }}>
      📋
    </Text>
  ); // Custom copy icon
  const richText = useRef();
  const scrollViewRef = useRef(null);
  const dispatch: Dispatch<any> = useDispatch();
  const refreshToken = useRefreshToken();
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const [contentHtml, setContentHtml] = useState('');
  const [loading, setLoading] = useState(false);
  const [toggle, setToggle] = useState(false);
  console.log('toggle:', toggle);
  // console.log('contentHtml:', contentHtml);
  console.log('allAIAssistantList:', allAIAssistantList);
  console.log('selectedFile:', selectedFile);

  const cleanedResponse =
    toolName === 'AI Assistant'
      ? catResponse.res_blob_url.replace(/\n/g, '').replace(/`/g, '')
      : catResponse.text_response.replace(/\n/g, '').replace(/`/g, '');

  const [finalCleanedRes, setFinalCleanedRes] = useState(cleanedResponse);

  console.log('cleanedResponse:', cleanedResponse);
  // console.log('finalCleanedRes:', finalCleanedRes);

  const pickImage = () => {
    ImagePicker.openPicker({
      width: 300,
      height: 300,
      cropping: true,
    }).then(image => {
      convertBase64(image);
    });
  };

  const convertBase64 = (image: ImageOrVideo) => {
    ImgToBase64.getBase64String(image.path)
      .then((base64String: any) => {
        const str = `data:${image.mime};base64,${base64String}`;
        richText.current.insertImage(str);
      })
      .catch(err => { });
  };

  const downloadAsPDF = async finalHtml => {
    try {
      const payload = {
        html_content: finalHtml,
      };
      console.log("Download:", payload);
      setLoading(true);
      const res = await dispatch(textToPdf(payload, token.access));
      console.log("res: " + res);

      setLoading(false);
      if (res.status <= 201) {
        navigation.navigate('DownloadFile', {
          toolResponse: res.data,
          toolName: 'AI Assistant',
        });

        ToastAndroid.showWithGravityAndOffset(
          res.data.msg,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      } else if (res.response && res.response.status >= 400) {
        ToastAndroid.showWithGravityAndOffset(
          res.response.data.error,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      }
    } catch (error) {
      setLoading(false);

      if (error.response && error.response.status === 401) {
        try {
          await refreshToken();
          await downloadAsPDF(finalHtml); // Retry the downloadAsPDF function after token refresh
        } catch (refreshError) {
          // Handle refresh error
        }
      } else {
        // Handle other errors
        ToastAndroid.showWithGravityAndOffset(
          'An error occurred. Please try again later.',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      }
    }
  };

  const handleSaveAndDownload = async () => {
    const params = {
      docs_id: catResponse._id,
      content: contentHtml,
    };

    try {
      const response = await axios.put(
        `${API_KEY}update/ai/response/`,
        params,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token.access}`,
          },
        },
      );

      if (response.status >= 200 && response.status < 300) {
        downloadAsPDF(contentHtml);
      } else {
        throw new Error('Failed to save and download data');
      }
    } catch (error) {
      if (error.response && error.response.status === 401) {
        try {
          await refreshToken();
          await handleSaveAndDownload(); // Retry the handleSaveAndDownload function after token refresh
        } catch (refreshError) {
          // Handle refresh error
        }
      } else {
        // Handle other errors
        console.error('An error occurred:', error);
      }
    }
  };

  const EditorTools1 = () => {
    return (
      <View
        style={{
          paddingHorizontal: responsiveWidth(2),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottomWidth: 1,
          borderBottomColor: '#DADADA',
        }}>
        <RichToolbar
          style={{
            backgroundColor: '#1e1e1e',
          }}
          editor={richText}
          actions={[
            actions.heading1,
            actions.heading2,
            actions.heading3,
            actions.heading4,
            actions.heading5,
            actions.heading6,
            actions.code,
            actions.line,
            actions.setBold,
            actions.setItalic,
            'customCopy', // Add custom copy action
          ]}
          iconSize={16}
          iconTint="#ffffff"
          onPressAddImage={() => {
            pickImage();
          }}
          iconMap={{
            [actions.heading1]: handleHead1,
            [actions.heading2]: handleHead2,
            [actions.heading3]: handleHead3,
            [actions.heading4]: handleHead4,
            [actions.heading5]: handleHead5,
            [actions.heading6]: handleHead6,
            customCopy: handleCopyIcon, // Map custom icon
          }}
          onPress={action => {
            if (action === 'customCopy') {
              console.log('hello');
              copyToClipboard(); // Handle custom copy action
            }
          }}
        />
      </View>
    );
  };
  const EditorTools2 = () => {
    return (
      <RichToolbar
        style={{
          paddingHorizontal: responsiveWidth(2),
          backgroundColor: '#1e1e1e',
          borderBottomWidth: 1,
          borderBottomColor: '#DADADA',
        }}
        editor={richText}
        actions={[
          actions.alignLeft,
          actions.alignCenter,
          actions.alignRight,
          actions.insertBulletsList,
          actions.insertOrderedList,
          actions.setStrikethrough,
          actions.setUnderline,
          actions.insertLink,
          actions.insertImage,
          actions.undo,
          actions.redo,
        ]}
        iconSize={16}
        iconTint="#ffffff"
        onPressAddImage={() => {
          pickImage();
        }}
      />
    );
  };

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    const backAction = () => {
      handleGoBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, [contentHtml]);

  const handleGoBack = () => {
    if (toolName == 'AI Assistant' && !toggle && contentHtml !== "") {
      Alert.alert(
        'Want to save your changes?',
        '',
        [
          { text: 'Save', onPress: handleSave },
          { text: "Don't Save", onPress: () => navigation.goBack() },
        ],
        { cancelable: false },
      );
    } else {
      navigation.goBack();
    }
  };

  const handleSave = async () => {
    const params = {
      docs_id: catResponse._id,
      content: contentHtml,
    };

    try {
      const response = await axios.put(
        `${API_KEY}update/ai/response/`,
        params,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token.access}`,
          },
        },
      );

      if (response.status >= 200 && response.status < 300) {
        dispatch(getAllAITools({ token: token.access }));
        navigation.goBack();
      } else {
        throw new Error('Failed to save data');
      }
    } catch (error) {
      if (error.response && error.response.status === 401) {
        try {
          await refreshToken();
          await handleSave(); // Retry the handleSave function after token refresh
        } catch (refreshError) {
          // Handle refresh error
        }
      } else {
        // Handle other errors
        console.error('An error occurred:', error);
      }
    }
  };

  const [isKeyboardActive, setIsKeyboardActive] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setIsKeyboardActive(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setIsKeyboardActive(false);
      },
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const truncateText = (text, charLimit) => {
    if (text.length > charLimit) {
      return text.slice(0, charLimit) + '...';
    }
    return text;
  };

  const handleToggle = () => {
    setToggle(!toggle);
    console.log('toggle:', toggle);

    if (!toggle) {
      setFinalCleanedRes(selectedFile.humanized_data[0].humanized_answer);
    } else {
      setFinalCleanedRes(cleanedResponse);
    }

    // Add a log to check the updated state
    console.log('finalCleanedRes:', finalCleanedRes);
  };

  useEffect(() => {
    console.log('finalCleanedRes changed:', finalCleanedRes);
  }, [finalCleanedRes]);

  const stripHtmlTagsAndConcatenate = (html: any) => {
    // Remove <style>, <script>, and <title> contents
    let textOnly = html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
    textOnly = textOnly.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
    textOnly = textOnly.replace(/<title[^>]*>[\s\S]*?<\/title>/gi, '');

    // Remove all HTML tags using regex
    textOnly = textOnly.replace(/<[^>]*>/g, '');

    // Replace multiple spaces and newlines with a single space
    const cleanedText = textOnly.replace(/\s+/g, ' ').trim();

    return cleanedText;
  };

  const handleHumanizeContent = (message: any, id: any) => {
    console.log('message:', message);
    const strippedText = stripHtmlTagsAndConcatenate(message);

    if (
      humanizeContentPrice *
      Math.ceil(strippedText.trim().split(/\s+/).length / 100) >
      account
    ) {
      Alert.alert(
        'InSufficient Credit Alert',
        `You have ${account} credits but you need ${humanizeContentPrice *
        Math.ceil(strippedText.trim().split(/\s+/).length / 100)
        } credits. Please TopUp your wallet`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Add Credits', onPress: () => handleTopup() },
        ],
        { cancelable: false },
      );
    } else {
      Alert.alert(
        'Credit Deduction Alert',
        `Your document comprises ${strippedText.trim().split(/\s+/).length
        } words. Deductions are calculated at ${humanizeContentPrice} credits per 100 words. Confirm to proceed with deductions as necessary`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Confirm', onPress: () => performHumanizeContent(message, id) },
        ],
        { cancelable: false },
      );
    }
  };

  const handleTopup = () => {
    navigation.navigate('TopUp', {});
  };

  // Humanize Content Codes:

  const performHumanizeContent = async (message: any, id: any) => {
    setLoading(true);
    const strippedText = stripHtmlTagsAndConcatenate(message);
    const params = {
      tools_type: 'AI Assistant',
      content: strippedText,
      chat_id: id,
      total_word: strippedText.trim().split(/\s+/).length,
    };

    console.log('Params:', params);

    try {
      const response:any = await dispatch(makeHumanizedContent(token, params));
      if (response?.status <= 201) {
        dispatch(
          getAllAITools({ token: token.access }),
        );
        setLoading(false);
      }
      console.log('Humanized content successfully created:', response);
      ToastAndroid.showWithGravityAndOffset(
        'humanized content done',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
    } catch (error: any) {
      setLoading(false);
      ToastAndroid.showWithGravityAndOffset(
        error.response.error,
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
      console.error('Error in handleHumanizeContent:', error);
    }
  };

  const copyToClipboard = () => {
    const finalCopyText = toggle
      ? catResponse.humanized_data[0].humanized_answer
      : cleanedResponse;
    const strippedText = stripHtmlTagsAndConcatenate(finalCopyText);
    console.log('FInalll:', strippedText);
    Clipboard.setString(strippedText);
    ToastAndroid.showWithGravityAndOffset(
      'Content copied to clipboard',
      ToastAndroid.LONG,
      ToastAndroid.BOTTOM,
      25,
      50,
    );
  };

  // console.log('parG:', stripHtmlTagsAndConcatenate(cleanedResponse));

  return (
    <SafeAreaView
      style={
        darkMode === false ? OutputStyle.container : OutputStyle.containerDark
      }>
      {/* HEADING CONTAINER */}
      <View
        style={
          darkMode === false ? OutputStyle.heading : OutputStyle.headingDark
        }>
        <View style={OutputStyle.headingTop}>
          <TouchableOpacity onPress={handleGoBack}>
            <Icons
              name="arrow-left"
              color={darkMode === false ? '#1e1e1e' : '#fff'}
            />
          </TouchableOpacity>
          <Text
            style={
              darkMode === false
                ? OutputStyle.headingText
                : OutputStyle.headingTextDark
            }>
            {toolName == 'AI Assistant'
              ? truncateText(catResponse.file_name, 15)
              : truncateText(toolName, 20)}
          </Text>
        </View>
        <TouchableOpacity
          onPress={
            contentHtml !== '' && !toggle && toolName == 'AI Assistant'
              ? handleSaveAndDownload
              : () => downloadAsPDF(finalCleanedRes)
          }
          style={
            darkMode === false
              ? OutputStyle.downloadBtn
              : OutputStyle.downloadBtnDark
          }>
          <Text style={OutputStyle.downloadBtnText}>
            {contentHtml !== '' && !toggle && toolName == 'AI Assistant'
              ? 'Save & Download'
              : 'Download'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* PLAYGROUND */}

      <View style={OutputStyle.playgroundContainer}>
        {/* TOOLBAR CONTAINER */}

        {selectedFile?.humanized_data && (
          <View style={OutputStyle.buttonContainer}>
            <Button
              text={
                toggle == true ? 'Show AI Response' : 'Show Humanize Response'
              }
              customStyle={
                darkMode == false
                  ? {
                    primaryButton: OutputStyle.toggleBtn,
                    buttonText: OutputStyle.toggleBtnText,
                  }
                  : {
                    primaryButtonDark: OutputStyle.toggleBtnDark,
                    buttonTextDark: OutputStyle.toggleBtnTextDark,
                  }
              }
              onPress={handleToggle}
            />
          </View>
        )}

        <View style={OutputStyle.toolbar}>
          <EditorTools1 />
          <EditorTools2 />
        </View>

        {/* EDITOR CONTAINER */}
        <KeyboardAwareScrollView
          ref={scrollViewRef}
          enableOnAndroid={true}
          enableAutomaticScroll={true}
          resetScrollToCoords={{ x: 0, y: 0 }}
          scrollEnabled={true}
          onContentSizeChange={() => {
            if (isKeyboardActive) {
              scrollViewRef.current.scrollToEnd({ animated: true });
            }
          }}>
          <ScrollView
            style={
              darkMode === false
                ? selectedFile?.humanized_data ? OutputStyle.editorContainerHumanize : OutputStyle.editorContainer
                : OutputStyle.editorContainerDark
            }>
            <View></View>
            <RichEditor
              key={finalCleanedRes} // Use key to force re-render
              ref={richText}
              editorStyle={{
                backgroundColor: darkMode === false ? '#fff' : '#1e1e1e',
                color: darkMode === false ? '#1e1e1e' : '#fff',
              }}
              initialContentHTML={finalCleanedRes}
              initialHeight={responsiveHeight(92)}
              onChange={descriptionText => {
                console.log('descriptionText:', descriptionText);
                setContentHtml(descriptionText);
              }}
            />
          </ScrollView>
        </KeyboardAwareScrollView>
      </View>

      {/* Floating Upload Button */}
      {!selectedFile?.humanized_data && toolName == 'AI Assistant' && (
        <View style={OutputStyle.humanizeContainer}>
          <HumanizeBtn
            onPress={() => handleHumanizeContent(cleanedResponse, id)}
          />
        </View>
      )}

      {loading && <SpinnerCompo isVisible={loading} />}
    </SafeAreaView>
  );
};
