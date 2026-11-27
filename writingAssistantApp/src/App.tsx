import React, { Suspense, useEffect, useRef, useState } from 'react';

// Third-party libraries
import { Appearance, BackHandler, Linking, NativeModules } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import SplashScreen from 'react-native-splash-screen';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import analytics from '@react-native-firebase/analytics';

const navigationRef = React.createRef();

// Function to track screen views in Firebase Analytics
const trackScreenView = async (currentRouteName: string) => {
  try {
    const res = await analytics().logScreenView({
      screen_name: currentRouteName,
      screen_class: currentRouteName,
    });
  } catch (error) {
    console.error('Error tracking screen view:', error);
  }
};

// Screens & Components
import {
  CompleteProfile,
  AppSkeletonPlaceholder,
  Main,
  Login,
  About,
  Language,
  Security,
  HelpCenter,
  ResetPassword,
  PersonalInfo,
  PrivacyPolicy,
  OtpCodeVerification,
  Wallet,
  TopUp,
  Referral,
  ContactUs,
  ChatWindow,
  Account,
  PPTGenerator,
  Summarizer,
  ResumeBuilder,
  ScannedToText,
  ScannedToNative,
  ChangePassword,
  FeedBackAndDelete,
  Scanner,
  Rewards,
  Output,
  Form,
  History,
  PdfPreviewer,
  UploadFile,
  DownloadFile,
  AllFiles,
  Previewer,
  MergePdf,
  TextEditor,
  SplitPdf,
  DownloadMultiFiles,
  Foregroundhnadler,
  OfferDetails,
  OpenWithPreviewer,
  requestUserPermission,
} from './assets/RoutesAll';
import { RootStackParamList } from './app/interface/RootStackParamList.interface';
import { toggleDarkMode } from './app/redux/appReducer/action';
import { CreateNewPassword } from './app/pages/resetPassword/createNewPassword/CreateNewPassword';
import { Humanize } from './app/pages/chatWindow/humanizeList/Humanize';
import Undetectable from './app/pages/tools/paidTools/undetectableSeo/Undetectable';
import HumanizeContent from './app/pages/tools/paidTools/humanizeContent/HumanizeContent';
import PaymentPage from './app/pages/account/wallet/topUp/paymentPage/PaymentPage';
import { PaymentInformation } from './app/pages/account/wallet/paymentInformation/PaymentInformation';
import SingleArticle from './app/pages/explore/SingleArticle';
import BookmarkArticle from './app/pages/explore/BookmarkArticle';
import Explore from './app/pages/explore/Explore';
import messaging from '@react-native-firebase/messaging';
import {
  adDetails,
  getAllMessage,
  getFreeToken,
} from './app/redux/authReducer/action';
import { Dispatch } from 'redux';
import { NewLoader } from './app/components/molecules/AppSkeletonPlaceholder/NewLoader';
import axios from 'axios';
import DeviceInfo from 'react-native-device-info';
import config from '../config/index';
import { DraftManagerView } from './app/pages/tools/paidTools/pptDraft/DraftManagerView';
const API_KEY = config.REACT_APP_API_BASE_URL;
const ENV_TYPE = config.ENV_TYPE;
// Navigation Stack
const Stack = createNativeStackNavigator<RootStackParamList>();

 const App = () => {
  const { isAuth, token } = useSelector(
    (store: any) => store.AuthReducer,
  );
  const [openWith, setOpenWith] = useState<boolean | null>(null);
  const [uriToUrl, setUriToUrl] = useState<string>('');
  const [fileName, setFileName] = useState<string | undefined>('');
  const [deviceDetails, setDeviceDetails] = useState(null);
  const [fcmToken, setFcmToken] = useState(null);

  useEffect(() => {
    const fetchFreeToken = async () => {
      try {
        const tokenResponse = await dispatch(getFreeToken(ENV_TYPE));
        const tokenData = tokenResponse?.data?.data?.[0];
        // Construct the freeToken string from the response
        const freeToken = tokenData
          ? `${tokenData.tt}${tokenData.msg}${tokenData.tool_name}${tokenData.status}${tokenData.ct}${tokenData.wd}`
          : ''; // Fallback to empty string if data is not available

        // Proceed only if freeToken is not empty
        if (freeToken) {
          await dispatch(getAllMessage(isAuth ? token.access : freeToken));
          await dispatch(
            adDetails(
              isAuth ? token.access : freeToken,
              'india',
              'home_slider',
            ),
          );
        } else {
          console.error('Invalid freeToken');
        }
      } catch (error) {
        console.error('RabiError fetching token or messages:', error);
      }
    };
    fetchFreeToken();
  }, []);

  // extract the device details
  const fetchDeviceDetails = async () => {
    try {
      const deviceId = await DeviceInfo.getUniqueId();
      const appVersion = await DeviceInfo.getVersion();
      const deviceName = await DeviceInfo.getDeviceName();
      const deviceType = DeviceInfo.getSystemName();
      const iosVersion = DeviceInfo.getSystemVersion();
      setDeviceDetails({
        deviceId,
        app_version: appVersion,
        device_name: deviceName,
        device_type: deviceType.toLowerCase(),
        ios_version: iosVersion,
      });
    } catch (error) {
      console.error('Error fetching device details:', error);
    }
  };

  // extract the fcm token
  const getFcmtokens = async () => {
    try {
      const fcmTokenNew: any = await messaging().getToken();
      if (fcmTokenNew) {
        setFcmToken(fcmTokenNew);
      }
    } catch (error) {
      console.error('Error fetching FCM token:', error);
    }
  };

  // Register device
  const registerDevice = async () => {
    if (!deviceDetails || !fcmToken) {
      return;
    }

    try {
      const payload = {
        fcm_token: fcmToken,
        device_id: deviceDetails?.deviceId,
        app_version: deviceDetails?.app_version,
        device_name: deviceDetails?.device_name,
        device_type: deviceDetails?.device_type,
        ios_version: deviceDetails.ios_version,
      };

      // Wait for the token to be generated
      const tokenResponse = await dispatch(getFreeToken(ENV_TYPE));
      const tokenData = tokenResponse?.data?.data?.[0];

      // Construct the freeToken string from the response
      const freeToken1 = tokenData
        ? `${tokenData.tt}${tokenData.msg}${tokenData.tool_name}${tokenData.status}${tokenData.ct}${tokenData.wd}`
        : ''; // Fallback to empty string if data is not available

      if (!freeToken1) {
        console.error('Failed to generate free token. Aborting device registration.');
        return;
      }

      // Make the API call after the token is ready
      const response = await axios.post(
        `${API_KEY}device/registration/`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${freeToken1}`,
          },
        },
      );

    } catch (error) {
      console.error('Error posting device registration:', error);
    }
  };

  useEffect(() => {
    const initializeApp = async () => {
      await fetchDeviceDetails();
      await getFcmtokens();
    };

    initializeApp();
  }, []);
  // Register device once all details are available
  useEffect(() => {
    if (deviceDetails && fcmToken) {
      registerDevice();
    }
  }, [deviceDetails, fcmToken]);




  useEffect(() => {
    // Handle foreground message
    const unsubscribe = messaging().onMessage(async remoteMessage => {
    });

    // Handle app opened from notification when backgrounded
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log(
        'Notification caused app to open from background state:',
        remoteMessage.notification,
      );
    });

    return unsubscribe;
  }, []);

  // DARK MODE
  // const dispatch = useDispatch();
  const [initialRoute, setInitialRoute] = useState<string | null>(null);
  const dispatch: Dispatch<any> = useDispatch();
  const colorScheme = Appearance.getColorScheme();
  const phoneDarkMode = colorScheme === 'dark';

  // Handle dark mode toggle
  useEffect(() => {
    const { WidgetTextModule } = NativeModules;

    if (WidgetTextModule) {
      WidgetTextModule?.getText((text: any) => {
        if (text !== 'Chat') {
          setInitialRoute(text);
        }
      });
    }

    dispatch(toggleDarkMode(phoneDarkMode));
  }, [phoneDarkMode]);

  // Handle initial deep linking
  useEffect(() => {
    requestUserPermission();
    // NotificationServices();
    const handleInitialDeepLink = async () => {
      const url = await Linking.getInitialURL();
      if (url) {
        handleDeepLink({ url });
        setInitialRoute('OpenWithPreviewer');
      } else {
        setOpenWith(false);
        setInitialRoute('Main');
      }
    };

    handleInitialDeepLink();
    Linking.addEventListener('url', handleDeepLink);
    SplashScreen.hide();

    return () => {
      Linking.removeEventListener('url', handleDeepLink);
    };
  }, []);

  // Back handler when openWith is active
  useEffect(() => {
    const backAction = () => {
      const currentRoute = navigationRef.current?.getCurrentRoute()?.name;

      // Check if the current screen is 'OpenWithPreviewer'
      if (
        currentRoute === 'OpenWithPreviewer' ||
        currentRoute === 'UndetectableSeo' ||
        currentRoute === 'HumanizeContent' ||
        currentRoute === 'Summarizer' ||
        currentRoute === 'PPTGenerator' ||
        currentRoute === 'ScannedToText' ||
        currentRoute === 'ScannedToNative' ||
        currentRoute === 'ChatWindow'
      ) {
        setOpenWith(false);
        navigationRef.current?.reset({
          index: 0,
          routes: [{ name: 'Main' }],
        });

        return true;
      }

      // Allow the default back action if it's not 'OpenWithPreviewer'
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => {
      backHandler.remove(); // Cleanup the event listener
    };
  }, []);

  const handleDeepLink = ({ url }: { url: string }) => {

    if (url) {
      setUriToUrl(url);
      setOpenWith(true);
      const name = url.split('/').pop();
      setFileName(name || '');

      // Explicitly navigate to OpenWithPreviewer
      navigationRef.current?.navigate('OpenWithPreviewer', { pdfUrl: url, fileName: name });
    }
  };


  const routeNameRef = useRef();

  if (initialRoute === null) {
    return <NewLoader />; // Show a loading state while determining the initial rou
  }

  return (
    <NavigationContainer
      ref={navigationRef}
      onReady={() => {
        routeNameRef.current = navigationRef.current.getCurrentRoute().name;
        console.log(
          'Navigation is ready. Initial route:',
          routeNameRef.current,
        );
      }}
      onStateChange={async () => {
        const previousRouteName = routeNameRef.current;
        const currentRouteName = navigationRef.current.getCurrentRoute().name;

        if (previousRouteName !== currentRouteName) {
          routeNameRef.current = currentRouteName; // Update the route reference
          await trackScreenView(currentRouteName); // Track the screen view
        }
      }}>
      {/* <Foregroundhnadler /> */}
      <Stack.Navigator initialRouteName={initialRoute}>
        <Stack.Screen
          name="Main"
          options={{ title: 'Main', headerShown: false }}>
          {() => (
            <Suspense fallback={<NewLoader />}>
              <Main />
            </Suspense>
          )}
        </Stack.Screen>

        <Stack.Screen
          name="OpenWithPreviewer"
          options={{ title: 'Preview File', headerShown: false }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <OpenWithPreviewer pdfUrl={uriToUrl} fileName={fileName} />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="Summarizer"
          options={{
            title: 'Summarizer',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <Summarizer />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="PPTGenerator"
          options={{
            title: 'PPT Generator',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <PPTGenerator />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="HumanizeContent"
          options={{
            title: 'HumanizeContent',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <HumanizeContent />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="UndetectableSeo"
          options={{
            title: 'UndetectableSeo',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <Undetectable />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="ScannedToText"
          options={{
            title: 'Image to Text',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <ScannedToText />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="ScannedToNative"
          options={{
            title: 'Scanned To Native',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <ScannedToNative />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="AllFiles"
          component={AllFiles}
          options={{
            title: 'All Files',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="DraftManagerView"
          component={DraftManagerView}
          options={{
            title: 'DraftManagerView',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="ChatWindow"
          component={ChatWindow}
          options={{
            title: 'Chat Window',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="History"
          component={History}
          options={{
            title: 'History',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Humanize"
          component={Humanize}
          options={{
            title: 'Humanize',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="BookmarkArticle"
          component={BookmarkArticle}
          options={{
            title: 'BookmarkArticle',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Account"
          options={{
            title: 'Account',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <Account />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="PersonalInfo"
          options={{
            title: 'Personal Info',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <PersonalInfo />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="Security"
          options={{
            title: 'Security',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <Security />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="Language"
          options={{
            title: 'Language',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <Language />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="HelpCenter"
          options={{
            title: 'Help Center',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <HelpCenter />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="ContactUs"
          options={{
            title: 'Contact Us',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <ContactUs />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="PrivacyPolicy"
          options={{
            title: 'Privacy Polciy',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <PrivacyPolicy />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="About"
          options={{
            title: 'About',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <About />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="Form"
          component={Form}
          options={{
            title: 'Form',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Wallet"
          options={{
            title: 'Wallet',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <Wallet />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="TopUp"
          options={{
            title: 'Top Up',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <TopUp />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="Rewards"
          options={{
            title: 'Rewards',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <Rewards />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="OfferDetails"
          component={OfferDetails}
          options={{
            title: 'OfferDetails',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="PaymentPage"
          component={PaymentPage}
          options={{
            title: 'PaymentPage',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="PaymentInformation"
          component={PaymentInformation}
          options={{
            title: 'PaymentInformation',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Output"
          component={Output}
          options={{
            title: 'Output',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Referral"
          options={{
            title: 'Referral',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <Referral />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="ChangePassword"
          options={{
            title: 'ChangePassword',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <ChangePassword />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="FeedBackAndDelete"
          options={{
            title: 'FeedBackAndDelete Page',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <FeedBackAndDelete />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="Scanner"
          options={{
            title: 'Scanner Page',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <Scanner />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="SingleArticle"
          component={SingleArticle}
          options={{
            title: 'SingleArticle',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Previewer"
          component={Previewer}
          options={{
            title: 'Previewer',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="UploadFile"
          component={UploadFile}
          options={{
            title: 'Upload File',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="MergePdf"
          component={MergePdf}
          options={{
            title: 'Merge Pdf',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="SplitPdf"
          component={SplitPdf}
          options={{
            title: 'PDF Splitter',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="TextEditor"
          component={TextEditor}
          options={{
            title: 'Text Editor',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="DownloadFile"
          component={DownloadFile}
          options={{
            title: 'Upload File',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="DownloadMultiFiles"
          component={DownloadMultiFiles}
          options={{
            title: 'Upload File',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="PdfPreviewer"
          component={PdfPreviewer}
          options={{
            title: 'PDF Peviewer',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Discover"
          component={Explore}
          options={{
            title: 'Discover',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="CompleteProfile"
          component={CompleteProfile}
          options={{
            title: 'CompleteProfile Page',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Login"
          options={{
            title: 'Login Page',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <Login />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="ResetPassword"
          options={{
            title: 'Reset Password',
            headerShown: false,
          }}>
          {() => (
            <Suspense fallback={<AppSkeletonPlaceholder />}>
              <ResetPassword />
            </Suspense>
          )}
        </Stack.Screen>
        <Stack.Screen
          name="OtpCodeVerification"
          component={OtpCodeVerification}
          options={{
            title: 'OtpCodeVerification Page',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="CreateNewPassword"
          component={CreateNewPassword}
          options={{
            title: 'CreateNewPassword Page',
            headerShown: false,
          }}
        />
      </Stack.Navigator>

    </NavigationContainer>
  );
};

export default App;
