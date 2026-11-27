import { View, Text } from 'react-native';
import React, { useState } from 'react';

// third party libraries
import { useSelector } from 'react-redux';

// internal imports
import { LanguageStyle } from './Language.style';
import Icons from '../../../components/icons/Icons';
import { HeaderTwo } from '../../../components/atoms/headerTwo/HeaderTwo';

export const Language = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('English (UK)');
  const { darkMode } = useSelector((store: any) => store.AppReducer);

  return (
    <View
      style={
        darkMode === false
          ? LanguageStyle.container
          : LanguageStyle.containerDark
      }>
      <View style={LanguageStyle.heading}>
        <HeaderTwo heading="Language" />
      </View>
      <View style={LanguageStyle.language}>
        <View style={LanguageStyle.languagesContainer}>
          <Text
            style={
              darkMode === false
                ? [
                  LanguageStyle.languages,
                  selectedLanguage === 'Hindi' &&
                  LanguageStyle.selectedLanguage,
                ]
                : [
                  LanguageStyle.languagesDark,
                  selectedLanguage === 'Hindi' &&
                  LanguageStyle.selectedLanguageDark,
                ]
            }
            onPress={() => setSelectedLanguage('English (UK)')}>
            English (UK)
          </Text>
          {selectedLanguage === 'English (UK)' && (
            <Icons name="check" color="#42ccb4" />
          )}
        </View>
      </View>
    </View>
  );
};
