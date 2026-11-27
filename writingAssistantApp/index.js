import React, {useEffect, useState} from 'react';
import {AppRegistry, Modal, PermissionsAndroid, View} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import App from './src/App';
import ServerDown from './src/app/components/molecules/serverDown/ServerDown';
import AppUpdate from './src/app/components/molecules/appUpdate/AppUpdate';
import NoInternet from './src/app/components/molecules/serverDown/NoInternet';
import {name as appName} from './app.json';
import {Provider, useDispatch, useSelector} from 'react-redux';
import {persistor, store} from './src/app/redux/store';
import {PersistGate} from 'redux-persist/integration/react';
import axios from 'axios';
import DeviceInfo from 'react-native-device-info';
import appsFlyer from 'react-native-appsflyer';
import usePhonePe from './src/app/hooks/usePhonePe';
import messaging from '@react-native-firebase/messaging';
import {getFreeToken} from './src/app/redux/authReducer/action';

import config from './config/index';
const API_KEY = config.REACT_APP_API_BASE_URL;



const AppRedux = () => {
  const [permissionsGranted, setPermissionsGranted] = useState(false);
  const [serverUp, setServerUp] = useState(true);
  const [isConnected, setIsConnected] = useState(true);
  const [currentVersion, setCurrentVersion] = useState('');
  const [updatedVersion, setUpdatedVersion] = useState('');
  const [updateMessage, setUpdateMessage] = useState('');
  const [updateRequire, setUpdateRequire] = useState(false);
  const [forceUpdate,setForceUpdate] = useState(false);
  
  appsFlyer.initSdk(
    {
      devKey: 't34m2TT5UYq6cjy33oXcFm',
      isDebug: false,
      appId: 'com.writingassistantapp',
      onInstallConversionDataListener: true,
      onDeepLinkListener: true,
      timeToWaitForATTUserAuthorization: 10,
    },
    result => {},
    error => {},
  );


  const getUpdatedVersion = async () => {
    try {
      const response = await axios.get(`${API_KEY}get/app/version/`);
      setUpdatedVersion(response.data.data[0].version);
      setUpdateMessage(response.data.data[0].message);
      setForceUpdate(response.data.data[0].androidForceUpdate);
      // setUpdateRequire(updatedVersion !== currentVersion);
    } catch (error) {}
  };

  useEffect(() => {
    // getVersion();
    setCurrentVersion(DeviceInfo.getVersion());
    getUpdatedVersion();
    usePhonePe();
  }, []);

  useEffect(() => {
    if (currentVersion && updatedVersion) {
      setUpdateRequire(updatedVersion !== currentVersion);
    }
  }, [updatedVersion, currentVersion]);

  useEffect(() => {
    checkPermissions();

    // Subscribe to network state changes
    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected) {
        checkServerStatus();
      }
      setIsConnected(state.isConnected);
    });

    // Cleanup function
    return () => unsubscribe();
  }, []);

  const checkPermissions = async () => {
    try {
      const granted = await PermissionsAndroid.requestMultiple([
        // PermissionsAndroid.PERMISSIONS.CAMERA,
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        // PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      ]);

      const allPermissionsGranted = Object.values(granted).every(
        result => result === PermissionsAndroid.RESULTS.GRANTED,
      );

      setPermissionsGranted(allPermissionsGranted);
    } catch (error) {}
  };

  const checkServerStatus = async () => {
    try {
      const response = await axios.get(`${API_KEY}app`);
      if (response.status === 200) {
        setServerUp(true);
      } else {
        setServerUp(false);
      }
    } catch (error) {
      setServerUp(false);
    }
  };

  // Register background handler
  messaging().setBackgroundMessageHandler(async remoteMessage => {
    // You can handle your custom logic here (e.g. show notification or log the message)
  });

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {updateRequire ? (
          <AppUpdate setUpdateRequire={setUpdateRequire} forceUpdate={forceUpdate}/>
        ) : !isConnected ? (
          <NoInternet />
        ) : serverUp ? (
          <App />
        ) : (
          isConnected && <ServerDown checkServerStatus={checkServerStatus} />
        )}
      </PersistGate>
    </Provider>
  );
};

AppRegistry.registerComponent(appName, () => AppRedux);
