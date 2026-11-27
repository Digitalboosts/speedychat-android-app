import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Alert,
  ToastAndroid,
  ScrollView,
  Linking,
} from 'react-native';

// third party libraries
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// internal imoports
import config from '../../../../../../config/index';
import { FeedBackDeleteStyle } from './FeedBackAndDelete.style';
import { logoutAction } from '../../../../redux/authReducer/action';
import { Button } from '../../../../components/atoms/button/Button';
import { HeaderTwo } from '../../../../components/atoms/headerTwo/HeaderTwo';
import { RootStackParamList } from '../../../../navigations/BottomNavigation';
import useRefreshToken from '../../../../components/atoms/handleRefreshToken/useRefreshToken';
import { Dispatch } from 'redux';
import useLogout from '../../../../hooks/useLogout';
import { SpinnerCompo } from '../../../../components/molecules/spinnerCompo/SpinnerCompo';

const API_KEY = config.REACT_APP_API_BASE_URL;

export default function FeedBackAndDelete() {
  const dispatch: Dispatch<any> = useDispatch();
  const refreshToken = useRefreshToken()
  const { handleLogout } = useLogout();
  
  const { token } = useSelector((store: any) => store.AuthReducer);
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const [loading, setLoading] = useState(false)
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [feedback, setFeedback] = useState({
    satisfaction_level: '',
    delete_reason: '',
    likelihood_to_recommend: '',
    issues_faced: '',
    suggested_improvements: '',
    ease_of_use_rating: '',
    customer_support_rating: '',
    usage_frequency: '',
    additional_comments: '',
  });

  const performLogout = () => {
    handleGoogleSignOut();
    // Dispatch the logout action and navigate to 'IntroPage'
    dispatch(logoutAction());
    ToastAndroid.showWithGravityAndOffset(
      'Logout successful',
      ToastAndroid.LONG,
      ToastAndroid.BOTTOM,
      25,
      50,
    );
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Main' }],
      }),
    );
  };

  const handleGoogleSignOut = async () => {
    try {
      await GoogleSignin.revokeAccess();
      await GoogleSignin.signOut();
    } catch (error) { }
  };

  const handleInputChange = (field: string, value: string) => {
    let updatedValue = value;

    if (value === '' || parseInt(value) > 5) {
      updatedValue = '';
    } else if (parseInt(value) < 1) {
      updatedValue = '1';
    }

    setFeedback(prevFeedback => ({
      ...prevFeedback,
      [field]: updatedValue,
    }));
  };

const handleDeleteAccount = async () => {
  try {
    setLoading(true)
    const response = await axios.delete(`${API_KEY}user/delete/`, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    });

    performLogout();
  } catch (error:any) {
    if (error.response && error.response.status === 401) {
      try {
        await refreshToken().then((res) => {
          const response = axios.delete(`${API_KEY}user/delete/`, {
            headers: {
              Authorization: `Bearer ${res?.access}`,
            },
          });
          performLogout();
        })
      } catch (refreshError) {
        handleLogout();
      }
    } else {
      Alert.alert(
        'An error occurred while deleting your account. Please try again later.'
      );
    }
  }finally{
    setLoading(false);
  }
};

