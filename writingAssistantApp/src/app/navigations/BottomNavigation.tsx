import React, {Suspense, useEffect, useState} from 'react';
import {NativeModules, TouchableOpacity} from 'react-native';

// third party libraries
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {Path, Svg} from 'react-native-svg';
import {useNavigation} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

// internal imports
import {AppSkeletonPlaceholder} from '../components/molecules/AppSkeletonPlaceholder/AppSkeletonPlaceholder';
import { NewLoader } from '../components/molecules/AppSkeletonPlaceholder/NewLoader';
const Home = React.lazy(() =>
  import('../../app/pages/home/Home').then(module => ({default: module.Home})),
);
const Assistant = React.lazy(() =>
  import('../../app/pages/aiAssistants/AiAssistants').then(module => ({
    default: module.AiAssistants,
  })),
);
const Tools = React.lazy(() => import('../../app/pages/tools/Tools'));
const Explore = React.lazy(() => import('../../app/pages/explore/Explore'));
const Chat = React.lazy(() =>
  import('../../app/pages/chat/Chat').then(module => ({default: module.Chat})),
);

// types
export type RootStackParamList = {
  Assistant: {category: undefined};
  Home: undefined;
  Chat: undefined;
  Tools: undefined;
  Discover: undefined;
  TopUp: {previousScreen: string};
  AllFiles: {toolName: string};
};

const Tab = createBottomTabNavigator<RootStackParamList>();

