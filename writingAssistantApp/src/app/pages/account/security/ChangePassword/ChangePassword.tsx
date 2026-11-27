import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, { useState } from 'react';

// third party libraries
import { Text } from 'react-native-elements';
import { useDispatch, useSelector } from 'react-redux';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// internal imports
import { HeaderOne } from '../../../../components/atoms/headerOne/HeaderOne';
import { ChangePasswordStyle } from './ChangePassword.style';
import {
  changePassword,
  logoutAction,
} from '../../../../redux/authReducer/action';
import Icons from '../../../../components/icons/Icons';
import { Button } from '../../../../components/atoms/button/Button';
import { RootStackParamList } from '../../../../navigations/BottomNavigation';
import { SpinnerCompo } from '../../../../components/molecules/spinnerCompo/SpinnerCompo';
import useRefreshToken from '../../../../components/atoms/handleRefreshToken/useRefreshToken';
import { Dispatch } from 'redux';
import useLogout from '../../../../hooks/useLogout';
import { removeFileFromStore } from '../../../../redux/fileReducer/action';
import { removeToolFromStore } from '../../../../redux/toolReducer/action';

export default function ChangePassword() {
  const dispatch: Dispatch<any> = useDispatch();
  const refreshToken = useRefreshToken()
  const { handleLogout } = useLogout();
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const { token } = useSelector((store: any) => store.AuthReducer);
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  const [isConfirmPasswordHidden, setIsConfirmPasswordHidden] = useState(true);
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    password: '',
    password2: '',
  });

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleOnChange = (field: string, value: string) => {
    setFormData(prevFormData => ({
      ...prevFormData,
      [field]: value,
    }));
  };
  const togglePasswordVisibility = () => {
    setIsPasswordHidden(!isPasswordHidden);
  };

  const toggleConfirmPasswordVisibility = () => {
    setIsConfirmPasswordHidden(!isConfirmPasswordHidden);
  };

  const validatePasswords = () => {
    const { password, password2 } = formData;

    // Password complexity requirements
    const passwordRegex =
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
    if (!passwordRegex.test(password2)) {
      Alert.alert(
        'Something went wrong!',
        'Password must contain at least 8 characters, one letter (a), one number (1), and one special character (@).',
      );
      return false;
    }

    // Password validation
    if (password != password2) {
      ToastAndroid.showWithGravityAndOffset(
        'Both password should be same.',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
      return false;
    } else if (!passwordRegex) {
      Alert.alert('Error', 'Please enter your password.');
      return false;
    }

    return true;
  };
  const handleContinue = async () => {
    if (validatePasswords()) {
      try {
        setLoading(true);
        const res:any = await dispatch(changePassword(formData, token.access));
        
        if (res.status <= 201) {
          ToastAndroid.showWithGravityAndOffset(
            res.data.msg,
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
          performLogout();
        }
      } catch (error:any) {
        if (error.response && error.response.status === 401) {
          try {
            const newToken = await refreshToken();
            const res:any = await dispatch(changePassword(formData, newToken.access));
            
            ToastAndroid.showWithGravityAndOffset(
              res.data.msg,
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50,
            );
            performLogout();
          } catch (err) {
            handleLogout();
          }
        }else if(error.response && error.response.status === 400){
          ToastAndroid.showWithGravityAndOffset(
            error.response.data.error,
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
        } else {
          ToastAndroid.showWithGravityAndOffset(
            'Something went Wrong! Please try again.',
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
        }
      } finally {
        setLoading(false);
      }
    }
  };
  


  const handleGoogleSignOut = async () => {
    try {
      await GoogleSignin.revokeAccess();
      await GoogleSignin.signOut();
    } catch (error) {
    }
  };

  const performLogout = () => {
    handleGoogleSignOut();
    dispatch(logoutAction(token.refresh));
    dispatch(removeFileFromStore());
    dispatch(removeToolFromStore());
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

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View
        style={
          darkMode === false
            ? ChangePasswordStyle.container
            : ChangePasswordStyle.containerDark
        }>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : -100}
          style={ChangePasswordStyle.loginContainer}>
          {/* ------------ HEADER CONTAINER -------------- */}
          <View style={ChangePasswordStyle.headerContainer}>
            <HeaderOne
              heading="Change Password 🔒"
              description="Enter a new and secure password by replacing your current password with a stronger one"
            />
          </View>

          {/* ------------ FORM CONTAINER ---------------- */}
          <View style={ChangePasswordStyle.formContainer}>
            <View style={ChangePasswordStyle.inputContainer}>
              <Text
                style={
                  darkMode === false
                    ? ChangePasswordStyle.labelText
                    : ChangePasswordStyle.labelTextDark
                }>
                New Password
              </Text>
              <View style={ChangePasswordStyle.input}>
                <TextInput
                  onChangeText={value => handleOnChange('password', value)}
                  value={formData.password}
                  placeholder="New Password"
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : '#fff'}
                  secureTextEntry={isConfirmPasswordHidden ? true : false}
                  style={
                    darkMode === false
                      ? ChangePasswordStyle.inputBox
                      : ChangePasswordStyle.inputBoxDark
                  }
                />
                <TouchableOpacity onPress={toggleConfirmPasswordVisibility}>
                  <Icons
                    name={isConfirmPasswordHidden ? 'hide' : 'show'}
                    color={darkMode === false ? '#1e1e1e' : '#fff'}
                  />
                </TouchableOpacity>
              </View>

              <Text
                style={
                  darkMode === false
                    ? ChangePasswordStyle.labelText
                    : ChangePasswordStyle.labelTextDark
                }>
                Confirm New Password
              </Text>
              <View style={ChangePasswordStyle.input}>
                <TextInput
                  onChangeText={value => handleOnChange('password2', value)}
                  value={formData.password2}
                  placeholder="Confirm New Password"
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : '#fff'}
                  secureTextEntry={isPasswordHidden ? true : false}
                  style={
                    darkMode === false
                      ? ChangePasswordStyle.inputBox
                      : ChangePasswordStyle.inputBoxDark
                  }
                />

                <TouchableOpacity onPress={togglePasswordVisibility}>
                  <Icons
                    name={isPasswordHidden ? 'hide' : 'show'}
                    color={darkMode === false ? '#1e1e1e' : '#fff'}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
        <View style={ChangePasswordStyle.btnContainer}>
          <Button text="Update Password" onPress={handleContinue} />
        </View>
        {loading && <SpinnerCompo isVisible={loading} />}
      </View>
    </TouchableWithoutFeedback>
  );
}
