import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';

// third party libraries
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';

// internal imports
import config from '../../../../../config';
import { HeaderTwo } from '../../../components/atoms/headerTwo/HeaderTwo';
import { PrivacyPolicyStyle } from './PrivacyPolicyContent.style';
import useRefreshToken from '../../atoms/handleRefreshToken/useRefreshToken';
import useLogout from '../../../hooks/useLogout';
import { gtPrivacyPolicyContent } from '../../../redux/appReducer/action';
import { Dispatch } from 'redux';

const API_KEY = config.REACT_APP_API_BASE_URL;

// interface
interface PrivacyItem {
  type: string;
  text: string;
  points?: string[];
}

interface PrivacyData {
  content: {
    items: PrivacyItem[];
  };
}
export const PrivacyPolicyContent = ({ header = true }) => {
  const { darkMode,privacyContent } = useSelector((store: any) => store.AppReducer);
  console.log("privacy content",privacyContent)
  const [privacy, setPrivacy] = useState(privacyContent?.data?.data);

  return (
    <View
      style={
        darkMode === false ? PrivacyPolicyStyle.container : PrivacyPolicyStyle.containerDark
      }>
      {header && (
        <View style={PrivacyPolicyStyle.heading}>
          <HeaderTwo heading="Privacy Policy" />
        </View>
      )}

      <ScrollView>
        {privacy && privacy.length > 0 && privacy[0].content.items && privacy[0].content.items.map((item, index) => {
          switch (item.type) {
            case 'heading':
              return (
                <Text
                  style={
                    darkMode === false
                      ? PrivacyPolicyStyle.privacyHeading
                      : PrivacyPolicyStyle.privacyHeadingDark
                  }
                  key={index}>
                  {item.text}
                </Text>
              );
            case 'paragraph':
              return (
                <Text
                  style={
                    darkMode === false
                      ? PrivacyPolicyStyle.paragraph
                      : PrivacyPolicyStyle.paragraphDark
                  }
                  key={index}>
                  {item.text}
                </Text>
              );
            case 'subheading':
              return (
                <Text
                  style={
                    darkMode === false
                      ? PrivacyPolicyStyle.subheading
                      : PrivacyPolicyStyle.subheadingDark
                  }
                  key={index}>
                  {item.text}
                </Text>
              );
            case 'bulletPoints':
              return (
                <View key={index}>
                  {item.points?.map((point: any, i: React.Key | null | undefined) => (
                    <Text
                      style={
                        darkMode === false
                          ? PrivacyPolicyStyle.bulletPoint
                          : PrivacyPolicyStyle.bulletPointDark
                      }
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
