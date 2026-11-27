import {
  View,
  Text,
  Alert,
  TouchableOpacity,
  ToastAndroid,
  ScrollView,
  NativeModules,
} from 'react-native';
import React, { useEffect, useState } from 'react';

// third party libraries
import Pdf from 'react-native-pdf';
import { Image } from 'react-native-elements';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import DocumentPicker, {
  DocumentPickerResponse,
} from 'react-native-document-picker';

// internal imports
import { RootStackParamList } from '../../../../navigations/BottomNavigation';
import Icons from '../../../../components/icons/Icons';
import { Button } from '../../../../components/atoms/button/Button';
import {
  getUploadPreviewUrl,
  uploadScannedToNativeFile,
} from '../../../../redux/toolReducer/action';
import { ScannedToNativeStyle } from './ScannedToNative.style';
import PreviewerModal from '../../../../components/molecules/previewerModal/PreviewerModal';
import { SpinnerCompo } from '../../../../components/molecules/spinnerCompo/SpinnerCompo';
import { LoadingPercent } from '../../../../components/atoms/loadingPercent/LoadingPercent';
import useRefreshToken from '../../../../components/atoms/handleRefreshToken/useRefreshToken';
import { Dispatch } from 'redux';
import useLogout from '../../../../hooks/useLogout';
import LoginModal from '../../../../components/molecules/loginModal/LoginModal';
import UseUriToUrl from '../../../../hooks/useUriToUrl';

// assets
const uploadImg = require('../../../../../assets/images/upload.webp');

