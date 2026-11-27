import React, { useRef, useState } from 'react';
import { View, Text, ScrollView, TextInput, ToastAndroid, Alert } from 'react-native';

// third party libraries
import { Picker } from '@react-native-picker/picker';
import { useDispatch, useSelector } from 'react-redux';
import ReactNativePhoneInput from 'react-native-phone-input';
import DateTimePicker from '@react-native-community/datetimepicker';

// internal imports
import { PersonalInfoStyle } from './PersonalInfo.style';
import { Button } from '../../../components/atoms/button/Button';
import { UploadPic } from '../../../components/atoms/uploadPic/Upload';
import { HeaderTwo } from '../../../components/atoms/headerTwo/HeaderTwo';
import { getUser, updateProfile } from '../../../redux/authReducer/action';
import { SpinnerCompo } from '../../../components/molecules/spinnerCompo/SpinnerCompo';
import useRefreshToken from '../../../components/atoms/handleRefreshToken/useRefreshToken';
import { Dispatch } from 'redux';
import useLogout from '../../../hooks/useLogout';

interface PhoneInput {
  isValidNumber: () => boolean;
}

export const PersonalInfo = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const refreshToken = useRefreshToken()
  const { handleLogout } = useLogout();
  const phoneRef = React.useRef<PhoneInput>(null);

  const { user, token } = useSelector((store: any) => store.AuthReducer);
  const { darkMode } = useSelector((store: any) => store.AppReducer);

  const [show, setShow] = useState(false);
  const [city, setCity] = useState(user?.city);
  const [loading, setLoading] = useState(false)
  const [phone, setPhone] = useState(user.phone);
  const [gender, setGender] = useState(user.gender);
  const [mode, setMode] = useState<'date' | 'time'>('date');
  const [date, setDate] = useState<Date | null>(new Date(formatDate(user.dob, user) || Date.now()));
  const [profilePicture, setProfilePicture] = useState<object | null>(null);
  const [isDOBChanged, setIsDOBChanged] = useState(false)

  console.log("date:", date)

  function formatDate(dateString: Date, user: object) {
    const iso8601Pattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;

    console.log("user:", iso8601Pattern.test(user.dob))
    if(dateString.startsWith('"') && dateString.endsWith('"')) {
      const cleanedDateString = dateString.slice(1, -1);
      const trimmed = new Date(cleanedDateString);
      console.log("trimmed:",trimmed)
      return trimmed;
    }
    return user.dob;
  }


  const onChange = (event: Event, selectedDate?: Date) => {
    const currentDate = selectedDate || date;
    setShow(false);
    setDate(currentDate);
    setIsDOBChanged(true);
  };

  const showMode = (currentMode: 'date' | 'time') => {
    setShow(true);
    setMode(currentMode);
  };

  const showDatepicker = () => {
    showMode('date');
  };

  const handleImageSelected = (image: any) => {
    setProfilePicture(image);
  };

  const showToastWithGravityAndOffset = (message: any) => {
    ToastAndroid.showWithGravityAndOffset(
      message,
      ToastAndroid.LONG,
      ToastAndroid.BOTTOM,
      25,
      50,
    );
  };

  const today = new Date();
  const birthDate = new Date(date);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  const handleSave = async () => {
    const formData = new FormData();
    try {
      if (!phoneRef?.current?.isValidNumber()) {
        showToastWithGravityAndOffset('Please enter a valid phone number');
        return;
      }
      if (age < 13) {
        Alert.alert(
          'Age Restriction Alert !',
          'The services of this product are an age-restricted product. You must be at least 13 years old to proceed.',
          [
            { text: 'OK', onPress: () => { } },
          ],
          { cancelable: false },
        );
        return;
      }

      formData.append('phone', phone);
      formData.append('city', city);
      formData.append('gender', gender);
      formData.append('dob', JSON.stringify(date));
      if (profilePicture !== null) {
        formData.append('profile_image', {
          uri: (profilePicture as any).path,
          type: (profilePicture as any).mime,
          name: (profilePicture as any).filename || 'image.jpg',
        });
      }

      setLoading(true);

      // Try updating the profile
      await dispatch(updateProfile({
        formData: formData,
        id: user.id,
        token: token.access,
      }));

      // Fetch updated user data
      await dispatch(getUser(token.access));
      setLoading(false);
      showToastWithGravityAndOffset('Profile updated successfully');
    } catch (error: any) {
      if (error.response && error.response.status === 401) {
        try {
          const newToken = await refreshToken();
          await dispatch(updateProfile({
            formData: formData,
            id: user.id,
            token: newToken.access,
          }));
          await dispatch(getUser(newToken.access));
          setLoading(false);
          showToastWithGravityAndOffset('Profile updated successfully');
        } catch (retryError) {
          setLoading(false);
          handleLogout();
        }
      } else if (error.response && error.response.status === 502) {
        setLoading(false);
        ToastAndroid.showWithGravityAndOffset(
          'Our server is experiencing heavy traffic. Please be patient.',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50
        );
      } else {
        setLoading(false);
        ToastAndroid.showWithGravityAndOffset(
          'Something went wrong! Please try again',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50
        );
      }
    }
  };


  return (
    <View
      style={
        darkMode === false
          ? PersonalInfoStyle.container
          : PersonalInfoStyle.containerDark
      }>
      {/* ------------- HEADER -------------------------------- */}
      <View style={PersonalInfoStyle.heading}>
        <HeaderTwo heading="Personal Info" />
      </View>
      <ScrollView>
        {/* ----------------- PROFILE CONTAINER ------------------- */}
        <View style={PersonalInfoStyle.profileContainer}>
          <View style={PersonalInfoStyle.profileDetail}>
            <UploadPic
              onImageSelected={handleImageSelected}
              customStyle={{
                container: PersonalInfoStyle.imgContainer,
                imgContainer: PersonalInfoStyle.imgContainer2,
                profilePic: PersonalInfoStyle.profilePic,
                editBtn: PersonalInfoStyle.editBtn,
              }}
            />
            <View style={PersonalInfoStyle.userDetail}>
              <Text
                style={
                  darkMode === false
                    ? PersonalInfoStyle.name
                    : PersonalInfoStyle.nameDark
                }>
                {user.name}
              </Text>
              <Text
                style={
                  darkMode === false
                    ? PersonalInfoStyle.email
                    : PersonalInfoStyle.emailDark
                }>
                {user.email}
              </Text>
            </View>
          </View>
        </View>

        {/* ----------------- FORM CONTAINER ------------------- */}
        <View style={PersonalInfoStyle.formContainer}>
          <View style={PersonalInfoStyle.inputContainer}>
            <Text style={
                darkMode === false
                  ? PersonalInfoStyle.labelText
                  : PersonalInfoStyle.labelTextDark
              }>Phone Number</Text>
            <View style={PersonalInfoStyle.input}>
              <ReactNativePhoneInput
                ref={phoneRef}
                style={PersonalInfoStyle.phoneInput}
                textStyle={
                  darkMode === false
                    ? PersonalInfoStyle.phoneInputText
                    : PersonalInfoStyle.phoneInputTextDark
                }
                initialValue={phone}
                onChangePhoneNumber={phone => setPhone(phone)}
                initialCountry={'in'}
              />
            </View>
          </View>

          <View style={PersonalInfoStyle.inputContainer}>
            <Text
              style={
                darkMode === false
                  ? PersonalInfoStyle.labelText
                  : PersonalInfoStyle.labelTextDark
              }>
              Gender
            </Text>
            <View style={
              darkMode === false
                ? PersonalInfoStyle.genderInput
                : PersonalInfoStyle.genderInputDark
            }>
              <Picker
                style={
                  darkMode === false
                    ? PersonalInfoStyle.gender
                    : PersonalInfoStyle.genderDark
                }
                selectedValue={gender}
                enabled={true}
                onValueChange={value => setGender(value)}
              >
                <Picker.Item label="Select Gender" value="" />
                <Picker.Item label="Male" value="male" />
                <Picker.Item label="Female" value="female" />
                <Picker.Item label="Others" value="others" />
              </Picker>

            </View>
          </View>

          <View style={PersonalInfoStyle.inputContainer}>
            <Text
              style={
                darkMode === false
                  ? PersonalInfoStyle.labelText
                  : PersonalInfoStyle.labelTextDark
              }>
              Date of Birth
            </Text>
            <View>
              <Text style={
                darkMode === false
                  ? PersonalInfoStyle.dob
                  : PersonalInfoStyle.dobDark
              } onPress={showDatepicker}>
                {user.dob == '' && isDOBChanged == false ? 'MM/DD/YYYY' : new Date(date).toLocaleDateString()}
              </Text>
            </View>
            {show && (
              <DateTimePicker
                testID="dateTimePicker"
                value={date}
                mode={mode} // Set the mode to 'date' for date only
                is24Hour={true}
                display="default"
                onChange={onChange}
              />
            )}
          </View>
        </View>

        <View style={PersonalInfoStyle.inputContainer}>
          <Text
            style={
              darkMode === false
                ? PersonalInfoStyle.labelText
                : PersonalInfoStyle.labelTextDark
            }>
            City
          </Text>
          <View
            style={
              darkMode === false
                ? PersonalInfoStyle.input
                : PersonalInfoStyle.inputDark
            }>
            <TextInput
              style={
                darkMode === false
                  ? PersonalInfoStyle.cityText
                  : PersonalInfoStyle.cityTextDark
              }
              placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
              value={city}
              onChangeText={value => setCity(value)}
              placeholder="City"
              autoCapitalize="none"
            />
          </View>
        </View>
      </ScrollView >
      <View style={PersonalInfoStyle.btnContainer}>
        <Button text="Save" onPress={handleSave} />
      </View>
      {loading && <SpinnerCompo isVisible={loading} />}
    </View >
  );
};
