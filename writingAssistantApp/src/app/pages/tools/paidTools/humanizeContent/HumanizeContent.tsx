import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ToastAndroid,
  Alert,
  NativeModules,
} from 'react-native';
import React, { useState } from 'react';
import DisclaimerText from '../../../../components/atoms/disclaimerText/DisclaimerText';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../../interface/RootStackParamList.interface';
import { useDispatch, useSelector } from 'react-redux';
import { HeaderTwo } from '../../../../components/atoms/headerTwo/HeaderTwo';
import { SpinnerCompo } from '../../../../components/molecules/spinnerCompo/SpinnerCompo';
import { Button } from '../../../../components/atoms/button/Button';
import { HumanizeContentStyle } from './HumanizeContent.style';
import { Dispatch } from 'redux';
import { makeHumanizedContent } from '../../../../redux/fileReducer/action';
import LoginModal from '../../../../components/molecules/loginModal/LoginModal';
import { responsiveFontSize, responsiveWidth } from 'react-native-responsive-dimensions';
import Icons from '../../../../components/icons/Icons';

export default function HumanizeContent() {
  const dispatch: Dispatch<any> = useDispatch();
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const { token, allMessage, account, transactionHistory, isAuth } = useSelector(
    (store: any) => store.AuthReducer,
  );
  const [isModalVisible, setIsModalVisible] = useState(!isAuth);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [isWidgetRoute, setIsWidgetRoute] = useState(false);
  const SignUpBonusAllow = allMessage.some((tool: any) => tool.tool_name === "SignUpBonusAllow" && tool.status === "active");
  const price = allMessage
    .filter((tool) => tool.tool_name === 'Humanize Content')
    .map((tool) => tool.price)[0];

  console.log('price:', price);
  console.log('transactionHistory:', transactionHistory);
  console.log('SignUpBonusAllow:', SignUpBonusAllow);

  const checkTransactionReasons = (transactions: any) => {
    return transactions.every((transaction: any) => {
      const reason = transaction.reason.toLowerCase();
      return reason.includes("signup bonous") || reason.includes("referral bonous");
    });
  };

  console.log("account:", account);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    const handleCloseModal = () => {
      navigation.replace('Main');
    };

  const handleTopup = () => {
    navigation.navigate('TopUp', { previousScreen: 'HumanizeContent' });
  };

  const HandleHumanizedContent = () => {
    if (content !== '') {
      if(content.trim().split(/\s+/).length >= 10000){
        Alert.alert('', 'You have exceeded the word limit of 9999. Please reduce the word count to proceed');
        return;
      }
      const result = SignUpBonusAllow ? false : checkTransactionReasons(transactionHistory);
      console.log("result:", result);
      let totalAmount = account;
      if (!result) {
        const bonusAmounts = transactionHistory
          .filter((transaction: any) => transaction.reason.toLowerCase().includes("signup bonous") || transaction.reason.toLowerCase().includes("referral bonous"))
          .reduce((sum: any, transaction: any) => sum + parseFloat(transaction.amount), 0);

        totalAmount = SignUpBonusAllow ? account : account - bonusAmounts;
        console.log("price:", price);
        console.log("totalAmount:", totalAmount);
        if ((price * Math.ceil(content.trim().split(/\s+/).length / 100)) <= totalAmount) {
          Alert.alert(
            'Credit Deduction Alert',
            `Your document comprises ${content.trim().split(/\s+/).length
            } words. Deductions are calculated at ${price} credits per 100 words. Confirm to proceed with deductions as necessary`,
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Confirm', onPress: () => performHumanizedSeo() },
            ],
            { cancelable: false },
          );
        } else {
          Alert.alert(
            'InSufficient Credit Alert',
            `You have ${account} credits, but ${price * (Math.ceil(content.trim().split(/\s+/).length / 100))
            } are required. Please add credits to proceed.`,
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Add Credits', onPress: () => handleTopup() },
            ],
            { cancelable: false },
          );
        }
      } else {
        Alert.alert(
          'Insufficient Credit Alert',
          'The sign-up bonus is not applicable for Humanize Content tools. Please add credits to proceed.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Add Credits', onPress: () => handleTopup() },
          ],
          { cancelable: false }
        );

      }

    } else {
      Alert.alert('', 'Please enter your content to proceed');
    }
  };

  const performHumanizedSeo = async () => {
    navigation.navigate('AllFiles', { toolName: 'Humanize Content', next: true });

    const params = {
      tools_type: 'humanized_content',
      content: content,
      chat_id: '',
      total_word: content.trim().split(/\s+/).length,
    };

    try {
      const response = await dispatch(makeHumanizedContent(token, params));
      console.log('Humanized content successfully created:', response);
      setContent("")
    } catch (error) {
      console.error('Error in handleHumanizeContent:', error);
    }
    console.log('Clicked');
  };


    // Differentiate whether its a normal or Widget Route 

    const {WidgetTextModule} = NativeModules;
    WidgetTextModule.getText((text: string) => {
      console.log('NativeModules route:', text);
      setIsWidgetRoute(text == 'Summarizer');
    });
  
    console.log('isWidgetRoute:', isWidgetRoute);

  return (
    <>
    <View
      style={
        darkMode === false
          ? HumanizeContentStyle.container
          : HumanizeContentStyle.containerDark
      }>
      {/* HEADING */}
      <View style={HumanizeContentStyle.heading}>
      <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              gap: responsiveWidth(3),
              alignItems: 'center',
            }}>
            <TouchableOpacity onPress={() =>  isWidgetRoute ? navigation.replace('Main') : navigation.goBack()}>
              <Icons name="arrow-left" color={darkMode ? '#fff' : '#1e1e1e'} />
            </TouchableOpacity>
            <Text
              style={{
                fontSize: responsiveFontSize(2.3),
                color: darkMode ? '#fff' : '#1e1e1e',
              }}>
              Humanize Content
            </Text>
          </View>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('AllFiles', { toolName: 'Humanize Content' })
          }
          style={
            darkMode === false
              ? HumanizeContentStyle.viewAllBtn
              : HumanizeContentStyle.viewAllBtnDark
          }>
          <Text style={HumanizeContentStyle.viewAllBtnText}>View Files</Text>
        </TouchableOpacity>
      </View>

      {/* FORM CONTAINER */}
      <ScrollView style={HumanizeContentStyle.formContainer}>
        <Text
          style={
            darkMode === false
              ? HumanizeContentStyle.description
              : HumanizeContentStyle.descriptionDark
          }>
          Turn AI-generated content into natural, human-like text that
          captivates and connects instantly.
        </Text>
        <View style={HumanizeContentStyle.form}>
          <Text
            style={
              darkMode === false
                ? HumanizeContentStyle.label
                : HumanizeContentStyle.labelDark
            }>
            Paste your content here- {content.trim().split(/\s+/).length}/ 9999
          </Text>
          <TextInput
            style={[
              darkMode === false
                ? HumanizeContentStyle.textAreaInput
                : HumanizeContentStyle.textAreaInputDark,
                { maxHeight: 570 }
            ]}
            textAlignVertical="top"
            multiline
            numberOfLines={34}
            value={content}
            onChangeText={text => {
              setContent(text);
            }}
          />
        </View>
      </ScrollView>

      {/* ACTION BUTTONS */}
      <View style={HumanizeContentStyle.actionButtons}>
        <Button
          text="Process"
          onPress={HandleHumanizedContent}
          customStyle={{
            primaryButton: HumanizeContentStyle.generateBtn,
            buttonText: HumanizeContentStyle.generateBtnText,
          }}
        />
        <DisclaimerText color="#ffffff" />
      </View>
      {loading && <SpinnerCompo isVisible={loading} />}
    </View>
    <LoginModal
        visible={isModalVisible}
        onClose={handleCloseModal}
        heading="Login to continue"
        desc="Log in or sign up to access premium tools, file chat, AI Assistant, and more"
      />
      </>
  );
}
