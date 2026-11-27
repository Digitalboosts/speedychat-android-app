import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Alert, ToastAndroid, BackHandler } from 'react-native';
import Pdf from 'react-native-pdf';
import { useSelector } from 'react-redux';
import { OpenWithPreviewerStyle } from './OpenWithPreviewer.style';
import { Button } from '../../../components/atoms/button/Button';
import UseUriToUrl from '../../../hooks/useUriToUrl'; // Import your custom hook
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../interface/RootStackParamList.interface';

export default function OpenWithPreviewer({ pdfUrl }: any) {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [password, setPassword] = useState('');
  const [isPasswordProtected, setIsPasswordProtected] = useState(false);
  const { darkMode } = useSelector((store: any) => store.AppReducer);

  // Use the custom hook
  const { pdfKey, updatedUrl } = UseUriToUrl(pdfUrl);

    const navigation =
      useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handlePasswordSubmit = () => {
    if (password) {
      setIsPasswordProtected(false);
    } else {
      Alert.alert('Error', 'Please enter a password.');
    }
  };
  useEffect(() => {
    const handleBackPress = () => {
      // BackHandler.exitApp(); // Exit the app
      navigation.replace('Main')
      
      return true; // Prevent the default back action
    };

    BackHandler.addEventListener('hardwareBackPress', handleBackPress);

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
    };
  }, [navigation]);

  return (
    <View
      style={
        darkMode === false
          ? OpenWithPreviewerStyle.container
          : OpenWithPreviewerStyle.containerDark
      }>
      <View
        style={
          darkMode == false
            ? OpenWithPreviewerStyle.heading
            : OpenWithPreviewerStyle.headingDark
        }>
        <Text
          style={[
            darkMode === false
              ? OpenWithPreviewerStyle.headingText
              : OpenWithPreviewerStyle.headingTextDark,
          ]}>
          PDF Previewer
        </Text>
        <Text
          style={
            darkMode == false
              ? OpenWithPreviewerStyle.pageNumber
              : OpenWithPreviewerStyle.pageNumberDark
          }>
          {currentPage}/{totalPages}
        </Text>
      </View>
      <View
        style={
          darkMode == false
            ? OpenWithPreviewerStyle.pdfPreviewerContainer
            : OpenWithPreviewerStyle.pdfPreviewerContainerDark
        }>
        {isPasswordProtected ? (
          <View style={OpenWithPreviewerStyle.centeredContainer}>
            <TextInput
              style={OpenWithPreviewerStyle.input}
              placeholder="Enter PDF password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            <Button
              text="Submit"
              customStyle={
                darkMode === false
                  ? {
                    primaryButton: OpenWithPreviewerStyle.firstBtn,
                  }
                  : {
                    primaryButtonDark: OpenWithPreviewerStyle.firstBtnDark,
                  }
              }
              onPress={handlePasswordSubmit}
            />
          </View>
        ) : (
          updatedUrl && (
            <Pdf
              key={pdfKey} // Key prop to force re-render of Pdf component
              source={{ uri: updatedUrl }}
              onPageChanged={(page, numberOfPages) => {
                setCurrentPage(page);
                setTotalPages(numberOfPages);
              }}
              onError={(error) => {
                if (
                  error.message.includes('Password required') ||
                  error.message.includes('Failed to open PDF file')
                ) {
                  if (error.message.includes('Password required')) {
                    ToastAndroid.showWithGravityAndOffset(
                      'Wrong password. Please try again.',
                      ToastAndroid.LONG,
                      ToastAndroid.BOTTOM,
                      25,
                      50
                    );
                  }
                  setIsPasswordProtected(true); // Show password input
                } else {
                  console.error('Error loading PDF:', error);
                }
              }}
              password={password}
              trustAllCerts={true}
              style={
                darkMode == false
                  ? OpenWithPreviewerStyle.pdfPreviewer
                  : OpenWithPreviewerStyle.pdfPreviewerDark
              }
            />
          )
        )}
      </View>
    </View>
  );
}
