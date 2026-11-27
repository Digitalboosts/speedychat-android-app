import { View, Text, ScrollView, RefreshControl, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { HumanizeStyle } from './Humanize.style';
import { useDispatch, useSelector } from 'react-redux';
import { getAllChatIdHistory, getSingleChatHistory } from '../../../redux/fileReducer/action';
import useRefreshToken from '../../../components/atoms/handleRefreshToken/useRefreshToken';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../interface/RootStackParamList.interface';
import Icons from '../../../components/icons/Icons';
import { Dispatch } from 'redux';
import useFormatDate from '../../../hooks/useFormatDate';

// Define BoxCompo component
const BoxCompo = ({ answer, humanizeAnswer, status, time, conversation_id, _id, humanizedContent }) => {
  const dispatch = useDispatch();
  const { token } = useSelector((store: any) => store.AuthReducer);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const refreshToken = useRefreshToken();

  const handleChat = (_id: any, chat_id: any) => {
    console.log("humanizedContent[conversation_id]:", humanizedContent)
    console.log("humanizedContent[conversation_id]:", conversation_id)
    navigation.navigate("ChatWindow", { chatHistory: humanizedContent[conversation_id].chat_response, chat_id: chat_id });

  };

  return (
    <TouchableOpacity style={HumanizeStyle.boxCompoContainer} onPress={() => handleChat(_id, conversation_id)}>
      <Text style={HumanizeStyle.answerContainer}>{answer}</Text>
      <View>
        <Text style={HumanizeStyle.humanizeContainer}>{humanizeAnswer}</Text>
        <View style={HumanizeStyle.detailsContainer}>
          <View style={{ flexDirection: 'row' }}>
            <Text style={HumanizeStyle.humanizeStatus}>Status: </Text>
            <Text
              style={{
                color:
                  status === 'completed'
                    ? '#42ccb4'
                    : status === 'processing'
                      ? '#6376ff'
                      : 'red',
                fontWeight: '600',
              }}>
              {status}
            </Text>
          </View>
          <Text style={HumanizeStyle.humanizeTime}>{useFormatDate(time)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export const Humanize = ({ route }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const { humanizedContent } = route.params;
  const [refreshing, setRefreshing] = useState(false);
  const { token } = useSelector((store: any) => store.AuthReducer);
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const refreshToken = useRefreshToken();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  console.log("humanizedContent:", humanizedContent);

  const onRefresh = async () => {
    try {
      setRefreshing(true);
      await dispatch(getAllChatIdHistory(token));
      setRefreshing(false);
    } catch (error) {
      if (error.response.status === 401) {
        refreshToken();
        dispatch(getAllChatIdHistory(token));
      }
      setRefreshing(false);
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };
  console.log("humanizedContent:", humanizedContent);

  const flattenedResponses = humanizedContent?.flatMap((item, originalIndex) =>
    item.chat_response.map((response, subIndex) => ({
      ...response,
      chat_heading: item.chat_heading,
      created_at: item.created_at,
      originalIndex,
      subIndex,
    }))
  );

  console.log("flattenedResponses:", flattenedResponses);

  // Map the flattened structure
  const renderContent = flattenedResponses?.slice().reverse().map((ele: any, index: any) => (
    <BoxCompo
      key={index}
      answer={ele.answer}
      humanizeAnswer={ele.humanize_data[0].humanized_answer}
      status={ele.humanize_data[0].humanized_status}
      time={ele.created_at}
      conversation_id={ele.originalIndex} // Use main index for conversation ID
      _id={ele.subIndex} // Use sub index for _id
      humanizedContent={humanizedContent}
    />
  ));

  return (
    <View
      style={
        darkMode === false
          ? HumanizeStyle.container
          : HumanizeStyle.containerDark
      }>
      <View style={HumanizeStyle.headingContainer}>
        <Text style={HumanizeStyle.back} onPress={handleBack}>
          {' '}
          <Icons
            name="arrow-left"
            color={darkMode === false ? '#1E1E1E' : '#ffffff'}
          />
        </Text>
        <View style={HumanizeStyle.headingBox}>
          <Text
            style={
              darkMode === false
                ? HumanizeStyle.heading
                : HumanizeStyle.headingDark
            }>
            Humanize Content
          </Text>
        </View>
      </View>
      {/* <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        style={HumanizeStyle.BoxCompo}>
        {renderContent}
      </ScrollView> */}
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        style={HumanizeStyle.BoxCompo}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        {flattenedResponses?.length > 0 ? (
          flattenedResponses?.slice().reverse().map((ele: any, index: any) => (
            <BoxCompo
              key={index}
              answer={ele.answer}
              humanizeAnswer={ele.humanize_data[0]?.humanized_answer || "No humanized answer"}
              status={ele.humanize_data[0]?.humanized_status || "Unknown"}
              time={ele.created_at}
              conversation_id={ele.originalIndex}
              _id={ele.subIndex}
              humanizedContent={humanizedContent}
            />
          ))
        ) : (
          <View style={HumanizeStyle.emptyStateContainer}>
            <Icons name="file-text" size={80} color="#6376ff" />
            <Text style={HumanizeStyle.emptyStateTitle}>No Humanized Chats Yet</Text>
            <Text style={HumanizeStyle.emptyStateSubtitle}>
              Start a conversation and humanize your chats. Your history will appear here!
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};
