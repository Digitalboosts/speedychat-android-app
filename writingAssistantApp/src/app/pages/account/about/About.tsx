import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, ToastAndroid } from 'react-native';

// third party libraries
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';

// internal imports
import { HeaderTwo } from '../../../components/atoms/headerTwo/HeaderTwo';
import { AboutStyle } from './About.style';
import config from '../../../../../config/index';
import useLogout from '../../../hooks/useLogout';
import useRefreshToken from '../../../components/atoms/handleRefreshToken/useRefreshToken';
import DeviceInfo from 'react-native-device-info';
import { Dispatch } from 'redux';
import { gtAboutUsContent } from '../../../redux/appReducer/action';
const API_KEY = config.REACT_APP_API_BASE_URL;


export const About = () => {
  const { darkMode, aboutContent } = useSelector((store: any) => store.AppReducer);
  const [about, setAbout] = useState(aboutContent?.data);
  const appVersion = DeviceInfo.getVersion();
  const dispatch: Dispatch<any> = useDispatch();
  const { token } = useSelector(store => store.AuthReducer);

  useEffect(() => {
    if (!aboutContent) {
      dispatch(gtAboutUsContent(token));
    }
  }, [])

  return (
    <View style={darkMode === false ? AboutStyle.container : AboutStyle.containerDark}>
      <View style={AboutStyle.heading}>
        <HeaderTwo heading="About SpeedyChat" />
      </View>

      <Text style={{ color: darkMode ? '#fff' : '#1e1e1e', paddingBottom: 3, fontWeight: 'bold' }}>APP VERSION: {appVersion}</Text>

      <ScrollView>
        {about && about[0]?.content?.items && about[0].content.items.map((item: { type: any; text: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined; points: any[]; }, index: React.Key | null | undefined) => {
          switch (item.type) {
            case 'heading':
              return (
                <Text
                  style={darkMode === false ? AboutStyle.aboutHeading : AboutStyle.aboutHeadingDark}
                  key={index}>
                  {item.text}
                </Text>
              );
            case 'paragraph':
              return (
                <Text
                  style={darkMode === false ? AboutStyle.paragraph : AboutStyle.paragraphDark}
                  key={index}>
                  {item.text}
                </Text>
              );
            case 'subheading':
              return (
                <Text
                  style={darkMode === false ? AboutStyle.subheading : AboutStyle.subheadingDark}
                  key={index}>
                  {item.text}
                </Text>
              );
            case 'bulletPoints':
              return (
                <View key={index}>
                  {item.points.map((point: any, i: React.Key | null | undefined) => (
                    <Text
                      style={darkMode === false ? AboutStyle.bulletPoint : AboutStyle.bulletPointDark}
                      key={i}>
                      {' '}
                      {`\u2022 ${point}`}
                    </Text>
                  ))}
                </View>
              );
            default:
              return null;
          }
        })}
      </ScrollView>
    </View>
  );
};
