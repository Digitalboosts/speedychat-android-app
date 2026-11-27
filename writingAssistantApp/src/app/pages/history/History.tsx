import { View, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import React, { useEffect, useState } from 'react';
import { HistoryStyle } from './HistoryStyle.style';
import { Text } from 'react-native';
import Icons from '../../components/icons/Icons';
import { useDispatch, useSelector } from 'react-redux';
import {
  deleteSingleChatHistory,
  getAllChatIdHistory,
  getSingleChatHistory,
} from '../../redux/fileReducer/action';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigations/BottomNavigation';
// import moment from 'moment';
import config from '../../../../config/index';
import { accessTokenFromRefresh } from '../../redux/authReducer/action';
import { SpinnerCompo } from '../../components/molecules/spinnerCompo/SpinnerCompo';
import { RefreshControl } from 'react-native';
import useRefreshToken from '../../components/atoms/handleRefreshToken/useRefreshToken';
import { Dispatch } from 'redux';
import moment from 'moment-timezone';
const API_KEY = config.REACT_APP_API_BASE_URL;

export const History = ({ route }: any) => {
  const { setMessagesFunc } = route.params;

  const dispatch: Dispatch<any> = useDispatch();
  const refreshToken = useRefreshToken();

  const { token, user } = useSelector((store: any) => store.AuthReducer);
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const { allChat } = useSelector((store: any) => store.FileReducer);

  const [loading, setLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false);
  const [reversedChat, setReversedChat] = useState([]);

  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    setReversedChat(allChat[0]?.chat_data)
  }, [allChat])

  console.log("allChat:", allChat)
  console.log("reversedChat:", reversedChat)

  const calculateTimeDifference = (createdAt: moment.MomentInput) => {
    // Convert the UTC time to local time
    const localTime = moment.utc(createdAt).local();

    const currentTime = moment();
    const messageTime = localTime;

    const diffInMinutes = currentTime.diff(messageTime, 'minutes');
    const diffInHours = currentTime.diff(messageTime, 'hours');
    const diffInDays = currentTime.diff(messageTime, 'days');
    const diffInMonths = currentTime.diff(messageTime, 'months');
    const diffInYears = currentTime.diff(messageTime, 'years');

    if (diffInMinutes < 60) {
      return `${diffInMinutes} minutes ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours} hours ago`;
    } else if (diffInDays < 30) {
      return `${diffInDays} days ago`;
    } else if (diffInMonths < 12) {
      return `${diffInMonths} months ago`;
    } else {
      return `${diffInYears} years ago`;
    }
  };

  const onRefresh = async () => {
    try {
      setRefreshing(true);
      await dispatch(getAllChatIdHistory(token, user.user_id));
      setRefreshing(false);
    } catch (error: any) {
      if (error.response.status == 401) {
        refreshToken()
        dispatch(getAllChatIdHistory(token, user.user_id));
      }
      setRefreshing(false);
    }
  };

  const handleChat = (_id: any) => {
    console.log("_id: " + _id);
    navigation.navigate("ChatWindow", { chatHistory: reversedChat[_id].chat_response, chat_data_id: _id, reversedChat: reversedChat });
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const performAllHistoryDelete = () => {
    Alert.alert(
      'Delete History',
      'Are you sure! you want to delete All the History',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Yes', onPress: () => handleAllHistoryDelete() },
      ],
      { cancelable: false },
    );
  };

  const handleAllHistoryDelete = async () => {
    try {
      setLoading(true);
      const url = `${API_KEY}clear/chat/history/`;

      const headers = {
        Authorization: `Bearer ${token.access}`,
      };

      // Send the DELETE request
      const response = await axios.delete(url, { headers });
      console.log("response:", response)
      if (response.status === 200) {
        const check_data = await dispatch(getAllChatIdHistory(token, user.user_id))
        setLoading(false);
        setMessagesFunc([]);
        dispatch({ type: 'CLEAR_SINGLE_CHAT_HISTORY' });
      } else {
        setLoading(false);
      }
    } catch (error: any) {
      if (error.response && error.response.status === 401) {
        try {
          await refreshToken();
          await handleAllHistoryDelete(); // Retry the handleAllHistoryDelete function after token refresh
        } catch (refreshError) {
          // Handle refresh error
        }
      }
      setLoading(false)
    }
  };

  const performSingleHistoryDelete = (index: any) => {
    Alert.alert(
      'Delete History',
      'Are you sure! you want to delete this History',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Yes', onPress: () => handleDeleteIndividualChat(index) },
      ],
      { cancelable: false },
    );
  };

  const handleDeleteIndividualChat = async (chatId: string) => {
    const id = (reversedChat.length - 1) - chatId
    console.log("index:", chatId)
    console.log("id:", id)

    try {
      setLoading(true);
      const url = `${API_KEY}delete/chat/heading?chat_data_index=${id}`;

      const headers = {
        Authorization: `Bearer ${token.access}`,
      };

      const response = await axios.delete(url, { headers });
      console.log("res:", response)
      if (response.data && response.status === 200) {
        const check_data = await dispatch(getAllChatIdHistory(token, user.user_id))
        console.log("response delete:", response)
        setLoading(false);
        setMessagesFunc([]);
        // console.log("check_data:", check_data)
      } else {
        setLoading(false);
      }
      const updatedChatList = reversedChat.filter(item => item._id !== chatId);
    } catch (error: any) {
      if (error.response.status === 401) {
        const newToken = await refreshToken();
        const url = `${API_KEY}delete/chat/heading?conversation_id=${chatId}`;

        const headers = {
          Authorization: `Bearer ${newToken.access}`,
        };

        const response = await axios.delete(url, { headers });
        if (response.status === 200) {
          setLoading(false);
          setMessagesFunc([]);
          dispatch(getAllChatIdHistory(token, user.user_id));
        } else {
          setLoading(false);
        }
        // const updatedChatList = reversedChat.filter(item => item._id !== chatId);
      }
      setLoading(false)
    } finally {
      setLoading(false);
    }
  };

  const truncateText = (text: any, charLimit: any) => {
    if (text?.length > charLimit) {
      return text.slice(0, charLimit) + '...';
    }
    return text;
  };

  return (
    <View
      style={
        darkMode === false ? HistoryStyle.container : HistoryStyle.containerDark
      }>
      <View style={HistoryStyle.headingContainer}>
        <Text style={HistoryStyle.back} onPress={handleBack}>
          {' '}
          <Icons
            name="arrow-left"
            color={darkMode === false ? '#1E1E1E' : '#ffffff'}
          />
        </Text>
        <View style={HistoryStyle.headingBox}>
          <Text
            style={
              darkMode === false
                ? HistoryStyle.heading
                : HistoryStyle.headingDark
            }>
            History
          </Text>
        </View>
        <View style={HistoryStyle.headingActions}>
          <Icons
            onPress={performAllHistoryDelete}
            name="folder-delete"
            size={24}
            color={darkMode === false ? '#212121' : '#fff'}
          />
        </View>
      </View>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        {reversedChat.length === 0 ? (
          <View style={darkMode === false
            ? HistoryStyle.noHistoryContainer
            : HistoryStyle.noHistoryContainerDark}>
            <Text style={darkMode === false
              ? HistoryStyle.noHistoryText
              : HistoryStyle.noHistoryTextDark}>No History Found</Text>
          </View>
        ) : (
          reversedChat.map((chat: any, index: any) => (
            // index !== reversedChat.length - 1 && ( // Exclude the last item
            chat.chat_response[0].question !== "system" && ( // Exclude the last item
              <TouchableOpacity
                style={
                  darkMode === false
                    ? HistoryStyle.historyBox
                    : HistoryStyle.historyBoxDark
                }
                key={index}
                onPress={() => handleChat(index)}
              >
                <View style={HistoryStyle.historyBoxContainer}>
                  <View style={HistoryStyle.historyBoxTop}>
                    <Text
                      style={
                        darkMode === false
                          ? HistoryStyle.headingText
                          : HistoryStyle.headingTextDark
                      }
                    >
                      {truncateText(chat?.chat_heading, 51)}
                    </Text>
                    <Text
                      style={
                        darkMode === false
                          ? HistoryStyle.timeText
                          : HistoryStyle.timeTextDark
                      }
                    >
                      {calculateTimeDifference(chat.created_at)}
                    </Text>
                  </View>
                  <View style={HistoryStyle.itemDelBox}>
                    <Icons
                      name="delete"
                      size={16}
                      color={darkMode === false ? "#212121" : "#fff"}
                      onPress={() => performSingleHistoryDelete(index)}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            )
          ))
        )}
      </ScrollView>

      {loading && <SpinnerCompo isVisible={loading} />}
    </View>
  );
};
