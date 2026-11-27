import React, { useEffect } from 'react';
import { View, Text } from 'react-native';

// third party libraries
import { Image } from 'react-native-elements';
import { useDispatch, useSelector } from 'react-redux';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

// internal imports
import { ChatStyle } from './Chat.style';
const logo = require('../../../assets/images/logo_Icon.webp');
import { Button } from '../../components/atoms/button/Button';
import { HeaderTwo } from '../../components/atoms/headerTwo/HeaderTwo';
import { RootStackParamList } from '../../interface/RootStackParamList.interface';
import axios from 'axios';

type ChatProps = NativeStackScreenProps<RootStackParamList>;

export const Chat = ({ navigation }: ChatProps) => {
  const dispatch = useDispatch();
  const { darkMode } = useSelector(store => store.AppReducer);
  const { conversation_id } = useSelector(store => store.FileReducer);

  const handlePress = () => {
    {
      dispatch({ type: 'CLEAR_SINGLE_CHAT_HISTORY' });
      navigation.navigate('ChatWindow', { prompt: "", convo: [] });
    }
  };


  return (
    <View
      style={
        darkMode === false ? ChatStyle.container : ChatStyle.containerDark
      }>
      <View style={ChatStyle.heading}>
        <HeaderTwo heading="SpeedyChat" />
      </View>
      <View style={ChatStyle.card}>
        <View style={ChatStyle.imageContainer}>
          <Image source={logo} style={ChatStyle.image} />
        </View>
        <View style={ChatStyle.textBox}>
          <View>
            <Text
              style={
                darkMode === false
                  ? ChatStyle.cardHeading1
                  : ChatStyle.cardHeading1Dark
              }>
              Welcome to
            </Text>
            <Text style={ChatStyle.cardHeading2}>SpeedyChat 👋</Text>
          </View>
          <Text style={
            darkMode === false
              ? ChatStyle.cardText
              : ChatStyle.cardTextDark
          }>
            Revolutionize your work with AI for unparalleled efficiency. “Here for a change”
          </Text>
        </View>
        <Button text="Start Chat" onPress={handlePress} />
      </View>
    </View>
  );
};