const handleSubmit = async () => {
    const deleteUrl = `https://speedychat.io/deleteAccount.html?transaction_id=${token.access}`;

  // const deleteUrl = `http://127.0.0.1:5501/deleteAccount.html?transaction_id=${token.access}`;
  Linking.openURL(deleteUrl);

  // try {
  //   setLoading(true)
  //   const response = await axios.post(`${API_KEY}create/delete_feedback/data/`, feedback, {
  //     headers: {
  //       Authorization: `Bearer ${token.access}`,
  //       'Content-Type': 'application/json',
  //     },
  //   });

  //   Alert.alert(
  //     'Thank you for your valuable feedback',
  //     'Are you sure you want to delete your account',
  //     [
  //       { text: 'Cancel', style: 'cancel' },
  //       { text: 'Yes', onPress: () => handleDeleteAccount() },
  //     ],
  //     { cancelable: false },
  //   );

  //   setFeedback({
  //     satisfaction_level: '',
  //     delete_reason: '',
  //     likelihood_to_recommend: '',
  //     issues_faced: '',
  //     suggested_improvements: '',
  //     ease_of_use_rating: '',
  //     customer_support_rating: '',
  //     usage_frequency: '',
  //     additional_comments: '',
  //   });
  // } catch (error:any) {
  //   if (error.response && error.response.status === 401) {
  //     try {
  //       await refreshToken();
  //       await handleSubmit(); // Retry the handleSubmit function after token refresh
  //     } catch (refreshError) {
  //       handleLogout();
  //     }
  //   } else {
  //     Alert.alert('An error occurred. Please try again later.');
  //   }
  // }finally{
  //   setLoading(false);
  // }
};


  return (
    <View
      style={
        darkMode === false
          ? FeedBackDeleteStyle.container
          : FeedBackDeleteStyle.containerDark
      }>
      {/* ------------ HEADER ------------ */}
      <View style={FeedBackDeleteStyle.heading}>
        <HeaderTwo heading="Feedback Form" />
      </View>

      {/* ------------ FORM CONTAINER ------------ */}
      <ScrollView style={FeedBackDeleteStyle.form}>
        <Text style={
          darkMode === false
            ? FeedBackDeleteStyle.description
            : FeedBackDeleteStyle.descriptionDark
        }>
          Please provide your feedback:
        </Text>
        <View style={FeedBackDeleteStyle.inputContainer}>
          <Text
            style={
              darkMode === false
                ? FeedBackDeleteStyle.labelText
                : FeedBackDeleteStyle.labelTextDark
            }>
            Satisfaction level (1-5)
          </Text>
          <View style={FeedBackDeleteStyle.input}>
            <TextInput
              style={
                darkMode === false
                  ? FeedBackDeleteStyle.inputBox
                  : FeedBackDeleteStyle.inputBoxDark
              }
              keyboardType="numeric"
              placeholder="Eg: 5"
              value={feedback.satisfaction_level}
              onChangeText={value =>
                handleInputChange('satisfaction_level', value)
              }
              placeholderTextColor={'grey'}
            />
          </View>
        </View>

        <View style={FeedBackDeleteStyle.inputContainer}>
          <Text
            style={
              darkMode === false
                ? FeedBackDeleteStyle.labelText
                : FeedBackDeleteStyle.labelTextDark
            }>
            Reason for deletion
          </Text>
          <View style={FeedBackDeleteStyle.input}>
            <TextInput
              style={
                darkMode === false
                  ? FeedBackDeleteStyle.inputBox
                  : FeedBackDeleteStyle.inputBoxDark
              }
              placeholder="Eg: No longer needed"
              value={feedback.delete_reason}
              onChangeText={value => handleInputChange('delete_reason', value)}
              placeholderTextColor={'grey'}
            />
          </View>
        </View>

        <View style={FeedBackDeleteStyle.inputContainer}>
          <Text
            style={
              darkMode === false
                ? FeedBackDeleteStyle.labelText
                : FeedBackDeleteStyle.labelTextDark
            }>
            Likelihood to recommend (1-5)
          </Text>
          <View style={FeedBackDeleteStyle.input}>
            <TextInput
              style={
                darkMode === false
                  ? FeedBackDeleteStyle.inputBox
                  : FeedBackDeleteStyle.inputBoxDark
              }
              keyboardType="numeric"
              placeholderTextColor={'grey'}
              placeholder="Eg: 5"
              value={feedback.likelihood_to_recommend}
              onChangeText={value =>
                handleInputChange('likelihood_to_recommend', value)
              }
            />
          </View>
        </View>

        <View style={FeedBackDeleteStyle.inputContainer}>
          <Text
            style={
              darkMode === false
                ? FeedBackDeleteStyle.labelText
                : FeedBackDeleteStyle.labelTextDark
            }>
            Issues faced
          </Text>
          <View style={FeedBackDeleteStyle.input}>
            <TextInput
              style={
                darkMode === false
                  ? FeedBackDeleteStyle.inputBox
                  : FeedBackDeleteStyle.inputBoxDark
              }
              placeholderTextColor={'grey'}
              placeholder="Issues faced"
              value={feedback.issues_faced}
              onChangeText={value => handleInputChange('issues_faced', value)}
            />
          </View>
        </View>

        <View style={FeedBackDeleteStyle.inputContainer}>
          <Text
            style={
              darkMode === false
                ? FeedBackDeleteStyle.labelText
                : FeedBackDeleteStyle.labelTextDark
            }>
            Suggested improvements
          </Text>
          <View style={FeedBackDeleteStyle.input}>
            <TextInput
              style={
                darkMode === false
                  ? FeedBackDeleteStyle.inputBox
                  : FeedBackDeleteStyle.inputBoxDark
              }
              placeholderTextColor={'grey'}
              placeholder="Suggested improvements"
              value={feedback.suggested_improvements}
              onChangeText={value =>
                handleInputChange('suggested_improvements', value)
              }
            />
          </View>
        </View>

        <View style={FeedBackDeleteStyle.inputContainer}>
          <Text
            style={
              darkMode === false
                ? FeedBackDeleteStyle.labelText
                : FeedBackDeleteStyle.labelTextDark
            }>
            Ease of use rating (1-5)
          </Text>
          <View style={FeedBackDeleteStyle.input}>
            <TextInput
              style={
                darkMode === false
                  ? FeedBackDeleteStyle.inputBox
                  : FeedBackDeleteStyle.inputBoxDark
              }
              keyboardType="numeric"
              placeholderTextColor={'grey'}
              placeholder="Eg: 5"
              value={feedback.ease_of_use_rating}
              onChangeText={value =>
                handleInputChange('ease_of_use_rating', value)
              }
            />
          </View>
        </View>

        <View style={FeedBackDeleteStyle.inputContainer}>
          <Text
            style={
              darkMode === false
                ? FeedBackDeleteStyle.labelText
                : FeedBackDeleteStyle.labelTextDark
            }>
            Customer support rating (1-5)
          </Text>
          <View style={FeedBackDeleteStyle.input}>
            <TextInput
              style={
                darkMode === false
                  ? FeedBackDeleteStyle.inputBox
                  : FeedBackDeleteStyle.inputBoxDark
              }
              keyboardType="numeric"
              placeholderTextColor={'grey'}
              placeholder="Eg: 5"
              value={feedback.customer_support_rating}
              onChangeText={value =>
                handleInputChange('customer_support_rating', value)
              }
            />
          </View>
        </View>

        <View style={FeedBackDeleteStyle.inputContainer}>
          <Text
            style={
              darkMode === false
                ? FeedBackDeleteStyle.labelText
                : FeedBackDeleteStyle.labelTextDark
            }>
            Usage frequency
          </Text>
          <View style={FeedBackDeleteStyle.input}>
            <TextInput
              style={
                darkMode === false
                  ? FeedBackDeleteStyle.inputBox
                  : FeedBackDeleteStyle.inputBoxDark
              }
              placeholderTextColor={'grey'}
              placeholder="Eg: Fequency"
              value={feedback.usage_frequency}
              onChangeText={value =>
                handleInputChange('usage_frequency', value)
              }
            />
          </View>
        </View>

        <View style={FeedBackDeleteStyle.inputContainer}>
          <Text
            style={
              darkMode === false
                ? FeedBackDeleteStyle.labelText
                : FeedBackDeleteStyle.labelTextDark
            }>
            Additional comments
          </Text>
          <View style={FeedBackDeleteStyle.input}>
            <TextInput
              style={
                darkMode === false
                  ? FeedBackDeleteStyle.inputBox
                  : FeedBackDeleteStyle.inputBoxDark
              }
              placeholderTextColor={'grey'}
              placeholder="Please write your comment here"
              value={feedback.additional_comments}
              onChangeText={value =>
                handleInputChange('additional_comments', value)
              }
              multiline
            />
          </View>
        </View>

      </ScrollView>
      <View style={FeedBackDeleteStyle.buttonContainer}>
        <Button text="Submit Feedback" onPress={handleSubmit} />
      </View>
      {loading && <SpinnerCompo isVisible={loading} />}
    </View>
  );
}