export default function ScannedToNative() {
  const dispatch: Dispatch<any> = useDispatch();
  const refreshToken = useRefreshToken();
  const { handleLogout } = useLogout();
  const [file, setFile] = useState<DocumentPickerResponse | null>(null);
  const [uriTourl, setUriToUrl] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const [pdfLoading, setPdfLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [loadingPercent, setLoadingPercent] = useState(1);
  const [isWidgetRoute, setIsWidgetRoute] = useState(false);
  const [error, setError] = useState(false);
  const { token, account, allMessage, isAuth } = useSelector(
    (store: any) => store.AuthReducer,
  );
  const [isModalVisible, setIsModalVisible] = useState(!isAuth);
  const [totalpageNumber, setTotalPageNumber] = useState(0);
  const price = allMessage
    .filter((tool: any) => tool.tool_name === 'Scanned to Native PDF')
    .map(tool => tool.price)[0];

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleCloseModal = () => {
    navigation.replace('Main');
  };

  console.log("AllState:", file, uriTourl, totalpageNumber)

  const selectSingleFile = async () => {
    setFile(null);
    setUriToUrl('');
    setTotalPageNumber(0);
    setModalVisible(false);

    const allowedTypes = [DocumentPicker.types.pdf];
    const res: any = await DocumentPicker.pick({
      type: allowedTypes,
    });

    setFile(res[0]);

  };

  // Start of Use the custom hook ------------------------------------------------------------
  const { updatedUrl } = UseUriToUrl(file?.uri);

  useEffect(() => {
    setUriToUrl(updatedUrl);

    if (totalpageNumber != 0 && file?.size / (1024 * 1024) > 50) {
      Alert.alert(
        'File Size Limit Exceeded',
        'It should be less than or equal to 50 MB',
        [
          {
            text: 'Cancel',
            onPress: () => {
              console.log("CLicked")
              setFile(null);
              setUriToUrl('');
              setTotalPageNumber(0);
            },
          },
          {
            text: 'Upload New',
            onPress: () => {
              selectSingleFile();
            },
          },
        ],
        { cancelable: true },
      );
    } else if (totalpageNumber > 50) {
      Alert.alert(
        'Page Limit Exceeded',
        `You have uploaded a PDF with ${totalpageNumber} pages, but it should be 50 pages or fewer.`,
        [
          {
            text: 'Cancel',
            onPress: () => {
              console.log("CLicked")
              setFile(null);
              setUriToUrl('');
              setTotalPageNumber(0);
            },
          },
          {
            text: 'Upload New',
            onPress: () => {
              selectSingleFile();
            },
          },
        ],
        { cancelable: true },
      );
    }
    console.log('TotalPageNumber2:', totalpageNumber);
  }, [updatedUrl, totalpageNumber]);

  useEffect(() => {
    console.log("error", error)
    if (error === true) {
      Alert.alert("please upload a valid file");
      setError(false);
    }
    setFile(null);
    setUriToUrl('');
    setTotalPageNumber(0);
  }, [error])

  console.log('updatedUrl:', updatedUrl);

  // End of Use the custom hook ------------------------------------------------------------

  const performScannedToNative = async () => {
    // try {
    navigation.navigate('AllFiles', {
      toolName: 'Scanned To Native PDF',
      next: true,
    });
    const formData = new FormData();

    formData.append('files', file);
    const payload = {
      formData: formData,
      token: token.access,
    };
    setFile(null);

    try {
      const response: any = await dispatch(uploadScannedToNativeFile(payload));
      if (response.status <= 201) {
        ToastAndroid.showWithGravityAndOffset(
          response.data.msg,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      }
    } catch (error: any) {
      if (
        error.response &&
        error.response.data.error === 'Insufficient Funds, Please Recharge.'
      ) {
        Alert.alert(
          'Insufficient Credit Alert',
          `${error.response.data.error}. Please TopUp your wallet`,
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Confirm', onPress: () => handleTopup() },
          ],
          { cancelable: false },
        );
      } else if (error.response && error.response.status === 401) {
        try {
          const newToken = await refreshToken();
          const newPayload = {
            formData: formData,
            token: newToken.access,
          };
          const response: any = await dispatch(
            uploadScannedToNativeFile(newPayload),
          );
          if (response.status <= 201) {
            ToastAndroid.showWithGravityAndOffset(
              response.data.msg,
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50,
            );
          }
        } catch (err: any) {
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
          50,
        );
      }
    }
  };

  const handleTopup = () => {
    navigation.navigate('TopUp', {});
  };

  const handleScannedToNative = () => {
    if (file != null) {
      if (totalpageNumber * 2 <= account) {
        Alert.alert(
          'Credit Deduction Alert',
          `${price} credits per page will be deducted. Please confirm to proceed.`,
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Confirm', onPress: () => performScannedToNative() },
          ],
          { cancelable: false },
        );
      } else {
        Alert.alert(
          'InSufficient Credit Alert',
          `You have ${account} credit, but ${totalpageNumber * price
          } are required. Please add credits to proceed.`,
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Add Credits', onPress: () => handleTopup() },
          ],
          { cancelable: false },
        );
      }
    } else {
      Alert.alert('Upload any file to proceed');
    }
  };

  const handleClose = () => {
    setFile(null);
  };

  // Differentiate whether its a normal or Widget Route

  const { WidgetTextModule } = NativeModules;
  WidgetTextModule.getText((text: string) => {
    console.log('NativeModules route:', text);
    setIsWidgetRoute(text == 'Summarizer');
  });

  console.log('isWidgetRoute:', isWidgetRoute);

  return (
    <>
      <View style={ScannedToNativeStyle.container}>
        <View
          style={
            darkMode === false
              ? ScannedToNativeStyle.container
              : ScannedToNativeStyle.containerDark
          }>
          {/* ------------- HEADER -------------------------------- */}
          <View
            style={
              darkMode === false
                ? ScannedToNativeStyle.heading
                : ScannedToNativeStyle.headingDark
            }>
            <TouchableOpacity
              onPress={() => navigation.replace('Main') 
              }>
              <Icons name="arrow-left" color="#ffffff" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('AllFiles', {
                  toolName: 'Scanned To Native PDF',
                })
              }
              style={
                darkMode === false
                  ? ScannedToNativeStyle.viewAllBtn
                  : ScannedToNativeStyle.viewAllBtnDark
              }>
              <Text style={ScannedToNativeStyle.viewAllBtnText}>
                View Files
              </Text>
            </TouchableOpacity>
          </View>

          {/* UPLOAD CONTAINER */}
          <ScrollView style={ScannedToNativeStyle.upload}>
            <View
              style={
                darkMode === false
                  ? ScannedToNativeStyle.uploadTop
                  : ScannedToNativeStyle.uploadTopDark
              }>
              {file === null ? (
                <Image
                  style={ScannedToNativeStyle.uploadImage}
                  source={uploadImg}
                />
              ) : (
                updatedUrl && (
                  <Pdf
                    trustAllCerts={false}
                    source={{ uri: updatedUrl }}
                    onLoadComplete={(numberOfPages, filePath) => {
                      setLoading(false);
                      setPdfLoading(false);
                      setLoadingPercent(0);
                      setTotalPageNumber(numberOfPages);
                    }}
                    onLoadProgress={(percent) => {
                      setLoading(true);
                      setPdfLoading(true);
                      setLoadingPercent(percent);
                    }}
                    onError={(error) => {
                      console.log("chek", error);
                      setError(true)
                      setLoading(false)
                    }}
                    renderActivityIndicator={() => (
                      <LoadingPercent
                        loadingPercent={loadingPercent}
                        fontSize={2.5}
                      />
                    )}
                    style={ScannedToNativeStyle.uploadPdf}
                  />
                )
              )}


              {file !== null && pdfLoading === false ? (
                <View style={ScannedToNativeStyle.pdfActions}>
                  <TouchableOpacity
                    // disabled={pdfLoading}
                    onPress={() => setModalVisible(true)}
                    style={ScannedToNativeStyle.expandBtn}>
                    <Icons name="expand" color="#212121" />
                  </TouchableOpacity>
                  <Text
                    // disabled={pdfLoading}
                    onPress={() => {
                      setFile(null);
                    }}
                    style={ScannedToNativeStyle.closeBtn}>
                    X
                  </Text>
                </View>
              ) : null}

              <View style={ScannedToNativeStyle.toolDetails}>
                <Text style={ScannedToNativeStyle.toolHeading}>
                  Scanned To Native PDF
                </Text>
                <Text style={ScannedToNativeStyle.toolDesc}>
                  Converts PDF documents into editable native PDFs while
                  preserving actual formats.
                </Text>
              </View>
            </View>

            <View style={ScannedToNativeStyle.uploadBottom}>
              <View style={ScannedToNativeStyle.uploadButton}>
                <Button
                  customStyle={
                    darkMode === false
                      ? {
                        primaryButton: ScannedToNativeStyle.firstBtn,
                        buttonText: ScannedToNativeStyle.firstBtnText,
                      }
                      : {
                        primaryButtonDark: ScannedToNativeStyle.firstBtnDark,
                        buttonTextDark: ScannedToNativeStyle.firstBtnTextDark,
                      }
                  }
                  onPress={selectSingleFile}
                  text="Upload File"
                />
                <View>
                  <Text
                    style={
                      darkMode === false
                        ? ScannedToNativeStyle.uploadFileType
                        : ScannedToNativeStyle.uploadFileTypeDark
                    }>
                    Select the document from Document PDF
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>
          <View style={ScannedToNativeStyle.buttonContainer}>
            <Button onPress={() => handleScannedToNative()} text="Convert" />
          </View>
        </View>
        {loading && <SpinnerCompo isVisible={loading} />}
        <PreviewerModal
          modalVisible={modalVisible}
          fileUrl={uriTourl}
          setModalVisible={setModalVisible}
          handleProcess={handleScannedToNative}
          selectSingleFile={selectSingleFile}
          loading={loading}
          handleClose={handleClose}
        />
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
