import { FunctionComponent } from 'react';
import { Image, Text, View } from 'react-native';

// third party libraries
import { useSelector } from 'react-redux';

// internal imports
import { ChatIntroTextStyle } from './ChatIntroText.style';
const logo = require('../../../../assets/images/logo_Icon.webp');

export const ChatIntroText: FunctionComponent = () => {
  const { darkMode } = useSelector((store: any) => store.AppReducer);

  const introSuggestions = [
    {
      id: 1,
      suggestion: 'Feel free to ask anything!',
    },
    {
      id: 2,
      suggestion:
        'Upload a image/pdf, then ask your question to reveal key information.',
    },
    {
      id: 3,
      suggestion: 'Securely manage your confidential file easily! Just Type a “#” and access your file history.',
    },
  ];
  return (
    <View style={ChatIntroTextStyle.container}>
      <Image source={logo} style={
        darkMode === false
          ? ChatIntroTextStyle.logo
          : ChatIntroTextStyle.logoDark
      } />
      <View style={ChatIntroTextStyle.suggestionContainer}>
        {introSuggestions?.map(item => {
          return (
            <Text key={item.id} style={
              darkMode === false
                ? ChatIntroTextStyle.suggestionBox
                : ChatIntroTextStyle.suggestionBoxDark
            }>
              {item.suggestion}
            </Text>
          );
        })}
      </View>
    </View>
  );
};
