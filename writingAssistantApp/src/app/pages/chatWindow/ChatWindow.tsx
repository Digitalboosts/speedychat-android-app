import React, { FunctionComponent, useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  FlatList,
  Alert,
  ToastAndroid,
  Modal,
  ScrollView,
  Share,
  NativeSyntheticEvent,
  NativeScrollEvent,
  AppState,
  BackHandler,
  ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import axios from 'axios';

// internal imports
import config from '../../../../config/index';
import Icons from '../../components/icons/Icons';
import { ChatWindowStyle } from './ChatWindow.style';
import DocumentPicker from 'react-native-document-picker';
import { RootStackParamList } from '../../interface/RootStackParamList.interface';
import { SpinnerCompo } from '../../components/molecules/spinnerCompo/SpinnerCompo';
import { ChatIntroText } from '../../components/molecules/chatIntroText/ChatIntroText';
import useRefreshToken from '../../components/atoms/handleRefreshToken/useRefreshToken';
const logo = require('../../../assets/images/expedChatHorizontalColorLogo.webp');
import {
  getAllChatIdHistory,
  getAllHumanizedContentHistory,
  getAllMessages,
  getUploadedFilesList,
  makeHumanizedContent,
  newChat,
  uploadFile,
} from '../../redux/fileReducer/action';
import DisclaimerText from '../../components/atoms/disclaimerText/DisclaimerText';

// third party libraries
import { Icon, Image } from 'react-native-elements';
import { BlurView } from '@react-native-community/blur';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import Clipboard from '@react-native-community/clipboard';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Markdown from 'react-native-markdown-display';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { Toast } from '../../components/molecules/toast/Toast';
import { Dispatch } from 'redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoginModal from '../../components/molecules/loginModal/LoginModal';
import Pdf from 'react-native-pdf';
import UseUriToUrl from '../../hooks/useUriToUrl';
import { Button } from '../../components/atoms/button/Button';
import { walletBalance, walletTransactionHistory } from '../../redux/authReducer/action';
const humanizeIcon = require('../../../assets/images/humanizeIcon.png');


const WEBSOCKET_URL = config.WEBSOCKET_API;
const API_KEY = config.REACT_APP_API_BASE_URL;

interface Message {
  text: string;
  isUser: boolean;
}

export const ChatWindow: FunctionComponent = ({ route }: any) => {
  const { chatHistory, chat_id, chat_data_id, reversedChat } = route.params;
  // const chatFreeLimit = true;
  const wsUrl = WEBSOCKET_URL;
  const scrollViewRef = useRef<ScrollView | null>(null);
  const flatListRef = useRef<FlatList<Message> | null>(null);
  const currentMessageRef = useRef('');
  const dispatch: Dispatch<any> = useDispatch();
  const refreshToken = useRefreshToken();


  // states from redex
  const { isAuth, user, token, allMessage, account } = useSelector(
    (store: any) => store.AuthReducer,
  );
  console.log('chatHistory:', chatHistory);
  const { allChatUploadedFiles, conversation_id } = useSelector(
    (store: any) => store.FileReducer,
  );
  const { darkMode } = useSelector((store: any) => store.AppReducer);

  const [messages, setMessages] = useState(chatHistory || []);
  const [appState, setAppState] = useState(AppState.currentState);
  const [humanizeProcessing, setHumanizeProcessing] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [socket, setSocket] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [stopGenerating, setStopGenerating] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState<boolean>(false);
  const [float, setFloat] = useState(false);
  const [conversationId, setConversationId] = useState('');
  const [chatId, setChatId] = useState<any>('');
  const [showFileList, setShowFileList] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>(
    allChatUploadedFiles?.slice().reverse(),
  );
  const [selectedUploadFile, setSelectedUploadFile] = useState('');
  const [docsId, setDocsId] = useState<any>(null);
  const [showUpArrow, setShowUpArrow] = useState(false);
  const [loading, setloading] = useState(false);
  const [showDownArrow, setShowDownArrow] = useState(false);
  const [visibleHumanizeAnswers, setVisibleHumanizeAnswers] = useState({});
  const [itemHeights, setItemHeights] = useState({});
  const [newMessage, setNewMessage] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [chatModalVisible, setChatModalVisible] = useState(false)
  const [shouldAutoScroll, setShouldAutoScroll] = useState(true);
  const [totalpageNumber, setTotalPageNumber] = useState(0);
  const [uriTourl, setUriToUrl] = useState('');
  const [file, setFile] = useState({});
  const [image, setImage] = useState({})
  const [error, setError] = useState(false);
  const [errorDetails, setErrorDetails] = useState(null)
  const [humanizeLoader, setHumanizeLoader] = useState({})


  console.log("messages: ", messages)
  console.log("humanizeLoader: ", humanizeLoader)
  console.log("errorDetails: ", errorDetails)
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleCloseModal = () => {
    setIsModalVisible(false); // This will hide the modal
  };

  const handleChatOpenModal = () => {
    setChatModalVisible(true);
  };

  const handleChatCloseModal = () => {
    setChatModalVisible(false);
  };

  const handleToggleHumanizeAnswer = (index: any) => {
    setVisibleHumanizeAnswers(prevState => ({
      ...prevState,
      [index]: !prevState[index],
    }));
  };

  // console.log("allMessage:", allMessage)

  const price = allMessage
    .filter((tool: any) => tool.tool_name === 'Chat File Upload')
    .map((tool: any) => tool.price)[0];
  const humanizeContentPrice = allMessage
    .filter((tool: any) => tool.tool_name === 'Humanize Content')
    .map((tool: any) => tool.price)[0];

  const DAILY_FREE_MESSAGES = allMessage
    .filter((tool: any) => tool.tool_name === 'DAILY_FREE_MESSAGES')
    .map((tool: any) => tool.price)[0];
  const chatFreeLimit = allMessage.some(
    (tool: any) =>
      tool.tool_name === 'DAILY_FREE_MESSAGES' && tool.status === 'active',
  );
  const [dailyMessagesLeft, setDailyMessagesLeft] =
    useState(DAILY_FREE_MESSAGES);

  useEffect(() => {
    const loadState = async () => {
      try {
        const savedDailyMessagesLeft = await AsyncStorage.getItem(
          'dailyMessagesLeft',
        );
        const savedLastResetDate = await AsyncStorage.getItem('lastResetDate');
        const now = new Date();
        const today = now.toDateString();

        if (savedDailyMessagesLeft !== null)
          setDailyMessagesLeft(parseInt(savedDailyMessagesLeft));

        if (savedLastResetDate !== today) {
          setDailyMessagesLeft(DAILY_FREE_MESSAGES);
          await AsyncStorage.setItem('lastResetDate', today);
        }
        console.log('savedDailyMessagesLeft:', savedDailyMessagesLeft);
      } catch (error) {
        console.error('Failed to load state', error);
      }
    };

    loadState();
  }, []);

  useEffect(() => {
    const saveState = async () => {
      try {
        await AsyncStorage.setItem(
          'dailyMessagesLeft',
          dailyMessagesLeft.toString(),
        );
        console.log('Saved dailyMessagesLeft to storage:', dailyMessagesLeft);
      } catch (error) {
        console.error('Failed to save state', error);
      }
    };

    saveState();
  }, [dailyMessagesLeft]);

  // const handleGoBack = async () => {
  //   console.log("hello");

  //   try {
  //     // Wait for makeApiCall to complete
  //     await makeApiCall();

  //     // Only after makeApiCall completes, navigate back
  //     navigation.goBack();

  //     // Clear chat history after navigation
  //     // dispatch({ type: 'CLEAR_SINGLE_CHAT_HISTORY' });
  //   } catch (error) {
  //     console.error("Error in handleGoBack:", error);
  //   }
  // };


  // On Page Load Fetch All Uploaded Files-------------------------------------------------------------------------
  useEffect(() => {
    const fetchData = async () => {
      try {
        await dispatch(getUploadedFilesList(token.access));
      } catch (error: any) {
        console.log('upload file error:', error);
        if (error.response && error.response.status === 401) {
          try {
            await refreshToken().then(res => {
              dispatch(getUploadedFilesList(res.access));
            });
          } catch (refreshError) {
            console.log('Error refreshing token:', refreshError);
          }
        } else {
        }
      }
    };

    isAuth && fetchData();
  }, []);
  // ---------------------------------------------------------------------------------------------------------------

  // Get Chat Message-----------------------------------------------------------------------------------------------
  useEffect(() => {
    const newSocket = new WebSocket(wsUrl);

    newSocket.onmessage = event => {
      const word = event.data;
      console.log('word: ' + word);
      setIsTyping(true);

      if (!word.includes('conversation_id') && !word.includes('chat_id')) {
        setMessages((prevMessages: any) => {
          const updatedMessages = [...prevMessages];
          if (updatedMessages.length > 0) {
            const lastMessageIndex = updatedMessages.length - 1;
            updatedMessages[lastMessageIndex].answer =
              (updatedMessages[lastMessageIndex].answer || '') + word;
          }
          return updatedMessages;
        });
      }

      if (word === 'end_of_response') {
        setIsTyping(false);
        setMessages((prevMessages: any) => {
          const updatedMessages = [...prevMessages];
          const lastMessageIndex = updatedMessages.length - 1;
          updatedMessages[lastMessageIndex].answer = currentMessageRef.current;
          return updatedMessages;
        });
        currentMessageRef.current = '';
      } else if (word.includes('conversation_id')) {
        setIsTyping(false);
        const newConversationId = word.split('=')[1];
        setConversationId(newConversationId);
      } else if (word.includes('chat_id')) {
        setIsTyping(false);
        const recentChatId = word.split('=')[1];
        setChatId(recentChatId);
      } else {
        currentMessageRef.current += word;
      }
    };

    setSocket(newSocket);
    return () => {
      newSocket.close();
    };
  }, [wsUrl, stopGenerating]);

  // ---------------------------------------------------------------------------------------------------------------

  const performChatDeduct = async () => {
    const url = `${API_KEY}deductcredit/`;
    const payload = {
      amount: 2,
      reason: 'deduct money for chat',
      transaction_type: 'Debited from',
    };

    const requestOptions = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.access}`,
      },
    };

    try {
      const response = await axios.post(url, payload, requestOptions);
      const data = response.data;
      console.log("chat limit reached payment:", response);

      if (data.message === 'Credit Deduction Successful') {
        setDailyMessagesLeft(DAILY_FREE_MESSAGES);
        await AsyncStorage.setItem('dailyMessagesLeft', DAILY_FREE_MESSAGES.toString());
      }
    } catch (error: any) {
      console.error('Error:', error);
      if (error.response && error.response.status === 401) {
        try {
          await refreshToken().then(res => {
            const requestOptions = {
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${res.access}`,
              },
            };
            const response: any = axios.post(url, payload, requestOptions);
            const data = response?.data;
            console.log("response:", response);

            if (data.message === 'Credit Deduction Successful') {
              setDailyMessagesLeft(DAILY_FREE_MESSAGES);
              AsyncStorage.setItem('dailyMessagesLeft', DAILY_FREE_MESSAGES.toString());
            }
          });
        } catch (refreshError) {
          console.log('Error refreshing token:', refreshError);
        }
      } else {
      }
    }
  };

  // Send Message---------------------------------------------------------------------------------------------------
  const sendMessage = () => {
    if (!isAuth && dailyMessagesLeft <= 20) {
      setIsModalVisible(true);
      return;
    }
    console.log("dailyMessagesLeft: ", dailyMessagesLeft);
    console.log("chatFreeLimit: ", chatFreeLimit);
    if (dailyMessagesLeft > 0) {
      if (isTyping) {
        ToastAndroid.showWithGravityAndOffset(
          'Please wait until the previous response is complete.',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
        return;
      }
      if (docsId == undefined) {
        setDailyMessagesLeft(dailyMessagesLeft - 1);
      }
      if (socket && socket.readyState === WebSocket.OPEN) {
        setShouldAutoScroll(true);
        const user_input = {
          message: userInput,
          docs_id: docsId,
        };

        // console.log("chat_id:",chat_id)
        if (chatHistory) {
          const chatHistoryIndex = reversedChat?.length - chat_data_id - 1
          user_input.chat_data_index = chatHistoryIndex;
          user_input.user_id = user?.user_id; // Optional chaining is valid here if user might be null/undefined
        }

        console.log("user_input:", user_input)

        const newMessage = {
          question: userInput,
          answer: '',
        };

        if (messages.length < 30) {
          setMessages(prevMessages => [...prevMessages, newMessage]);
          setNewMessage(prevMessages => [...prevMessages, newMessage]);
        }

        reStartChat();
        console.log('user_input:', user_input);

        if (messages.length < 30) {
          socket.send(JSON.stringify(user_input));
        }

        setUserInput('');
        scrollToBottom();
      }
    } else {
      console.log('check:', "limit reached");
      if (chatFreeLimit) {
        if (dailyMessagesLeft === 0) {
          Alert.alert(
            'Credit Deduction Alert',
            'You have reached the daily limit of free messages. Next, it will deduct 2 credits per 30 messages',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Confirm', onPress: () => performChatDeduct() },
            ],
            { cancelable: false },
          );
          // setDailyMessagesLeft(DAILY_FREE_MESSAGES);
        } else {
          setDailyMessagesLeft(dailyMessagesLeft - 1);
        }
      }
    }
  };
  // ---------------------------------------------------------------------------------------------------------------

  // Save Messages When Go Back-------------------------------------------------------------------------------------
  const makeApiCall = async () => {
    console.log('user:', user);
    console.log('messages:', messages);
    if (messages && messages.length > 0 && user && isAuth) {
      const payload = {
        chat_response: JSON.stringify(newMessage),
        chat_id: user.user_id,
      };
      console.log('payload:', payload);

      if (chat_data_id !== undefined) {
        payload.chat_data_index = reversedChat.length - 1 - chat_data_id;
      } else {
        payload.chat_heading = messages[0].question;
      }

      console.log('payload:', payload);

      try {
        const response = await dispatch(newChat(token, payload));
        console.log('response:', response);
      } catch (error) {
        console.error('Error in API call:', error);
      }
    } else {
      console.error('Missing required data: messages or user');
    }
  };
  // ---------------------------------------------------------------------------------------------------------------

  // Scroll to down ------------------------------------------------------------------------------------------------
  useEffect(() => {
    if (shouldAutoScroll) {
      autoScroll();
    }
  }, [messages]);

  const autoScroll = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  };
  // ----------------------------------------------------------------------------------------------------------------

  // Scroll to top --------------------------------------------------------------------------------------------------
  const scrollToTop = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: 0, animated: true });
    }
  };
  // ----------------------------------------------------------------------------------------------------------------

  // const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
  //   const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
  //   const scrollPosition = contentOffset.y;
  //   const scrollHeight = contentSize.height;
  //   const screenHeight = layoutMeasurement.height;
  //   setShowUpArrow(scrollPosition > screenHeight);
  //   setShowDownArrow(scrollPosition < screenHeight);
  // };

  // Track back home and background button -------------------------------------------------------------------------
  // useEffect(() => {
  //   const handleAppStateChange = (nextAppState: any) => {
  //     console.log('nextAppState:', nextAppState);
  //     if (nextAppState === 'background') {
  //       console.log('App is in the background');
  //     } else if (nextAppState === 'active') {
  //       console.log('App is active');
  //     } else if (nextAppState === 'inactive') {
  //       console.log('App is inactive');
  //     }

  //     setAppState(nextAppState);
  //   };

  //   const appStateListener = AppState.addEventListener(
  //     'change',
  //     handleAppStateChange,
  //   );

  //   // Cleanup function to remove event listeners
  //   return () => {
  //     // backHandler.remove();
  //     appStateListener.remove();
  //   };
  // }, []);
  // --------------------------------------------------------------------------------------------------------------

  // scroll to humanized content-----------------------------------------------------------------------------------
  const onItemLayout = (event, id) => {
    const { height } = event.nativeEvent.layout;
    setItemHeights(prevHeights => ({
      ...prevHeights,
      [id]: height,
    }));
  };

  const scrollToItem = id => {
    const index = messages.findIndex(message => message._id === id);

    if (index !== -1) {
      const yOffset = messages.slice(0, index).reduce((acc, message) => {
        return acc + (itemHeights[message._id] || 0);
      }, 0);

      scrollViewRef.current.scrollTo({
        y: yOffset,
        animated: true,
      });
    }
  };

  // scrollToItem(chat_id);
  // --------------------------------------------------------------------------------------------------------------

  // Long Press Copy Message---------------------------------------------------------------------------------------
  const handleHoldCopy = (message: any) => {
    try {
      Clipboard.setString(message.answer);
      ToastAndroid.showWithGravityAndOffset(
        'Text copied to clipboard',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
    } catch (error) {
      ToastAndroid.showWithGravityAndOffset(
        'Something went wrong! Please try again',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
    }
  };
  // ---------------------------------------------------------------------------------------------------------------

  useEffect(() => {
    if (chatHistory !== undefined) {
      setMessages(chatHistory);
    }
    setConversationId(conversation_id);
  }, [chatHistory, conversation_id]);

  const stopGeneratingResponse = () => {
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send('stop_generating_response');
      setStopGenerating(true);
    }
  };

  // Regenerate Message----------------------------------------------------------------------------------------------
  const handleRegenerate = (message: any, index: any) => {
    console.log("hello:", message, index)
    console.log("isTyping:", isTyping, dailyMessagesLeft)
    if (dailyMessagesLeft > 0) {
      setIsTyping(true);
      if (isTyping) {
        ToastAndroid.showWithGravityAndOffset(
          'Please wait until the previous response is complete.',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
        return;
      }
      if (chatFreeLimit) {

        if (dailyMessagesLeft === 0) {
          if (account >= 2) {
            Alert.alert(
              'Credit Deduction Alert',
              'You have reached the daily limit of free messages. Next, it will deduct 2 credits per 30 messages',
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Confirm', onPress: () => performChatDeduct() },
              ],
              { cancelable: false },
            );
            setDailyMessagesLeft(DAILY_FREE_MESSAGES);
          } else {
            Alert.alert(
              'InSufficient Credit Alert',
              `You have ${account} credits, but ${price} are required. Please add credits to proceed.`,
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Add Credits', onPress: () => handleTopup() },
              ],
              { cancelable: false },
            );
          }
        } else {
          if (docsId == undefined) {
            setDailyMessagesLeft(dailyMessagesLeft - 1);
          }
          // setDailyMessagesLeft(dailyMessagesLeft - 1);
        }
      }

      if (socket && socket.readyState === WebSocket.OPEN) {
        setShouldAutoScroll(true);
        const user_input = {
          message: message,
          docs_id: docsId,
        };

        const newMessage = {
          question: message,
          answer: '',
        };

        if (messages.length < 30) {
          setMessages(prevMessages => [...prevMessages, newMessage]);
          setNewMessage(prevMessages => [...prevMessages, newMessage]);
        }

        reStartChat();
        console.log('user_input:', user_input);

        if (messages.length < 30) {
          socket.send(JSON.stringify(user_input));
        }

        setUserInput('');
        scrollToBottom();
      }
    } else {
      console.log('check:', "limit reached");
      if (chatFreeLimit) {
        if (dailyMessagesLeft === 0) {
          Alert.alert(
            'Credit Deduction Alert',
            'You have reached the daily limit of free messages. Next, it will deduct 2 credits per 30 messages',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Confirm', onPress: () => performChatDeduct() },
            ],
            { cancelable: false },
          );
          // setDailyMessagesLeft(DAILY_FREE_MESSAGES);
        } else {
          setDailyMessagesLeft(dailyMessagesLeft - 1);
        }
      }
    }
  };

  // ----------------------------------------------------------------------------------------------------------------

  // Like Chat-------------------------------------------------------------------------------------------------------
  const handleLike = async (chatId: any, authToken: any) => {
    console.log('index:', chatId);
    console.log('messages:', messages);
    setShouldAutoScroll(false);
    // Create a copy of the current messages
    const updatedMessages = [...messages];

    // Update the like_dislike value for the specific message
    if (updatedMessages[chatId]) {
      updatedMessages[chatId].like_dislike = true;
    }

    // Update the state with the new messages array
    setMessages(updatedMessages);
  };
  // ------------------------------------------------------------------------------------------------------------------

  // Share A Message---------------------------------------------------------------------------------------------------
  const handleShare = (message: any) => {
    Share.share({
      message: message,
      url: 'https://expeditext.com/',
    });
  };
  // ------------------------------------------------------------------------------------------------------------------

  //Price Alert For Humanize Content-----------------------------------------------------------------------------------
  const handleHumanizeContent = (message: any, id: any) => {
    console.log('message:', message);
    if (price > account) {
      Alert.alert(
        'InSufficient Credit Alert',
        `You have ${account} credits, but ${humanizeContentPrice *
        Math.ceil(message.trim().split(/\s+/).length / 100)
        } are required. Please add credits to proceed.`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Add Credits', onPress: () => handleTopup() },
        ],
        { cancelable: false },
      );
    } else {
      Alert.alert(
        'Credit Deduction Alert',
        `Your document comprises ${message.trim().split(/\s+/).length
        } words. Deductions are calculated at ${humanizeContentPrice} credits per 100 words. Confirm to proceed with deductions as necessary`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Confirm', onPress: () => performHumanizeContent(message, id) },
        ],
        { cancelable: false },
      );
    }
  };
  // -------------------------------------------------------------------------------------------------------------------

  // Make Humanize Content----------------------------------------------------------------------------------------------
  const performHumanizeContent = async (message: any, id: any) => {
    setShouldAutoScroll(false);
    console.log('hello');
    console.log('reversedChat:', reversedChat);
    // console.log("params:",(reversedChat.length - 1) - chat_data_id)
    const params = {
      tools_type: 'chatting',
      content: message,
      total_word: message.trim().split(/\s+/).length,
      chat_id: user.user_id,
      chat_response_id: id,
    };

    if (reversedChat !== undefined) {
      params.chat_data_id = reversedChat.length - 1 - chat_data_id;
    }

    try {
      setHumanizeLoader((prev) => ({ ...prev, [id]: true }));
      const response: any = await dispatch(makeHumanizedContent(token, params));
      console.log('Humanized content successfully created:', response);

      if (id !== undefined) {
        setMessages((prevMessages: any) => {
          const updatedMessages = [...prevMessages];

          const updatedMessage = {
            ...updatedMessages[id],
            humanize_data: [
              ...(updatedMessages[id]?.humanize_data || []),
              {
                humanized_answer: response.data.humanized_answer,
                humanized_status: response.data.humanized_status,
              },
            ],
          };

          updatedMessages[id] = updatedMessage;
          return updatedMessages;
        });

        setNewMessage((prevMessages: any) => {
          const updatedMessages = [...prevMessages];

          const updatedMessage = {
            ...updatedMessages[id],
            humanize_data: [
              ...(updatedMessages[id]?.humanize_data || []),
              {
                humanized_answer: response.data.humanized_answer,
                humanized_status: response.data.humanized_status,
              },
            ],
          };

          updatedMessages[id] = updatedMessage;
          return updatedMessages;
        });
      }

      setHumanizeProcessing(true);
      ToastAndroid.showWithGravityAndOffset(
        'Content Humanized Successfully',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50
      );
    } catch (error) {
      console.error('Error in handleHumanizeContent:', error);
    } finally {
      setHumanizeLoader((prev) => ({ ...prev, [id]: false }));
    }

  };

  // -------------------------------------------------------------------------------------------------------------------

  // Humanize Content History-------------------------------------------------------------------------------------------
  const handleHumanizeContentHistory = async () => {
    try {
      if (newMessage.length !== 0) {
        await makeApiCall();
        setNewMessage([]);
      }
      console.log("tokens received:", token)
      const res = await dispatch(getAllHumanizedContentHistory(token));
      console.log('humanized content history:', res);
      navigation.navigate('Humanize', { humanizedContent: res });

      // navigation.navigate('HumanizedContentHistory', { humanizedContent:res });
    } catch (error: any) {
      console.error('Error:', error);
      if (error.response && error.response.status === 404) {
        navigation.navigate('Humanize', { humanizedContent: [] });
        ToastAndroid.showWithGravityAndOffset(
          error.response.data.error,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      }
    }
  };
  // --------------------------------------------------------------------------------------------------------------------

  const handleCopy = (message: string) => {
    console.log('message:', message);
    Clipboard.setString(message);
    ToastAndroid.show(
      'Text copied to clipboard successfully',
      ToastAndroid.SHORT,
    );
  };

  const selectSingleFile = async () => {
    setError(false);
    setErrorDetails(null);
    setFile(null);
    setImage({})
    setUriToUrl('');
    setTotalPageNumber(0);
    try {
      const allowedTypes = [
        DocumentPicker.types.images,
        DocumentPicker.types.pdf,
        // DocumentPicker.types.doc,
      ];

      setloading(true)

      const res: any = await DocumentPicker.pick({
        type: allowedTypes,
      });

      if (res[0].type === "image/png") {
        setImage(res[0])
      } else {
        setFile(res[0]);
      }
      setloading(false)

      // Check file size (size is in bytes, 50 MB = 50 * 1024 * 1024 bytes)
      const fileSizeInMB = res[0]?.size / (1024 * 1024);
      console.log('fileSize:', fileSizeInMB);
      console.log('res:', res);
      if (fileSizeInMB > 50) {
        Alert.alert(
          '',
          'The file size exceeds 50 MB. Please upload a smaller file.',
        );
        return; // Stop further processing
      }

      if (!res) return;

      if (res[0].size > 57671680) {
        Alert.alert('Please Upload less than 50MB');
        return;
      }
    } catch (err) {
      setloading(false)

    }
  };

  // Start of Use the custom hook ------------------------------------------------------------
  const { updatedUrl } = UseUriToUrl(file?.uri);

  useEffect(() => {
    setUriToUrl(updatedUrl);

    if (totalpageNumber > 50) {
      Alert.alert(
        'Page Limit Exceeded',
        'It should be less than or equal to 50 pages',
        [
          {
            text: 'Cancel',
            onPress: () => {
              console.log('CLicked');
              setFile(null);
              setUriToUrl('');
              setTotalPageNumber(0);
            },
          },
          {
            text: 'Upload New',
            onPress: () => {
              selectSingleFile();
            },
          },
        ],
        { cancelable: true },
      );
    }
    if (image && Object.keys(image).length > 0 && account < price) {
      console.log("nice")
      Alert.alert(
        'Insufficient Credit Alert',
        `You have ${account} credits, but ${price} are required. Please add credits to proceed.`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Add Credits', onPress: () => handleTopup() },
        ],
        { cancelable: false }
      );
      return;
    }

    console.log("files:", file)
    if (
      (file && totalpageNumber > 0 && totalpageNumber <= 50) ||
      (!file && image && image.type === "image/png")
    ) {
      const formData = new FormData();
      formData.append('files', file ? file : image);
      const payload = {
        formData: formData,
        token: token.access,
      };
      console.log("payload:", payload)

      setloading(true);

      const handleResponse = response => {
        setloading(false);
        if (response.status <= 201) {
          dispatch(walletBalance(token));
          dispatch(walletTransactionHistory(token));
          dispatch(getUploadedFilesList(token.access)).then((res) => {
            setUploadedFiles(res.data.data)
            setShowFileList(true)
            ToastAndroid.showWithGravityAndOffset(
              response.data.msg,
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50,
            );
          })

        } else if (response.response && response.response.status >= 400) {
          ToastAndroid.showWithGravityAndOffset(
            response.response.data.errors,
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
        }
      };

      const handleError = error => {
        console.log("error:", error)
        setloading(false);
        if (error.response && error.response.status === 401) {
          refreshToken()
            .then(() => {
              dispatch(uploadFile(payload))
                .then(handleResponse)
                .catch(uploadError => { });
            })
            .catch(refreshError => { });
        } else if (error.response && error.response.status === 402) {
          setloading(false);
          ToastAndroid.showWithGravityAndOffset(
            error?.response?.data?.msg,
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
          Alert.alert(
            'InSufficient Credit Alert',
            `You have ${account} credits, but ${price * totalpageNumber} are required. Please add credits to proceed.`,
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Add Credits', onPress: () => handleTopup() },
            ],
            { cancelable: false },
          );
          setTotalPageNumber(0)
        } else {
          ToastAndroid.showWithGravityAndOffset(
            'SomeThing went wrong! Please try again',
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
        }
      };

      dispatch(uploadFile(payload)).then(handleResponse).catch(handleError);
    }

    console.log('TotalPageNumber2:', totalpageNumber);
  }, [updatedUrl, totalpageNumber, image]);

  // End of Use the custom hook ------------------------------------------------------------

  const handleTopup = () => {
    navigation.navigate('TopUp', {});
  };

  const performSelectSingleFile = () => {
    Alert.alert(
      'Credit Deduction Alert',
      `${price} credits per page will be deducted. Please confirm to proceed.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Confirm', onPress: () => selectSingleFile() },
      ],
      { cancelable: false },
    );
  };

  const handleModalClose = () => {
    setShowFileList(false);
    setUserInput('');
  };

  const isCodeResponse = (response: string): boolean => {
    const codeKeywords = ['function', 'class', 'import', 'const', 'let', 'var'];
    const terminalSymbols = ['$'];

    if (codeKeywords.some(keyword => response.includes(keyword))) {
      return true;
    }

    if (terminalSymbols.some(symbol => response.includes(symbol))) {
      return true;
    }

    if (response.includes('\n  ') || response.includes('\n\t')) {
      return true;
    }

    return false;
  };

  const handleInputBlur = () => {
    setIsInputFocused(true);
  };

  const scrollToBottom = () => {
    if (flatListRef.current) {
      flatListRef.current.scrollToEnd({ animated: true });
    }

    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  };

  const handleSelectFile = (filename: string) => {
    setUserInput('');
    setSelectedUploadFile(filename);
    setFloat(true);
  };

  const handleProcessedFileText = id => {
    console.log('hello');
    const apiUrl = `${API_KEY}getfiles_res/by?docsid=${id}`;

    axios
      .get(apiUrl, {
        headers: {
          Authorization: `Bearer ${token.access}`,
        },
      })
      .then(response => {
        Clipboard.setString(response.data.serialized_data[0].result);
        ToastAndroid.show(
          'File response copied to clipboard!',
          ToastAndroid.SHORT,
        );
      })
      .catch(error => { });
  };

  const handleCloseFloatingBox = () => {
    Alert.alert(
      'File Chat',
      'Are you sure you want to close the file chat?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes',
          onPress: () => {
            setFloat(false);
            setDocsId(null);
          },
        },
      ],
      { cancelable: false },
    );
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        await dispatch(getUploadedFilesList(token.access)).then(res => {
          if (res.status <= 201) {
            setUploadedFiles(allChatUploadedFiles?.slice().reverse());
            ToastAndroid.showWithGravityAndOffset(
              res.data.msg,
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50,
            );
            setShowFileList(true);
          }
        });
      } catch (error: any) {
        if (error.response && error.response.status === 401) {
          try {
            await refreshToken().then(res => {
              dispatch(getUploadedFilesList(res.access)).then(res => {
                if (res.status <= 201) {
                  setUploadedFiles(allChatUploadedFiles?.slice().reverse());
                  ToastAndroid.showWithGravityAndOffset(
                    res.data.msg,
                    ToastAndroid.LONG,
                    ToastAndroid.BOTTOM,
                    25,
                    50,
                  );
                  setShowFileList(true);
                }
              });
            });
          } catch (refreshError) {
            console.log('Error refreshing token:', refreshError);
          }
        } else {
        }
      }
    };

    if (/^#$/.test(userInput)) {
      fetchData();
    }
  }, [userInput]);

  const FileListModal = ({ visible, files, onSelectFile, onClose }) => {
    return (
      <Modal visible={visible} animationType="slide" transparent={true}>
        <View style={ChatWindowStyle.modalContainer}>
          <BlurView
            style={ChatWindowStyle.blurView}
            blurType="dark"
            blurAmount={4}
          />
          <View
            style={
              darkMode === false
                ? ChatWindowStyle.modal
                : ChatWindowStyle.modalDark
            }>
            <View style={ChatWindowStyle.modalHeadingContainer}>
              <Text
                style={
                  darkMode === false
                    ? ChatWindowStyle.modalHeading
                    : ChatWindowStyle.modalHeadingDark
                }>
                Uploaded Files
              </Text>
              <TouchableOpacity onPress={() => handleModalClose(onClose)}>
                <Text>X</Text>
              </TouchableOpacity>
            </View>
            {/* User message */}
            <Text
              style={
                darkMode === false
                  ? ChatWindowStyle.userMessage
                  : ChatWindowStyle.userMessageDark
              }>
              Type # in the chat input box to access the file list.
            </Text>
            <FlatList
              data={files}
              keyExtractor={item => item._id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => {
                    onSelectFile(item);

                    onClose();
                    setDocsId(item._id);
                  }}>
                  <View style={ChatWindowStyle.fileCard}>
                    <View style={ChatWindowStyle.hashContainer}>
                      <Text style={ChatWindowStyle.hash}>#</Text>
                    </View>

                    <Text
                      style={
                        darkMode === false
                          ? ChatWindowStyle.modalFileText
                          : ChatWindowStyle.modalFileTextDark
                      }>
                      {item?.filename?.length > 30
                        ? item.filename.slice(0, 30) + '...'
                        : item.filename}
                    </Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    );
  };

  const handleHistory = async () => {
    if (isTyping) {
      ToastAndroid.showWithGravityAndOffset(
        'Please wait until the response is complete.',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
      return;
    }

    try {
      setloading(true);
      // Check if newMessage has content and make an API call if it does
      if (newMessage.length !== 0) {
        await makeApiCall();
        setNewMessage([]);
      }

      // Clear single chat history
      dispatch({ type: 'CLEAR_SINGLE_CHAT_HISTORY' });

      // Dispatch the action to get all chat history and wait for the response
      const response: any = await dispatch(
        getAllChatIdHistory(token, user.user_id),
      );

      console.log('newChatRes:', response);

      // Navigate to the History screen with the fetched chat data
      if (
        response &&
        response.data &&
        response.data.msg &&
        response.data.msg.length > 0
      ) {
        navigation.navigate('History', {
          setMessagesFunc: response.data.msg[0].chat_data,
        });
        setloading(false);
      } else {
        setloading(false);
        console.error('newChatError: Invalid response structure', response);
      }
    } catch (error: any) {
      setloading(false);
      console.error('newChatError:', error.message);
    }
  };

  const reStartChat = () => {
    if (messages.length >= 30) {
      Alert.alert(
        'Chat Limit Exceeded',
        'Please Start new Chat to continue',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Start New Chat', onPress: () => navigation.goBack() },
        ],
        { cancelable: false },
      );
      setIsTyping(false);
    }
  };

  const BoxCompo = ({ answer, humanize_data, status, time }) => {
    return (
      <View style={ChatWindowStyle.boxCompoContainer}>
        <Text style={ChatWindowStyle.answerContainer}>{answer}</Text>
        <View>
          {humanize_data && (
            <Text style={ChatWindowStyle.humanizeContainer}>
              {humanize_data[humanize_data.length - 1].humanized_answer}
            </Text>
          )}

          {humanize_data && (
            <View style={ChatWindowStyle.detailsContainer}>
              <View style={{ flexDirection: 'row' }}>
                <Text style={ChatWindowStyle.humanizeStatus}>Status: { }</Text>
                <Text
                  style={{
                    color:
                      humanize_data[humanize_data.length - 1]
                        .humanized_status == 'completed'
                        ? '#42ccb4'
                        : status == 'processing'
                          ? '#6376ff'
                          : 'red',
                    fontWeight: '600',
                  }}>
                  {humanize_data[humanize_data.length - 1].humanized_status}
                </Text>
              </View>
              <Text style={ChatWindowStyle.humanizeTime}>{time}</Text>
            </View>
          )}
        </View>
      </View>
    );
  };

  // const handleBackAction = useCallback(() => {
  //   console.log("handle")
  //   makeApiCall();
  //   navigation.goBack();
  //   ({ type: 'CLEAR_SINGLE_CHAT_HISTORY' });
  //   return true; // Prevents default back behavior
  // }, [navigation]);
  const handleBackAction = useCallback(async () => {
    console.log("handle");

    try {
      await makeApiCall(); // Wait for API call to finish
      console.log("API call finished");

      // Dispatch action only after API completes
      dispatch({ type: 'CLEAR_SINGLE_CHAT_HISTORY' });

      navigation.goBack();
    } catch (error) {
      console.error("Error in API call:", error);
    }

    return true; // Prevents default back behavior
  }, [navigation, makeApiCall, dispatch]);


  useFocusEffect(
    useCallback(() => {
      console.log("hi")
      const onBackPress = () => {
        handleBackAction();
        return true;
      };

      BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    }, [handleBackAction])
  );

  useEffect(() => {
    if (error === true && errorDetails?.message?.includes("Password required")) {
      console.log("error check:", error)
      Alert.alert(
        "Password-Protected PDF",
        "The PDF you uploaded is password-protected and cannot be processed. Please upload an unlocked PDF.",
        [{ text: "OK", style: "default" }]
      );
      setError(false);
    }
  }, [error, errorDetails]);

  return (
    <>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={
          darkMode === false
            ? ChatWindowStyle.container
            : ChatWindowStyle.containerDark
        }
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : -100}>
        {/* HEADING CONTAINER */}
        <View
          style={
            darkMode === false
              ? ChatWindowStyle.headingContainer
              : ChatWindowStyle.headingContainerDark
          }>
          <View style={ChatWindowStyle.headingContainerLeft}>
            <Icons
              name="arrow-left"
              color={darkMode == false ? '#000000' : '#ffffff'}
              onPress={() => {
                makeApiCall();
                navigation.goBack();
                ({ type: 'CLEAR_SINGLE_CHAT_HISTORY' });
              }}
            />
            <Image source={logo} style={ChatWindowStyle.logo} />
          </View>
          {chatFreeLimit && (
            <TouchableOpacity onPress={handleChatOpenModal}>
              <View style={ChatWindowStyle.messageLimitSection}>
                <Icons name="info-circle" color={darkMode ? "#fff" : "#1e1e1e"} />
                <Text style={[ChatWindowStyle.dailylimit, darkMode && { color: '#ffffff' }]}>
                  {dailyMessagesLeft}/30
                </Text>

              </View>
            </TouchableOpacity>
          )}

          <View style={ChatWindowStyle.headingContainerRight}>
            <Icon
              name="auto-awesome"
              color={darkMode ? '#ffffff' : '#000000'}
              onPress={() => {
                isAuth
                  ? handleHumanizeContentHistory()
                  : setIsModalVisible(true);
              }}
            // size={30}
            />
            <Icon
              name="manage-history"
              color={darkMode == false ? '#000000' : '#ffffff'}
              onPress={() => {
                isAuth ? handleHistory() : setIsModalVisible(true);
              }}
            />
          </View>
        </View>

        {/* CHAT CONTAINER */}
        <ScrollView
          // onScroll={handleScroll}
          ref={scrollViewRef}
          style={ChatWindowStyle.chatContainer}>
          {messages.length === 0 ? (
            <ChatIntroText />
          ) : (
            <View style={ChatWindowStyle.chat}>
              {messages.map((message, index) => (
                <View
                  onLayout={event => onItemLayout(event, message._id)}
                  key={index}>
                  <Text
                    style={
                      darkMode === false
                        ? ChatWindowStyle.messageBoxContainerReq
                        : ChatWindowStyle.messageBoxContainerReqDark
                    }>
                    {message?.question}
                  </Text>
                  {/* {message.answer ? (
                    <TouchableOpacity
                      onPress={() => handleToggleHumanizeAnswer(index)}
                      >
                      {message.humanized_answer !== '' ? (
                        <BoxCompo
                          answer={message.answer}
                          humanize_data={message.humanize_data}
                          status={
                            humanizeProcessing === false
                              ? 'Processing'
                              : 'Completed'
                          }
                          time={message.humanized_date}
                        />
                      ) : (
                        <Markdown>{message.answer}</Markdown>
                      )}
                    </TouchableOpacity>
                  ) : null} */}
                  {message?.answer ? (
                    <>
                      {message?.humanized_answer !== '' ? (
                        <BoxCompo
                          answer={message?.answer}
                          humanize_data={message?.humanize_data}
                          status={
                            humanizeProcessing === false ? 'Processing' : 'Completed'
                          }
                          time={message?.humanized_date}
                        />
                      ) : (
                        <Markdown>{message?.answer}</Markdown>
                      )}
                    </>
                  ) : null}


                  {message?.answer && (
                    <View style={ChatWindowStyle.messageActionsContainer}>
                      <View style={ChatWindowStyle.messageLimitSection}>
                        <View style={ChatWindowStyle.messageIcon}></View>
                        <Text
                          style={
                            darkMode === false
                              ? ChatWindowStyle.limitText
                              : ChatWindowStyle.limitTextDark
                          }>
                          {index + 1}/30
                        </Text>
                      </View>
                      <TouchableOpacity
                        style={ChatWindowStyle.messageActions}
                        onPress={() =>
                          isAuth
                            ? handleLike(index, token.access)
                            : setIsModalVisible(true)
                        }>
                        <Icons
                          name="thumbs-up"
                          color={
                            message.like_dislike
                              ? '#0082fc'
                              : darkMode == false
                                ? '#d3d3d3'
                                : '#ffffff'
                          }
                          size={15}
                        />
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={ChatWindowStyle.messageActions}
                        onPress={() => {
                          if (isAuth) {
                            if (!isTyping) {
                              handleRegenerate(message.question, index);
                            }
                          } else {
                            setIsModalVisible(true);
                          }
                        }}
                      >
                        <Icons
                          name="refresh"
                          // type="font-awesome"
                          color={darkMode == false ? '#d3d3d3' : '#ffffff'}
                          size={15}
                        />
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={ChatWindowStyle.messageActions}
                        onPress={() => handleCopy(message.answer)}>
                        <Icons
                          name="copy"
                          // type="font-awesome"
                          color={darkMode == false ? '#d3d3d3' : '#ffffff'}
                          size={15}
                        />
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={ChatWindowStyle.messageActions}
                        onPress={() => handleShare(message.answer)}>
                        <Icons
                          name="share"
                          // type="font-awesome"
                          color={darkMode == false ? '#d3d3d3' : '#ffffff'}
                          size={15}
                        />
                      </TouchableOpacity>

                      {/* Humanize Container */}
                      {!isTyping && (
                        <TouchableOpacity
                          style={ChatWindowStyle.messageActions}
                          onPress={() =>
                            isAuth
                              ? handleHumanizeContent(message.answer, index)
                              : setIsModalVisible(true)
                          }
                          disabled={humanizeLoader[index]}
                        >
                          {humanizeLoader[index] ? (
                            <ActivityIndicator size="small" color="#0000ff" />
                          ) : (
                            <Image
                              style={{
                                width: responsiveWidth(5),
                                height: responsiveHeight(2),
                              }}
                              source={humanizeIcon}
                            />
                          )}
                        </TouchableOpacity>
                      )}
                    </View>
                  )}
                </View>
              ))}
            </View>
          )}
        </ScrollView>

        {/* INPUT BOX CONTAINER */}
        <View style={ChatWindowStyle.inputBoxContainer}>
          {float && (
            <View style={ChatWindowStyle.floatingBox}>
              <Text style={ChatWindowStyle.selectedFileName}>
                {selectedUploadFile.filename?.slice(0, 30)}
              </Text>
              <View style={ChatWindowStyle.selectedFileNameActions}>
                <TouchableOpacity
                  style={ChatWindowStyle.closeFloat}
                  onPress={() =>
                    handleProcessedFileText(selectedUploadFile._id)
                  }>
                  {/* Call the function */}
                  <Icons
                    name="copy"
                    color={darkMode == false ? '#d3d3d3' : '#1e1e1e'}
                    size={15}
                  />
                </TouchableOpacity>
                <Text
                  onPress={() =>
                    navigation.navigate('PdfPreviewer', {
                      blobUrl: selectedUploadFile.blob_url,
                    })
                  }
                  style={ChatWindowStyle.preview}>
                  View
                </Text>
                <Text
                  onPress={handleCloseFloatingBox}
                  style={ChatWindowStyle.closeFloat}>
                  x
                </Text>
              </View>
            </View>
          )}
          <View
            style={
              darkMode === false
                ? isInputFocused == true
                  ? ChatWindowStyle.inputBoxInnerFocused
                  : ChatWindowStyle.inputBoxInner
                : isInputFocused == true
                  ? ChatWindowStyle.inputBoxInnerFocusedDark
                  : ChatWindowStyle.inputBoxInnerDark
            }>
            <TouchableOpacity
              style={ChatWindowStyle.uploadFileButton}
              onPress={
                isAuth ? performSelectSingleFile : () => setIsModalVisible(true)
              }>
              <Icons
                name="upload"
                color={darkMode == false ? 'grey' : '#1e1e1e'}
              />
            </TouchableOpacity>
            <TextInput
              style={
                darkMode === false
                  ? isInputFocused
                    ? ChatWindowStyle.inputBoxFocused
                    : ChatWindowStyle.inputBox
                  : isInputFocused
                    ? ChatWindowStyle.inputBoxFocusedDark
                    : ChatWindowStyle.inputBoxDark
              }
              placeholder="Ask me anything..."
              placeholderTextColor={darkMode == false ? '#1e1e1e' : '#fff'}
              value={userInput}
              onBlur={handleInputBlur}
              onChangeText={text => {
                if (!isTyping) {
                  if (messages.length < 30) {
                    setUserInput(text);
                  } else {
                    reStartChat();
                  }
                }
              }}
              multiline
              editable={!isTyping}
              numberOfLines={Math.min(
                Math.max(Math.ceil(userInput.length / 40), 3),
                10,
              )}
            />
            <TouchableOpacity
              style={
                !isTyping
                  ? ChatWindowStyle.sendButton
                  : ChatWindowStyle.sendButtonDisabled
              }
              onPress={userInput !== '' ? sendMessage : null}
              disabled={isTyping}
            >
              <Icons
                name="send"
                color={darkMode == false ? '#ffffff' : '#1e1e1e'}
              />
            </TouchableOpacity>
          </View>
        </View>
        <DisclaimerText color="#1e1e1e" />
        <FileListModal
          visible={showFileList}
          files={[...uploadedFiles].reverse()}
          onSelectFile={handleSelectFile}
          onClose={() => setShowFileList(false)}
        />

        {showDownArrow && (
          <TouchableOpacity
            style={ChatWindowStyle.scrollArrow}
            onPress={scrollToBottom}>
            <Icons name="arrow-down" color="#ffffff" />
          </TouchableOpacity>
        )}
        {loading && <SpinnerCompo isVisible={loading} />}
      </KeyboardAvoidingView>
      <LoginModal
        visible={isModalVisible}
        onClose={handleCloseModal}
        heading="Thanks for trying SpeedyChat"
        desc="Log in or sign up to access your chat history, file chat, and more"
      />
      {/* Modal for showing chat usage information */}
      <Modal
        visible={chatModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={handleChatCloseModal}
      >
        <View style={ChatWindowStyle.modalBackground}>
          <View style={ChatWindowStyle.modalContent}>
            <Text style={ChatWindowStyle.modalText}>
              You have used {dailyMessagesLeft} out of your daily 30-message limit.
            </Text>
            <Text style={ChatWindowStyle.modalText}>
              Once you reach the 30-message limit, you’ll have the option to increase your limit by 30 more messages for 2 credits.
            </Text>
            <View style={{ width: 90 }}>
              <Button text="Okay" onPress={handleChatCloseModal} />
            </View>
          </View>
        </View>

      </Modal>
      <View style={{ backfaceVisibility: 'hidden' }}>
        <Pdf
          trustAllCerts={false}
          source={{ uri: updatedUrl }}
          onLoadComplete={(numberOfPages, filePath) => {
            console.log('sourav:', numberOfPages);
            // setLoading(false);
            setTotalPageNumber(numberOfPages);
          }}
          onLoadProgress={percent => {
            setloading(true);
          }}
          onError={error => {
            // console.log('Check error:', error);
            setError(true);
            setErrorDetails(error);
            setloading(false);
          }}
          style={{
            width: responsiveWidth(20),
            height: responsiveHeight(12),
            borderRadius: 5,
            marginTop: 1,
            position: 'absolute',
            zIndex: -1
          }}
        />
      </View>
    </>
  );
};
