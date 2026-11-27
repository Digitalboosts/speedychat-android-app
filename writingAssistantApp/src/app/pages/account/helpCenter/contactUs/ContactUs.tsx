import React, {useRef, useState} from 'react';
import {View, Text, TextInput, ToastAndroid, ScrollView} from 'react-native';

// third party libraries
import axios from 'axios';
import {useSelector} from 'react-redux';
import {Picker} from '@react-native-picker/picker';
import ReactNativePhoneInput from 'react-native-phone-input';

// internal imports
import {ContactUsStyle} from './ContactUs.style';
import config from '../../../../../../config/index';
import {Button} from '../../../../components/atoms/button/Button';
import {HeaderTwo} from '../../../../components/atoms/headerTwo/HeaderTwo';
import useRefreshToken from '../../../../components/atoms/handleRefreshToken/useRefreshToken';
import useLogout from '../../../../hooks/useLogout';
import { SpinnerCompo } from '../../../../components/molecules/spinnerCompo/SpinnerCompo';
const API_KEY = config.REACT_APP_API_BASE_URL;

export default function ContactUs() {
    const refreshToken = useRefreshToken()
    const { handleLogout } = useLogout();
    const phoneRef = useRef(null);
    const { darkMode } = useSelector((store: any) => store.AppReducer);
    const { user, token } = useSelector((store: any) => store.AuthReducer);
    const [phone, setPhone] = useState(user.phone);
    const [loading, setLoading] = useState(false);


  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone_no: phone,
    subject: '',
    msg: '',
  });

  console.log('user', user);

  const handleInputChange = (fieldName: string, value: string) => {
    setFormData(prevData => ({
      ...prevData,
      [fieldName]: value,
    }));
  };

  const handlePhoneChange = (phone: any) => {
    setPhone(phone);
    setFormData(prevFormData => ({
      ...prevFormData,
      phone_no: phone,
    }));
  };
  const showToastWithGravityAndOffset = (message: string) => {
    ToastAndroid.showWithGravityAndOffset(
      message,
      ToastAndroid.LONG,
      ToastAndroid.BOTTOM,
      25,
      50,
    );
  };

  const handleSend = async () => {
    if (!user.phone && !phoneRef.current.isValidNumber()) {
      showToastWithGravityAndOffset('Please enter a valid phone number');
      return;
    }
    for (const key in formData) {
      if (!formData[key]) {
        ToastAndroid.show('Please fill all the fields.', ToastAndroid.SHORT);
        return;
      }
    }
    try {
      setLoading(true)
      const response = await axios.post(
        `${API_KEY}contactus/sendemail/`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token.access}`,
          },
        },
      );
      ToastAndroid.showWithGravityAndOffset(
        response.data.msg,
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
      setLoading(false)
      setFormData({
        name: user.name,
        email: user.email,
        subject: '',
        msg: '',
      });
    } catch (error: any) {
      if (error.response && error.response.status === 401) {
        try {
          const newToken = await refreshToken();
          const response = await axios.post(
            `${API_KEY}contactus/sendemail/`,
            formData,
            {
              headers: {
                Authorization: `Bearer ${newToken.access}`,
              },
            },
          );
          ToastAndroid.showWithGravityAndOffset(
            response.data.msg,
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
          setFormData({
            name: user.name,
            email: user.email,
            subject: '',
            msg: '',
          });
        } catch (error) {
          handleLogout();
        }
      }
    }finally{
    }
  };

  return (
    <View
      style={
        darkMode === false
          ? ContactUsStyle.container
          : ContactUsStyle.containerDark
      }>
      <View style={ContactUsStyle.heading}>
        <HeaderTwo heading="Contact Us" />
      </View>
      <ScrollView>
        {user.phone === '' && (
          <View style={ContactUsStyle.inputContainer}>
            <Text
              style={
                darkMode === false
                  ? ContactUsStyle.labelText
                  : ContactUsStyle.labelTextDark
              }>
              Phone Number
            </Text>
            <View style={ContactUsStyle.phoneInput}>
              <ReactNativePhoneInput
                ref={phoneRef}
                textStyle={
                  darkMode === false
                    ? ContactUsStyle.phoneInputText
                    : ContactUsStyle.phoneInputTextDark
                }
                initialValue={phone}
                onChangePhoneNumber={handlePhoneChange}
                initialCountry={'in'}
              />
            </View>
          </View>
        )}
        <View style={ContactUsStyle.inputContainer}>
          <Text
            style={
              darkMode === false
                ? ContactUsStyle.labelText
                : ContactUsStyle.labelTextDark
            }>
            Interested In
          </Text>
          <View style={ ContactUsStyle.genderInput}>
            <Picker
               style={
                darkMode === false
                  ? ContactUsStyle.gender
                  : ContactUsStyle.genderDark
              }
              selectedValue={formData.subject}
              onValueChange={value => handleInputChange('subject', value)}>
              <Picker.Item label="Interested In" value="" />
              <Picker.Item label="Payments" value="Payments" />
              <Picker.Item
                label="Document Processing"
                value="Document Processing"
              />
              <Picker.Item
                label="Writing Assistant"
                value="Writing Assistant"
              />
              <Picker.Item label="Resume Builder" value="Resume Builder" />
              <Picker.Item label="Summarizer" value="Summarizer" />
              <Picker.Item
                label="Scanned Pdf To Text"
                value="Scanned Pdf To Text"
              />
              <Picker.Item label="PPT Generator" value="PPT Generator" />
              <Picker.Item
                label="Scanned PDF To Native PDF"
                value="Scanned PDF To Native PDF"
              />
            </Picker>
          </View>
        </View>

        <View style={ContactUsStyle.inputContainer}>
          <Text
            style={
              darkMode === false
                ? ContactUsStyle.labelText
                : ContactUsStyle.labelTextDark
            }>
            Message
          </Text>
          <View style={ContactUsStyle.input}>
            <TextInput
              onChangeText={value => handleInputChange('msg', value)}
              value={formData.msg}
              placeholder="Enter Your Message"
              placeholderTextColor={
                darkMode === false ? '#1e1e1e' : 'grey'
              }
              multiline={true} // Allow multiline input
              numberOfLines={8} // Set the number of lines you want to show
              style={{textAlignVertical: 'top', color: darkMode == false ? '#1e1e1e': '#fff'}}
            />
          </View>
        </View>
      </ScrollView>
      <View style={ContactUsStyle.sendButton}>
        <Button text="Send" onPress={handleSend} />
      </View>
      {loading && <SpinnerCompo isVisible={loading} />}

    </View>
  );
}
