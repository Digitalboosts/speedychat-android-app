import { FunctionComponent, useState } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

// third party libraries
import { useDispatch, useSelector } from 'react-redux';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// internal imports
import Icons from '../../../components/icons/Icons';
import { Button } from '../../../components/atoms/button/Button';
import { CreateNewPasswordStyle } from './CreateNewPassword.style';
import { HeaderOne } from '../../../components/atoms/headerOne/HeaderOne';
import {
  createNewPassword,
  logoutAction,
} from '../../../redux/authReducer/action';
import { SpinnerCompo } from '../../../components/molecules/spinnerCompo/SpinnerCompo';
import { RootStackParamList } from '../../../interface/RootStackParamList.interface';

export const CreateNewPassword: FunctionComponent = ({ route }: any) => {
  console.log("routesssssa",route)

  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const dispatch = useDispatch();
  const { email, otp } = route.params;
  const { isAuth } = useSelector((store: any) => store.AuthReducer);
  const [formData, setFormData] = useState({
    email: email,
    otp: otp,
    password: '',
    password2: '',
  });
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  const [isConfirmPasswordHidden, setIsConfirmPasswordHidden] = useState(true); // New state for confirm password
  const [loading, setLoading] = useState(false);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleOnChange = (field: string, value: string) => {
    setFormData(prevFormData => ({
      ...prevFormData,
      [field]: value,
    }));
  };

  const validatePasswords = () => {
    const { password, password2 } = formData;

    // Password complexity requirements
    const passwordRegex =
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

    if (!passwordRegex.test(password2)) {
      Alert.alert(
        'Error',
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

  const togglePasswordVisibility = () => {
    setIsPasswordHidden(!isPasswordHidden);
  };

  const toggleConfirmPasswordVisibility = () => {
    setIsConfirmPasswordHidden(!isConfirmPasswordHidden);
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

  const handleContinue = () => {
    if (validatePasswords()) {
      // Making API call
      setLoading(true)
      dispatch(createNewPassword(formData)).then(res => {
        setLoading(false)
        if (res.status <= 201) {
          ToastAndroid.showWithGravityAndOffset(
            res.data.msg,
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
          isAuth ? performLogout() : navigation.navigate('Main');
        } else if (res.response && res.response.status >= 400) {
          ToastAndroid.showWithGravityAndOffset(
            res.response.data.error,
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
        }
      });
    }
  };
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View
        style={
          darkMode === false
            ? CreateNewPasswordStyle.container
            : CreateNewPasswordStyle.containerDark
        }>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : -100}
          style={CreateNewPasswordStyle.loginContainer}>
          {/* ------------ HEADER CONTAINER -------------- */}
          <View style={CreateNewPasswordStyle.headerContainer}>
            <HeaderOne
              heading="Create New Password 🔒"
              description="Create your new password. If you forget it, then you have to do forgot password."
            />
          </View>

          {/* ------------ FORM CONTAINER ---------------- */}
          <View style={CreateNewPasswordStyle.formContainer}>
            <View style={CreateNewPasswordStyle.inputContainer}>
              <Text
                style={
                  darkMode === false
                    ? CreateNewPasswordStyle.labelText
                    : CreateNewPasswordStyle.labelTextDark
                }>
                Password
              </Text>
              <View style={CreateNewPasswordStyle.input}>
                <TextInput
                  style={
                    darkMode === false
                      ? CreateNewPasswordStyle.inputBox
                      : CreateNewPasswordStyle.inputBoxDark
                  }
                  onChangeText={value => handleOnChange('password', value)}
                  value={formData.password}
                  placeholder="Password"
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  secureTextEntry={isConfirmPasswordHidden ? true : false}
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
                    ? CreateNewPasswordStyle.labelText
                    : CreateNewPasswordStyle.labelTextDark
                }>
                Confirm Password
              </Text>
              <View style={CreateNewPasswordStyle.input}>
                <TextInput
                  style={
                    darkMode === false
                      ? CreateNewPasswordStyle.inputBox
                      : CreateNewPasswordStyle.inputBoxDark
                  }
                  onChangeText={value => handleOnChange('password2', value)}
                  value={formData.password2}
                  placeholder="Password"
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  secureTextEntry={isPasswordHidden ? true : false}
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
        <View style={CreateNewPasswordStyle.btnContainer}>
          <Button text="Continue" onPress={handleContinue} />
        </View>
        {loading && <SpinnerCompo isVisible={loading} />}
      </View>
    </TouchableWithoutFeedback>
  );
};