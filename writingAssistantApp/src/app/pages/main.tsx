import {
  View,
  Text,
  NativeModules,
  AppState,
  ActivityIndicator,
  DeviceEventEmitter,
  BackHandler
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import {
  BottomNavigation,
  RootStackParamList,
} from '../navigations/BottomNavigation';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import dynamicLinks, { FirebaseDynamicLinksTypes } from '@react-native-firebase/dynamic-links';
import { AppSkeletonPlaceholder, requestUserPermission } from '../../assets/RoutesAll';
import messaging from '@react-native-firebase/messaging';
import axios from 'axios';
import config from '../../../config/index';
import { useDispatch, useSelector } from 'react-redux';
import notifee, { AndroidImportance } from '@notifee/react-native';
import {
  isValidToken,
  jwtDecode,
  setLocal,
  tokenExpired,
} from '../components/atoms/validatetoken/ValidateToken';
import useRefreshToken from '../components/atoms/handleRefreshToken/useRefreshToken';
import { getAllMessage, getFreeToken } from '../redux/authReducer/action';
import LoginModal from '../components/molecules/loginModal/LoginModal';
import { Dispatch } from 'redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NewLoader } from '../components/molecules/AppSkeletonPlaceholder/NewLoader';

const API_KEY = config.REACT_APP_API_BASE_URL;

export const Main = () => {
  const { isAuth, token, freeToken, allMessage } = useSelector((store: any) => store.AuthReducer);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [initialLink, setInitialLink] = useState<string | null>(null);
  const [notificationData, setNotificationData] = useState(null);
  const [notificationTapped, setNotificationTapped] = useState(false);
  const [articleData, setArticleData] = useState(null);
  const [widgetRoute, setWidgetRoute] = useState('Main');
  const [visitCount, setVisitCount] = useState(0);
  const refreshToken = useRefreshToken();
  const dispatch: Dispatch<any> = useDispatch();
  const [isModalVisible, setIsModalVisible] = useState(false);


  const handleCloseModal = () => {
    setIsModalVisible(false); // This will hide the modal
  };

  useEffect(() => {
    if (isAuth) {
      checkUserSession();
    }
  }, []);

  useEffect(() => {
    const listener = DeviceEventEmitter.addListener('navigateToRoute', (params) => {
      const { route, articleId } = params;
      console.log("Navigating to route:", route, "with articleId:", articleId);
      fetchSingleArticle(articleId, route);
    });

    // Cleanup the listener when the component unmounts
    return () => {
      listener.remove();
    };
  }, [navigation]);

  // Override back button behavior
  // useEffect(() => {
  //   const handleBackPress = () => {
  //     BackHandler.exitApp(); // Exit the app
  //     return true; // Prevent the default back action
  //   };

  //   BackHandler.addEventListener('hardwareBackPress', handleBackPress);

  //   return () => {
  //     BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
  //   };
  // }, []);


  const checkUserSession = useCallback(async () => {
    console.log('userSession', token);
    const isValid = isValidToken(token.access);
    console.log('isValid', isValid);
    const decodedToken = jwtDecode(token.access);
    console.log('decodedToken', decodedToken);
    try {
      const accessToken = token?.access;
      const refreshToken = token?.refresh;
      if (refreshToken && accessToken && isValidToken(accessToken)) {
        setLocal(accessToken, refreshToken);
      } else if (!isValid) {
        tokenExpired(decodedToken?.exp, refreshToken)
      }
    } catch (error) {
      console.error(error);
    }
  }, []);

  const fetchArticleWithToken = async (articleId: any, token: string) => {
    return axios.get(
      `${API_KEY}get/aishorts/news/by/id/?news_id=${articleId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
  };
  console.log("freeTokessssn", freeToken)
  
  const fetchSingleArticle = async (articleId: any, route: any) => {
    console.log("fetchSingleArticle:", articleId, route);
    try {
      let response = await fetchArticleWithToken(articleId, isAuth ? token.access : freeToken);
      navigation.navigate(route, { data: response.data.data });
      setArticleData(response.data.data);
      setNotificationData(null);
      setNotificationTapped(false);
    } catch (error: any) {
      if (error.response) {
        console.error('Error response:', error.response.status, error.response.data);
        if (error.response.status === 401) {
          try {
            const newToken = await refreshToken();
            const response = await fetchArticleWithToken(articleId, isAuth ? newToken.access : freeToken);
            console.log('individualresponse after refresh:', response);

            // Navigate to the route and pass the article data
            navigation.navigate(route, { data: response.data.data });
            setArticleData(response.data.data);
            setNotificationData(null);
            setNotificationTapped(false);
          } catch (refreshError) {
            console.error('Error refreshing token:', refreshError);
          }
        } else if (error.response.status === 400) {
          console.error('Bad Request: Check your API request data or headers.');
        }
      } else {
        console.error('Error fetching article data:', error);
      }
    }
  };

  useEffect(() => {
    // Request user permission for notifications (if needed)
    requestUserPermission();
    // Handle notifications when the app is opened from a closed state
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        console.log('getInitialNotification:', remoteMessage);
        if (remoteMessage) {
          setNotificationData(remoteMessage.data);
          setNotificationTapped(true);
        }
      });

    // Handle notification taps when the app is in the background
    const unsubscribeOnOpenedApp = messaging().onNotificationOpenedApp(remoteMessage => {
      setNotificationTapped(true);
    });

    // Handle foreground notifications
    const unsubscribeOnMessage = messaging().onMessage(async remoteMessage => {
      setNotificationTapped(true);
    });

    // Cleanup listeners on unmount
    return () => {
      unsubscribeOnOpenedApp();
      unsubscribeOnMessage();
    };
  }, []);

  useEffect(() => {
    const handleNotification = async () => {
      if (notificationTapped && notificationData) {
        const { route, articleId } = notificationData;

        if (route === 'SingleArticle' && articleId) {
          try {
            await fetchSingleArticle(articleId, route);
          } catch (error) {
            console.error('navigationError:', error);
          }
        }
      }
    };

    handleNotification();
  }, [notificationTapped, notificationData, articleData, navigation]);

  const handleDynamicLinks = (link: FirebaseDynamicLinksTypes.DynamicLink) => {
    if (link.url) {
      let DeepScreen = link.url.split('=').pop();
      console.log('productId:', DeepScreen);
      navigation.navigate(DeepScreen);
    }
  };

  const handleInitialLink = async () => {
    try {
      const initialLink = await dynamicLinks().getInitialLink();
      if (initialLink && initialLink.url) {
        let DeepScreen = initialLink.url.split('=').pop();
        console.log('Initial productId:', DeepScreen);
        navigation.navigate(DeepScreen);
      }
    } catch (error) {
      console.error('Error handling initial link:', error);
    }
  };

  useEffect(() => {
    handleInitialLink();

    const unsubscribe = dynamicLinks().onLink(handleDynamicLinks);
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const appStateChangeHandler = nextAppState => {
      if (nextAppState === 'active') {
        handleInitialLink();
      }
    };

    AppState.addEventListener('change', appStateChangeHandler);
    return () => AppState.removeEventListener('change', appStateChangeHandler);
  }, []);

  useEffect(() => {
    const checkVisits = async () => {
      try {
        // Get the visit count from AsyncStorage
        const visitCount = await AsyncStorage.getItem('loginVisitCount');

        if (visitCount === null) {
          // First visit: Set the visit count and show the modal
          await AsyncStorage.setItem('loginVisitCount', '1');
          setIsModalVisible(!isAuth); // Show modal only if user is not authenticated
        } else {
          // Convert visit count to an integer
          const count = parseInt(visitCount, 10);

          if (count < 2 && !isAuth) {
            setIsModalVisible(true); // Show modal only for the first time when not logged in
          }

          // Increment the visit count and store it back
          await AsyncStorage.setItem('loginVisitCount', (count + 1).toString());
        }
      } catch (error) {
        console.error('Error checking login visits:', error);
      }
    };

    checkVisits();
  }, [isAuth]);

  return (
    <>
      {allMessage.length != 0 ? (
        <>
          <BottomNavigation />
          <LoginModal
            visible={isModalVisible}
            onClose={handleCloseModal}
            heading="Login to continue"
            desc="Log in or sign up to access premium tools, file chat, AI Assistant, and more"
          />
        </>
      ) : (
        <NewLoader />
      )}
    </>
  );
};