export const BottomNavigation = () => {
  const {darkMode} = useSelector((store: any) => store.AppReducer);
  const navigation = useNavigation();
  const [initialRoute, setInitialRoute] = useState<string | null>(null);

  // Set initial route when the component mounts
  useEffect(() => {
    const {WidgetTextModule} = NativeModules;
    if (WidgetTextModule) {
      WidgetTextModule.getText((text: string) => {
        console.log('Received route:', text);
        if (text === 'Chat') {
          setInitialRoute('Chat');
        } else {
          setInitialRoute('Home'); // Default route if not 'Chat'
        }
      });
    } else {
      setInitialRoute('Home'); // Fallback if NativeModules is not available
    }
  }, []);

  // Wait until initialRoute is set before rendering the Tab.Navigator
  // if (!initialRoute) {
  //   return <NewLoader />; // or any loading component
  // }

  console.log('BottomNavInitRoute::', initialRoute);

  const getIconColor = (isActive: boolean) => {
    return isActive ? '#42ccb4' : darkMode === false ? '#1E1E1E' : 'white';
  };

  // const initialTab = route.params?.initialTab || 'Home'; // Default to Home

  const getIconName = (routeName: string) => {
    switch (routeName) {
      case 'Home':
        return 'm169.73,55.66l18.16,15.64c3.96,3.41,4.18,9.46.49,13.15-3.31,3.31-8.61,3.52-12.17.48l-21.95-18.72s-39.28-33.61-49.52-42.61c-7.59-6.68-12.67-7.37-21.36.2-10.87,9.47-44.32,39.36-68.5,61-3.53,3.16-8.92,3.01-12.28-.34-3.68-3.68-3.45-9.7.49-13.09l31.86-27.42L79.13,5.9c9.15-7.87,23.68-7.87,32.83,0l29,24.98,28.77,24.78Zm-78.24-22.77L21.32,95.43v77.27c0,2.78,2.25,5.03,5.03,5.03h43.72c2.85,0,5.16-2.31,5.16-5.16v-45.53c0-3.52,2.85-6.37,6.37-6.37h27.55c3.48,0,6.32,2.79,6.37,6.27.2,13.83.31,45.61.31,45.61,0,2.86,2.32,5.17,5.17,5.17h43.71c2.78,0,5.03-2.25,5.03-5.03v-77.27l-72.94-62.59c-1.54-1.32-3.82-1.29-5.32.05Z';
      case 'Chat':
        return 'm190.47,50.72v80.11c0,9.58-7.76,17.34-17.34,17.34h-3.1c-2.23,0-4.02,1.85-3.95,4.08l.76,23.77-35.17-27.84H57.6c-7.14,0-13.26-4.31-15.92-10.47l19.68-15.58h71.51c13.61,0,24.68-11.07,24.68-24.68V33.38h15.58c9.58,0,17.34,7.76,17.34,17.34Zm-40.26-33.38v80.11c0,9.58-7.76,17.34-17.34,17.34H58.8l-35.17,27.84.76-23.77c.07-2.23-1.72-4.08-3.95-4.08h-3.1c-9.58,0-17.34-7.76-17.34-17.34V17.34C0,7.76,7.76,0,17.34,0h115.53c9.58,0,17.34,7.76,17.34,17.34ZM49.55,57.89c0-5.4-4.37-9.77-9.77-9.77s-9.77,4.37-9.77,9.77,4.37,9.77,9.77,9.77,9.77-4.37,9.77-9.77Zm35.2,0c0-5.4-4.37-9.77-9.77-9.77s-9.77,4.37-9.77,9.77,4.37,9.77,9.77,9.77,9.77-4.37,9.77-9.77Zm35.2,0c0-5.4-4.37-9.77-9.77-9.77s-9.77,4.37-9.77,9.77,4.37,9.77,9.77,9.77,9.77-4.37,9.77-9.77Z';
      case 'Assistant':
        return 'm205.28,98.63c0,17.7-14.35,32.04-32.04,32.04v-64.09c4.31,0,8.42.86,12.18,2.4V14.35c-2.3-1.33-3.85-3.81-3.85-6.65,0-4.25,3.44-7.69,7.69-7.69s7.69,3.44,7.69,7.69c0,2.85-1.55,5.32-3.85,6.65v59.15c7.41,5.87,12.18,14.94,12.18,25.13ZM19.87,68.98V14.35c2.3-1.33,3.85-3.81,3.85-6.65,0-4.25-3.44-7.69-7.69-7.69s-7.69,3.44-7.69,7.69c0,2.85,1.55,5.32,3.85,6.65v59.15c-7.41,5.87-12.18,14.94-12.18,25.13,0,17.7,14.35,32.04,32.04,32.04v-64.09c-4.31,0-8.42.86-12.18,2.4Zm131.46-33.13H53.32c-7.41,0-13.41,6-13.41,13.41v98.01c0,7.41,6,13.41,13.41,13.41h98.01c7.41,0,13.41-6,13.41-13.41V49.27c0-7.41-6-13.41-13.41-13.41Zm-84.53,50.33c-5.84,0-10.57-4.73-10.57-10.57s4.73-10.57,10.57-10.57,10.57,4.73,10.57,10.57-4.73,10.57-10.57,10.57Zm35.52,45.32c-11.71,0-21.2-9.49-21.2-21.2h42.41c0,11.71-9.49,21.2-21.2,21.2Zm35.52-45.32c-5.84,0-10.57-4.73-10.57-10.57s4.73-10.57,10.57-10.57,10.57,4.73,10.57,10.57-4.73,10.57-10.57,10.57Zm-7.22-66.92h-56.6c-2.91,0-5.28,2.36-5.28,5.28v6.99h67.15v-6.99c0-2.91-2.36-5.28-5.28-5.28Zm-12.14,138.51l-15.49-15.49-16.83,16.83,15.49,15.49,16.83-16.83Z';
      case 'Tools':
        return 'm183.13,131.31l-6.28-1.28c-.89-2.71-1.79-5.86-3.14-8.57l4.93-4.43c1.36-1.78,1.36-4.07,0-5.85l-6.25-8.07c-1.36-1.29-4.03-1.79-5.82-.43l-5.39,3.57c-2.68-1.71-5.39-3.14-8.07-4.43l-.46-6.71c0-2.29-1.78-4.07-4-4.07l-9.85-.86c-2.25-.43-4.07.86-4.5,3.07l-1.36,6.28c-3.14.93-6.71,1.79-9.39,3.14l-4.96-4.5c-1.32-1.28-4-1.71-5.35-.43l-8.07,6.78c-1.36,1.28-1.78,3.5-.89,5.78l3.57,4.93c-1.78,2.64-3.11,5.78-4.46,8.92h-6.28c-1.78,0-3.57,1.78-4.03,4l-.89,9.85c0,2.28,1.36,4.07,3.6,4.5l5.78,1.36c.46,3.14,1.36,6.28,2.71,8.92l-4.03,4.5c-1.36,1.78-1.78,4-.46,5.78l6.75,7.64c1.32,1.79,3.57,2.21,5.82.93l4.5-3.21c2.68,1.86,5.78,3.64,8.92,4.5v6.28c.46,1.79,1.82,3.57,4.03,4l10.32.93c2.25,0,4.03-1.36,4.5-3.57l1.32-5.36c3.14-.93,6.71-1.86,9.85-3.57l4.03,4.42c1.78,1.36,4.03,1.36,5.85,0l7.6-6.28c1.78-1.78,2.25-4,.89-5.78l-3.14-5.36c1.78-2.71,3.14-5.43,4.03-8.49h6.28c2.21,0,4.03-1.78,4.46-4.07l.89-9.85c0-2.21-1.32-4.43-3.57-4.93Zm-27.34,7.64c-.89,8.92-8.96,16.13-18.35,15.21-8.96-.93-15.67-8.93-14.81-18.35.46-8.92,8.99-16.06,17.96-15.21,9.39.86,16.1,8.92,15.21,18.35Zm-50.51-84.16h0l8.29-8.37c-4.1-12.56-2.09-27.29,7.45-36.84,9.38-8.37,22.02-11.55,33.57-8.37l3.18,1.17-23.19,23.1,19.01,18.75,23.1-23.1,1.01,3.35c3.18,11.39,0,24.11-8.37,32.31-9.46,9.54-24.19,12.73-36.75,7.37l-8.46,9.54-50.4,49.23-8.45,9.54c4.27,12.56,2.09,26.29-7.28,35.66-9.46,9.38-22.1,12.56-33.65,9.38l-3.18-1.01,23.11-23.1-18.84-18.92-23.11,23.11-1.09-4.18c-3.18-11.55,0-24.11,8.37-32.48,9.46-9.54,24.19-12.56,36.83-7.37l8.37-8.37h0l50.48-50.4h0Z';
      case 'Discover':
        return 'M94.91 0C42.49 0 0 42.49 0 94.91s42.49 94.91 94.91 94.91 94.91-42.49 94.91-94.91S147.33 0 94.91 0zm23.34 118.25l-80.65 33.97 33.97-80.65 80.65-33.97-33.97 80.65zm-32.76-13.92c-5.2-5.2-5.2-13.64 0-18.84 5.2-5.2 13.64-5.2 18.84 0 5.2 5.2 5.2 13.64 0 18.84-5.2 5.2-13.64 5.2-18.84 0z';
      default:
        return '';
    }
  };

  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarActiveTintColor: '#42ccb4',
        tabBarInactiveTintColor: darkMode ? 'white' : '#1E1E1E',
        tabBarStyle: {
          height: responsiveHeight(8.5),
          paddingBottom: responsiveHeight(1),
          paddingHorizontal: responsiveWidth(2),
          backgroundColor: darkMode === false ? 'white' : '#181A20',
          position: 'absolute',
          bottom: responsiveHeight(2),
          borderRadius: 100,
          left: responsiveWidth(2.2),
          right: responsiveWidth(2.2),
          width: responsiveWidth(95),
        },
        tabBarLabelStyle: {
          fontSize: responsiveFontSize(1.5),
          fontWeight: '600',
        },
        tabBarIcon: ({focused}) => {
          const iconName = getIconName(route.name);
          const iconColor = getIconColor(focused);

          return (
            <TouchableOpacity onPress={() => navigation.navigate(route.name)}>
              <Svg width={20} height={20} viewBox="0 0 189.96 189.96">
                <Path fill={iconColor} d={iconName} />
              </Svg>
            </TouchableOpacity>
          );
        },
      })}
      initialRouteName={initialRoute}>
      <Tab.Screen
        name="Home"
        options={{
          headerShown: false,
        }}>
        {() => (
          <Suspense fallback={<NewLoader />}>
            <Home />
          </Suspense>
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Assistant"
        options={{
          headerShown: false,
        }}>
        {({route}) => (
          <Suspense fallback={<AppSkeletonPlaceholder />}>
            <Assistant route={route} navigation={navigation} />
          </Suspense>
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Chat"
        options={{
          headerShown: false,
        }}>
        {({route}) => (
          <Suspense fallback={<AppSkeletonPlaceholder />}>
            <Chat route={route} navigation={navigation} />
          </Suspense>
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Tools"
        options={{
          headerShown: false,
        }}>
        {() => (
          <Suspense fallback={<AppSkeletonPlaceholder />}>
            <Tools />
          </Suspense>
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Discover"
        options={{
          headerShown: false,
        }}>
        {() => (
          <Suspense fallback={<AppSkeletonPlaceholder />}>
            <Explore />
          </Suspense>
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
};
