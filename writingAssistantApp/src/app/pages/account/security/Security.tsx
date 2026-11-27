import React, { useState } from 'react';
import {
  Linking,
  Modal,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';

// third party libraries
import { useDispatch, useSelector } from 'react-redux';
import { Image, Text } from 'react-native-elements';
import { CommonActions, useNavigation } from '@react-navigation/native';

// internal imports
import { SecurityStyle } from './Security.style';
import { Button } from '../../../components/atoms/button/Button';
import { HeaderTwo } from '../../../components/atoms/headerTwo/HeaderTwo';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
const deleteAccount = require('../../../../assets/images/deleteAccount.webp');
import { RootStackParamList } from '../../../interface/RootStackParamList.interface';
import useLogout from '../../../hooks/useLogout';
import { logoutAction } from '../../../redux/authReducer/action';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { Dispatch } from 'redux';
import { responsiveHeight } from 'react-native-responsive-dimensions';

export const Security = () => {
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const { user, token } = useSelector((store: any) => store.AuthReducer);
  const [showModal, setShowModal] = useState(false);
  const { handleLogout } = useLogout();
  const dispatch: Dispatch<any> = useDispatch();

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleChangePassword = () => {
    navigation.navigate('ChangePassword', {});
  };
  const handleDeleteAccount = () => {
    performLogout();
    handleLogout();
    const deleteUrl = `https://speedychat.io/delete-account?transaction_id=${token.access}`;
    Linking.openURL(deleteUrl);
    // setShowModal(true);
  };

  const proceedToDeleteAccount = () => {
    setShowModal(false);
    navigation.navigate('FeedBackAndDelete', {});
  };

  const handleGoogleSignOut = async () => {
    try {
      await GoogleSignin.revokeAccess();
      await GoogleSignin.signOut();
    } catch (error) { }
  };

  const performLogout = () => {
    handleGoogleSignOut();
    dispatch(logoutAction(token.refresh));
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
    <View
      style={
        darkMode === false
          ? SecurityStyle.container
          : SecurityStyle.containerDark
      }>
      {/* Header */}
      <View style={SecurityStyle.heading}>
        <HeaderTwo heading="Security" />
      </View>
      {/* Change Password Button */}
      {/* {user.tc ? (
        <View style={SecurityStyle.changePassword}>
          <Button
            customStyle={{
              primaryButton: SecurityStyle.button,
              buttonText: SecurityStyle.buttonText,
            }}
            text="Change Password"
            onPress={handleChangePassword}
          />
        </View>
      ) : null} */}
      <View style={[SecurityStyle.changePassword, { flex: 1, justifyContent: 'space-between' }]}>
        <View>
          <Text
            style={{
              fontWeight: 'bold',
              fontSize: 22, // Increase font size slightly
              color: darkMode ? '#fff' : '#1e1e1e',
            }}>
            Are you sure you want to delete your account?
          </Text>
          <Text
            style={{
              marginBottom: responsiveHeight(4),
              color: darkMode ? '#fff' : '#1e1e1e',
              textAlign: 'left',
              fontSize: 16,
              marginTop: responsiveHeight(2),
            }}>
            Permanent Action: Deleting your account is a permanent action. Once
            deleted, you will lose access to all your data, and it cannot be
            recovered. Data Loss: All your personal information, settings, and
            preferences will be permanently removed from our system. Subscription
            and Services: If you have any active subscriptions or services, those
            will be immediately canceled upon deletion.
          </Text>
        </View>

        <Button
          customStyle={{
            primaryButton: SecurityStyle.button,
            buttonText: SecurityStyle.buttonText,
          }}
          text="Remove Your Account"
          // onPress={handleDeleteAccount}
          onPress={() => setShowModal(true)}
        />
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={showModal}
        onRequestClose={() => setShowModal(false)}>
        <View style={SecurityStyle.modalContainer}>
          <View
            style={
              darkMode === false
                ? SecurityStyle.modalContent
                : SecurityStyle.modalContentDark
            }>
            <Text style={SecurityStyle.modalTitle}>Whoa, there!</Text>
            <Image style={SecurityStyle.removeImage} source={deleteAccount} />
            <Text style={SecurityStyle.modalText}>
              Are you sure you want to delete your account? This action will
              permanently remove all your access to our services.
            </Text>
            <View style={SecurityStyle.modalButtons}>
              <TouchableOpacity onPress={handleDeleteAccount}
              >
                <Text style={SecurityStyle.modalButtonOne}>
                  Yes, Delete Account
                </Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text style={SecurityStyle.modalButtonTwo}>No, Keep It</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};
