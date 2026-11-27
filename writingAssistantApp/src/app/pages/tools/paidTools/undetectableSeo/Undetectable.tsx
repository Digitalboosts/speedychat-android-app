import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ToastAndroid,
  NativeModules,
} from 'react-native';
import React, {useState} from 'react';
import {UndetectableSeoStyle} from './Undetectable.style';
import DisclaimerText from '../../../../components/atoms/disclaimerText/DisclaimerText';
import Icons from '../../../../components/icons/Icons';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../../interface/RootStackParamList.interface';
import {useDispatch, useSelector} from 'react-redux';
import {HeaderTwo} from '../../../../components/atoms/headerTwo/HeaderTwo';
import {SpinnerCompo} from '../../../../components/molecules/spinnerCompo/SpinnerCompo';
import {Button} from '../../../../components/atoms/button/Button';
import {Picker} from '@react-native-picker/picker';
import {Dispatch} from 'redux';
import {performUndetectableSeoAction} from '../../../../redux/fileReducer/action';
import LoginModal from '../../../../components/molecules/loginModal/LoginModal';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

export default function Undetectable() {
  const dispatch: Dispatch<any> = useDispatch();
  const {token, allMessage, account, transactionHistory, isAuth} = useSelector(
    (store: any) => store.AuthReducer,
  );
  const price = allMessage
    .filter((tool: any) => tool.tool_name === 'Assured SEO')
    .map((tool: any) => tool.price)[0];
  const {darkMode} = useSelector((store: any) => store.AppReducer);
  const [isWidgetRoute, setIsWidgetRoute] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    keywords: '',
    language: 'english',
    tone: '',
  });
  const [loading, setLoading] = useState(false);
  const SignUpBonusAllow = allMessage.some(
    (tool: any) =>
      tool.tool_name === 'SignUpBonusAllow' && tool.status === 'active',
  );
  const [isModalVisible, setIsModalVisible] = useState(!isAuth);

  const checkTransactionReasons = (transactions: any) => {
    return transactions.every((transaction: any) => {
      const reason = transaction.reason.toLowerCase();
      return (
        reason.includes('signup bonous') || reason.includes('referral bonous')
      );
    });
  };

  console.log('price:', price);

  const handleInputChange = (fieldName: string, value: any) => {
    setFormData(prevData => ({
      ...prevData,
      [fieldName]: value,
    }));
  };

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleCloseModal = () => {
    navigation.replace('Main');
  };

  const performUndetectableSeo = async () => {
    navigation.navigate('AllFiles', {toolName: 'Assured SEO', next: true});

    const params = JSON.stringify(formData);

    try {
      const response = await dispatch(
        performUndetectableSeoAction(token, params),
      );
      console.log('undetectable seo response:', response);
    } catch (error) {
      console.error('Error in undetectable seo:', error);
    }
    console.log('Clicked');
  };

  const handleTopup = () => {
    navigation.navigate('TopUp', {previousScreen: 'HumanizeContent'});
  };

  const HandleUndetectableSeo = () => {
    if (!formData.title || !formData.keywords) {
      ToastAndroid.showWithGravityAndOffset(
        'Please Fill all the fields',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
      return; // Early return if validation fails
    }

    const result = SignUpBonusAllow
      ? false
      : checkTransactionReasons(transactionHistory);
    console.log('result:', result);
    let totalAmount = account;

    if (!result) {
      const bonusAmounts = transactionHistory
        .filter(
          (transaction: any) =>
            transaction.reason.toLowerCase().includes('signup bonous') ||
            transaction.reason.toLowerCase().includes('referral bonous'),
        )
        .reduce(
          (sum: any, transaction: any) => sum + parseFloat(transaction.amount),
          0,
        );

      totalAmount = account - bonusAmounts;
      totalAmount = SignUpBonusAllow ? account : account - bonusAmounts;
      // if (formData !== "") {
      if (price <= totalAmount) {
        Alert.alert(
          'Credit Deduction Alert',
          `${price} credits will be deducted. Please confirm to proceed.`,
          [
            {text: 'Cancel', style: 'cancel'},
            {text: 'Confirm', onPress: () => performUndetectableSeo()},
          ],
          {cancelable: false},
        );
      } else {
        Alert.alert(
          'InSufficient Credit Alert',
          `You have ${account} credit, but ${price} are required. Please add credits to proceed.`,
          [
            {text: 'Cancel', style: 'cancel'},
            {text: 'Add Credits', onPress: () => handleTopup()},
          ],
          {cancelable: false},
        );
      }
    } else {
      Alert.alert(
        'Insufficient Credit Alert',
        'The sign-up bonus is not applicable for Humanize Content tools. Please add credits to proceed.',
        [
          {text: 'Cancel', style: 'cancel'},
          {text: 'Add Credits', onPress: () => handleTopup()},
        ],
        {cancelable: false},
      );
    }

    // } else {
    //   Alert.alert('', 'Please enter your content to proceed');
    // }
  };

  interface IMoreSettings {
    showTone: boolean;
    showLanguage: boolean;
  }

  const MoreSettings = ({showTone, showLanguage}: IMoreSettings) => {
    return (
      <View
        style={
          darkMode === false
            ? UndetectableSeoStyle.moreSettings
            : UndetectableSeoStyle.moreSettingsDark
        }>
        <Text
          style={
            darkMode === false
              ? [UndetectableSeoStyle.label,{backgroundColor: '#EAF9F7'}]
              : UndetectableSeoStyle.labelDark
          }>
          ⚙️ More Settings
        </Text>
        <View
          style={
            darkMode === false
              ? UndetectableSeoStyle.moreSettingsContainer
              : UndetectableSeoStyle.moreSettingsContainerDark
          }>
          {showTone && (
            <View
              style={
                darkMode === false
                  ? UndetectableSeoStyle.moreSettingsOptions
                  : UndetectableSeoStyle.moreSettingsOptionsDark
              }>
              <Text
                style={
                  darkMode === false
                    ? UndetectableSeoStyle.settingsLabel
                    : UndetectableSeoStyle.labelDark
                }>
                Tone
              </Text>
              <Picker
                selectedValue={formData.tone || ''}
                onValueChange={itemValue =>
                  handleInputChange('tone', itemValue)
                }>
                <Picker.Item label="Default" value="" />
                <Picker.Item label="Authoritative" value="authoritative" />
                <Picker.Item label="Friendly" value="friendly" />
                <Picker.Item label="Professional" value="professional" />
                <Picker.Item label="Confident" value="confident" />
                <Picker.Item label="Persuasive" value="persuasive" />
                <Picker.Item label="Emotional" value="emotional" />
                <Picker.Item label="Formal" value="formal" />
                <Picker.Item label="Humorous" value="humorous" />
                <Picker.Item label="Informal" value="informal" />
                <Picker.Item label="Playful" value="playful" />
                <Picker.Item label="Optimistic" value="optimistic" />
                <Picker.Item label="Pessimistic" value="pessimistic" />
                <Picker.Item label="Ironic" value="ironic" />
                <Picker.Item label="Sarcastic" value="sarcastic" />
                <Picker.Item label="Serious" value="serious" />
                <Picker.Item label="Sympathetic" value="sympathetic" />
                <Picker.Item label="Warm" value="warm" />
                <Picker.Item label="Empathetic" value="empathetic" />
                <Picker.Item label="Cynical" value="cynical" />
                <Picker.Item label="Witty" value="witty" />
                <Picker.Item label="Adventurous" value="adventurous" />
                <Picker.Item label="Bold" value="bold" />
                <Picker.Item label="Cold" value="cold" />
                <Picker.Item label="Relaxed" value="relaxed" />
                <Picker.Item label="Luxury" value="luxury" />
                <Picker.Item label="Clinical" value="clinical" />
              </Picker>
            </View>
          )}

          {showLanguage && (
            <View
              style={
                darkMode === false
                  ? UndetectableSeoStyle.moreSettingsOptions
                  : UndetectableSeoStyle.moreSettingsOptionsDark
              }>
              <Text
                style={
                  darkMode === false
                    ? UndetectableSeoStyle.settingsLabel
                    : UndetectableSeoStyle.labelDark
                }>
                Language
              </Text>
              <Picker
                selectedValue={formData.language || ''}
                onValueChange={itemLang =>
                  handleInputChange('language', itemLang)
                }>
                <Picker.Item label="English" value="english" />
              </Picker>
            </View>
          )}
        </View>
      </View>
    );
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
            ? UndetectableSeoStyle.container
            : UndetectableSeoStyle.containerDark
        }>
        {/* HEADING */}
        <View style={UndetectableSeoStyle.heading}>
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
              Assured SEO
            </Text>
          </View>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('AllFiles', {toolName: 'Assured SEO'})
            }
            style={
              darkMode === false
                ? UndetectableSeoStyle.viewAllBtn
                : UndetectableSeoStyle.viewAllBtnDark
            }>
            <Text style={UndetectableSeoStyle.viewAllBtnText}>View Files</Text>
          </TouchableOpacity>
        </View>

        {/* FORM CONTAINER */}
        <ScrollView style={UndetectableSeoStyle.formContainer}>
          <Text
            style={
              darkMode === false
                ? UndetectableSeoStyle.description
                : UndetectableSeoStyle.descriptionDark
            }>
            Boost your ranking with SEO-based keyword content, designed to
            dominate search engine results.
          </Text>
          <View style={UndetectableSeoStyle.form}>
            <Text
              style={
                darkMode === false
                  ? UndetectableSeoStyle.label
                  : UndetectableSeoStyle.labelDark
              }>
              Enter the title of your content
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? UndetectableSeoStyle.textAreaInput
                  : UndetectableSeoStyle.textAreaInputDark
              }
              textAlignVertical="top"
              placeholder="e.g. Advantages of Using an AI Presentation Maker for Professional Settings"
              value={formData.title}
              onChangeText={text => {
                handleInputChange('title', text);
              }}
            />

            <Text
              style={
                darkMode === false
                  ? UndetectableSeoStyle.label
                  : UndetectableSeoStyle.labelDark
              }>
              Enter the keyword you want to add in the content
            </Text>
            <TextInput
              style={[
                darkMode === false
                  ? UndetectableSeoStyle.textAreaInput
                  : UndetectableSeoStyle.textAreaInputDark,
                  // { maxHeight: 0 }
              ]}
              textAlignVertical="top"
              placeholder="e.g : best ai presentation maker"
              multiline
              numberOfLines={5}
              value={formData.keywords}
              onChangeText={text => {
                handleInputChange('keywords', text);
              }}
            />

            <MoreSettings showTone={true} showLanguage={true} />
          </View>
        </ScrollView>

        {/* ACTION BUTTONS */}
        <View style={UndetectableSeoStyle.actionButtons}>
          <Button
            text="Process"
            onPress={HandleUndetectableSeo}
            customStyle={{
              primaryButton: UndetectableSeoStyle.generateBtn,
              buttonText: UndetectableSeoStyle.generateBtnText,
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
