import { useEffect, useState } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
  ToastAndroid,
  Modal,
  ScrollView,
} from 'react-native';

// internal imports
import { SocialLogin } from '../../components/atoms/socialLogin/SocialLogin';
import { Button } from '../../components/atoms/button/Button';
import { SignupStyle } from './Signup.style';

import Icons from '../../components/icons/Icons';
import { HeaderOne } from '../../components/atoms/headerOne/HeaderOne';

// third party libraries
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import CheckBox from '@react-native-community/checkbox';
import { useDispatch, useSelector } from 'react-redux';
import { emailVerificationRequest, getAllMessage, getUser, walletBalance, walletTransactionHistory } from '../../redux/authReducer/action';
import { SpinnerCompo } from '../../components/molecules/spinnerCompo/SpinnerCompo';
import { BlurView } from '@react-native-community/blur';
import { PrivacyPolicyContent } from '../../components/molecules/PrivacyPolicyContent/PrivacyPolicyContent';
import { RootStackParamList } from '../../interface/RootStackParamList.interface';
import { gtAboutUsContent, gtPrivacyPolicyContent } from '../../redux/appReducer/action';
import { Dispatch } from 'redux';
import { getAllTemp } from '../../redux/toolReducer/action';

export const Signup = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    agreed: false,
  });

  const { darkMode, privacyContent } = useSelector((store: any) => store.AppReducer);
  const {freeToken} = useSelector(store=> store.AuthReducer)
  const [modalVisible, setModalVisible] = useState(false);
  // const [loading, setLoading] = useState(false);
  const { email, password, agreed } = formData;
  const [toggleCheckBox, setToggleCheckBox] = useState(false);
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  const [googleloading, setLoadingGoogle] = useState(false);

  const dispatch: Dispatch<any> = useDispatch();

  useEffect(() => {
    dispatch(gtPrivacyPolicyContent())
  }, [])

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleOnChange = (field: string, value: string | boolean) => {
    setFormData(prevFormData => ({
      ...prevFormData,
      [field]: value,
    }));
  };

  const togglePasswordVisibility = () => {
    setIsPasswordHidden(!isPasswordHidden);
  };

  const validateForm = () => {
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert(
        'Something went wrong !',
        'Please enter a valid email address.',
      );
      return false;
    }

    // Password validation
    if (!email || !password) {
      Alert.alert(
        'Something went wrong !',
        'Please enter both email and password.',
      );
      return false;
    }

    // Password complexity requirements
    const passwordRegex =
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

    if (!passwordRegex.test(password)) {
      Alert.alert(
        'Something went wrong !',
        'Password must contain at least 8 characters, one letter (a), one number (1), and one special character (@).',
      );
      return false;
    }

    // Checkbox validation
    if (!agreed) {
      Alert.alert('', 'Please agree to the terms and conditions.');
      return false;
    }

    return true;
  };

  const handleContinue = () => {
    if (validateForm()) {
      setLoadingGoogle(true);
      dispatch(emailVerificationRequest({ email: formData.email }))
        .then(res => {
          console.log('email verification', res);
          if (res.status === 202) {
            setLoadingGoogle(false);
            ToastAndroid.showWithGravityAndOffset(
              res.data.msg,
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50,
            );
            const pptPayload = {
              token: res.data.token.access,
              key: 'ppt',
            };
            const resumePayload = {
              token: res.data.token.access,
              key: 'resume',
            };
            dispatch(getAllMessage(freeToken));
            dispatch(getUser(res.data.token.access));
            dispatch(walletBalance(res.data.token));
            dispatch(walletTransactionHistory(res.data.token));
            dispatch(gtPrivacyPolicyContent());
            dispatch(gtAboutUsContent(res.data.token));
            dispatch(getAllTemp(pptPayload));
            dispatch(getAllTemp(resumePayload));
          } else if (res.status === 200) {
            setLoadingGoogle(false);
            if (res.status <= 201) {
              ToastAndroid.showWithGravityAndOffset(
                res.data.msg,
                ToastAndroid.LONG,
                ToastAndroid.BOTTOM,
                25,
                50,
              );
              // Continue with navigation
              navigation.navigate('OtpCodeVerification', {
                email: formData.email,
                password: formData.password,
                prevPage: 'Login',
              });
            } else if (res.status === 208) {
              ToastAndroid.showWithGravityAndOffset(
                res.data.msg,
                ToastAndroid.LONG,
                ToastAndroid.BOTTOM,
                25,
                50,
              );
            } else if (res.status >= 400) {
              ToastAndroid.showWithGravityAndOffset(
                res.data.msg,
                ToastAndroid.LONG,
                ToastAndroid.BOTTOM,
                25,
                50,
              );
            }
          } else if (res.status === 208) {
            setLoadingGoogle(false)
            ToastAndroid.showWithGravityAndOffset(
              res.data.msg,
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50,
            );
          }
        })
        .catch((err: any) => {
          setLoadingGoogle(false);
          ToastAndroid.showWithGravityAndOffset(
            err.response ? err.response.data.error : 'An unexpected error occurred',
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
        });
    }
  };


  const handleLogin = () => {
    navigation.navigate('Login');
  };
  const handleNavigate = () => {
    setModalVisible(true);
  };
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View
        style={
          darkMode === false ? SignupStyle.container : SignupStyle.containerDark
        }>
        <View style={SignupStyle.headerContainer}>
          <HeaderOne
            heading="Hello there 👋"
            description="Please enter your email & password to create an account"
            onPress={handleContinue}
          />
        </View>
        <ScrollView>
          <View style={SignupStyle.signupContainer}>
            {/* ------------ HEADER CONTAINER -------------- */}

            {/* ------------ FORM CONTAINER ---------------- */}
            <View style={SignupStyle.formContainer}>
              <View style={SignupStyle.inputContainer}>
                <Text
                  style={
                    darkMode === false
                      ? SignupStyle.labelText
                      : SignupStyle.labelTextDark
                  }>
                  Email
                </Text>
                <View style={SignupStyle.input}>
                  <TextInput
                    style={
                      darkMode === false
                        ? SignupStyle.inputBox
                        : SignupStyle.inputBoxDark
                    }
                    onChangeText={value => handleOnChange('email', value)}
                    value={email}
                    placeholder="Email"
                    placeholderTextColor={
                      darkMode === false ? '#1e1e1e' : 'grey'
                    }
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                  <Icons
                    name="email"
                    color={darkMode === false ? '#1e1e1e' : '#fff'}
                  />
                </View>
              </View>
              <View style={SignupStyle.inputContainer}>
                <Text
                  style={
                    darkMode === false
                      ? SignupStyle.labelText
                      : SignupStyle.labelTextDark
                  }>
                  Password
                </Text>
                <View style={SignupStyle.input}>
                  <TextInput
                    style={
                      darkMode === false
                        ? SignupStyle.inputBox
                        : SignupStyle.inputBoxDark
                    }
                    onChangeText={value => handleOnChange('password', value)}
                    value={password}
                    placeholder="Password"
                    placeholderTextColor={
                      darkMode === false ? '#1e1e1e' : 'grey'
                    }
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

            {/* ------------ CHECKBOX CONTAINER ------------ */}
            <View style={SignupStyle.linksContainer}>
              <View style={SignupStyle.signupTermsCotainer}>
                <CheckBox

                  disabled={false}
                  value={toggleCheckBox}
                  onValueChange={newValue => {
                    setToggleCheckBox(newValue);
                    handleOnChange('agreed', newValue);
                  }}
                  tintColors={darkMode ? { true: '#fff', false: '#fff' } : { true: '#42ccb4', false: '#42ccb4' }}
                />
                <View style={SignupStyle.linkBox}>
                  <Text style={[SignupStyle.linkText, SignupStyle.blackText, darkMode && SignupStyle.textColor]}>
                    I agree to SpeedyChat Public Agreement,{' '}
                    <Text style={SignupStyle.linkText} onPress={handleNavigate}>
                      Terms, & Privacy Policy.
                    </Text>
                  </Text>
                </View>
              </View>
              <View style={SignupStyle.loginLinkContainer}>
                <Text
                  style={
                    darkMode === false
                      ? SignupStyle.loginLinkText
                      : SignupStyle.loginLinkTextDark
                  }>
                  Already have an account?
                </Text>
                <TouchableOpacity onPress={handleLogin}>
                  <Text style={SignupStyle.loginLinkTextLink}> Log in</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={SignupStyle.socialLoginContainer}>
          <SocialLogin setLoadingGoogle={setLoadingGoogle} />

          </View>
        </ScrollView>
        <View style={SignupStyle.btnContainer}>
          <Button text="Continue" onPress={handleContinue} />
        </View>
        <Modal visible={modalVisible} animationType="slide" transparent={true}>
          <View style={SignupStyle.modalContainer}>
            <BlurView
              style={SignupStyle.blurView}
              blurType="dark"
              blurAmount={4}
            />
            <Text
              onPress={() => setModalVisible(false)}
              style={darkMode === false ? SignupStyle.closeBtn : SignupStyle.closeBtnDark}>
              X
            </Text>
            <View style={darkMode === false ? SignupStyle.modal : SignupStyle.modalDark}>
              <PrivacyPolicyContent header={false} />
            </View>
          </View>
        </Modal>
        {googleloading && <SpinnerCompo isVisible={googleloading} />}
      </View>
    </TouchableWithoutFeedback>
  );
};
