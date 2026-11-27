// CodeMessage.tsx
import React, { FunctionComponent } from 'react';
import { View, Text } from 'react-native';
import { ChatWindowStyle } from '../../../pages/chatWindow/ChatWindow.style';

interface CodeMessageProps {
  text: string;
  isUser: boolean;
}

const CodeMessage: FunctionComponent<CodeMessageProps> = ({ text, isUser }) => {
  return (
    <View
      style={
        isUser
          ? ChatWindowStyle.messageBoxContainerReq
          : ChatWindowStyle.messageBoxContainerRes
      }>
      <Text
        style={
          isUser ? ChatWindowStyle.messageBoxReqCode : ChatWindowStyle.messageBoxResCode
        }>
        {text}
      </Text>
    </View>
  );
};

export default CodeMessage;
