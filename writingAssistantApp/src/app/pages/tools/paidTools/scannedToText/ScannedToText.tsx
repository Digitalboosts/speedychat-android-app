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

// internal imports
import { RootStackParamList } from '../../../../navigations/BottomNavigation';
import DocumentPicker, {
  DocumentPickerResponse,
} from 'react-native-document-picker';
import { ScannedToTextStyle } from './scannedToText.style';
import Icons from '../../../../components/icons/Icons';
import { Button } from '../../../../components/atoms/button/Button';
import {
  getUploadPreviewUrl,
  uploadScannedToTextFile,
} from '../../../../redux/toolReducer/action';
import PreviewerModal from '../../../../components/molecules/previewerModal/PreviewerModal';
import { SpinnerCompo } from '../../../../components/molecules/spinnerCompo/SpinnerCompo';
import { LoadingPercent } from '../../../../components/atoms/loadingPercent/LoadingPercent';
import useRefreshToken from '../../../../components/atoms/handleRefreshToken/useRefreshToken';
import useLogout from '../../../../hooks/useLogout';
import { Dispatch } from 'redux';
import LoginModal from '../../../../components/molecules/loginModal/LoginModal';
import UseUriToUrl from '../../../../hooks/useUriToUrl';

// aaests
const uploadImg = require('../../../../../assets/images/upload.webp');

export default function ScannedToText() {
  const dispatch: Dispatch<any> = useDispatch();
  const refreshToken = useRefreshToken();
  const { handleLogout } = useLogout();
  const [file, setFile] = useState<DocumentPickerResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [loadingPercent, setLoadingPercent] = useState(1);
  const [totalpageNumber, setTotalPageNumber] = useState(0);
  const [isWidgetRoute, setIsWidgetRoute] = useState(false);
  const [uriTourl, setUriToUrl] = useState('');
  const [error, setError] = useState(false);
  const { token, allMessage, isAuth } = useSelector(
    (store: any) => store.AuthReducer,
  );
  const [isModalVisible, setIsModalVisible] = useState(!isAuth);
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const { account } = useSelector(store => store.AuthReducer);

  const price = allMessage
    .filter(tool => tool.tool_name === 'Image to Text')
    .map(tool => tool.price)[0];

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleCloseModal = () => {
    navigation.replace('Main');
  };

  const selectSingleFile = async () => {
    setFile(null);
    setUriToUrl('');
    setTotalPageNumber(0);
    setModalVisible(false);
    try {
      const allowedTypes = [
        DocumentPicker.types.pdf,
        DocumentPicker.types.images,
      ];

      const res: any = await DocumentPicker.pick({
        type: allowedTypes,
      });

      setFile(res[0]);

      if (res.length > 0 && res[0].type != 'application/pdf') {
        console.log('imageSize:', res[0].size / (1024 * 1024) > 10);
        if (res[0].size / (1024 * 1024) > 10) {
          Alert.alert(
            'Image Size Limit Exceeded',
            'It should be less than or equal to 10 MB',
            [
              {
                text: 'Cancel',
                onPress: () => {
                  console.log('Clicked');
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
          return;
        }

        console.log('fileTYpe:', res.type);
        const selectedFile = res[0];
        if (selectedFile.size !== null && selectedFile.size > 57671680) {
          Alert.alert('Please Upload less than 50MB');
          return;
        }
        setUriToUrl('');
        setFile(selectedFile);

        const formData = new FormData();
        formData.append('files', {
          uri: res[0].uri,
          type: res[0].type,
          name: res[0].name,
        });

        const payload = {
          formData: formData,
          token: token.access,
        };
        setLoading(true);
        try {
          const uploadResponse: any = await dispatch(
            getUploadPreviewUrl(payload),
          );

          if (uploadResponse.status <= 201) {
            setUriToUrl(uploadResponse.data.res_blob_url);
            ToastAndroid.showWithGravityAndOffset(
              uploadResponse.data.msg,
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50,
            );
          }
        } catch (uploadError: any) {
          if (uploadError.response && uploadError.response.status === 401) {
            try {
              const newToken = await refreshToken();
              const payload = {
                formData: formData,
                token: newToken.access,
              };
              const uploadResponse: any = await dispatch(
                getUploadPreviewUrl(payload),
              );

              if (uploadResponse.status <= 201) {
                setUriToUrl(uploadResponse.data.res_blob_url);
                ToastAndroid.showWithGravityAndOffset(
                  uploadResponse.data.msg,
                  ToastAndroid.LONG,
                  ToastAndroid.BOTTOM,
                  25,
                  50,
                );
              }
            } catch (refreshError) {
              setLoading(false);
              handleLogout();
            }
          } else if (
            uploadError.response &&
            uploadError.response.status === 502
          ) {
            setLoading(false);
            ToastAndroid.showWithGravityAndOffset(
              'Our server is experiencing heavy traffic. Please be patient.',
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50,
            );
          } else if (
            uploadError.response &&
            uploadError.response.status === 400
          ) {
            setLoading(false);
            ToastAndroid.showWithGravityAndOffset(
              uploadError.response.data.error,
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50,
            );
          } else {
            Alert.alert('Error', 'An error occurred while uploading the file.');
          }
        }
      }
    } catch (err) { }
  };

  // Start of Use the custom hook ------------------------------------------------------------
  const { updatedUrl } = UseUriToUrl(file?.uri);

  useEffect(() => {
    if (file?.type === 'application/pdf') {
      setUriToUrl(updatedUrl);

      if (totalpageNumber !== 0 && file?.size / (1024 * 1024) > 50) {
        Alert.alert(
          'File Size Limit Exceeded',
          'It should be less than or equal to 50 MB',
          [
            {
              text: 'Cancel',
              onPress: () => {
                console.log('Clicked');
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
          'It should be less than or equal to 50 pages',
          [
            {
              text: 'Cancel',
              onPress: () => {
                console.log('Clicked');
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
    }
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

  const performScannedToText = async () => {
    navigation.navigate('AllFiles', { toolName: 'Image to Text', next: true });
    const formData = new FormData();
    formData.append('files', file);

    const payload = {
      formData: formData,
      token: token.access,
    };

    console.log('formData:', formData);
    setFile(null);
    try {
      const res: any = await dispatch(uploadScannedToTextFile(payload));

      if (res.status <= 201) {
        ToastAndroid.showWithGravityAndOffset(
          res.data.msg,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      }
    } catch (error: any) {
      if (error.response && error.response.status === 401) {
        try {
          const newToken = await refreshToken();
          const newPayload = {
            formData: formData,
            token: newToken.access,
          };
          const res: any = await dispatch(uploadScannedToTextFile(newPayload));
          if (res.status <= 201) {
            setLoading(false);
            ToastAndroid.showWithGravityAndOffset(
              res.data.msg,
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50,
            );
          }
        } catch (err: any) {
          setFile(null);
          setLoading(false);
          handleLogout();
        }
      } else if (error.response && error.response.status === 502) {
        setFile(null);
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

  const handleScannedToText = () => {
    if (file != null) {
      if (totalpageNumber * 1 <= account) {
        Alert.alert(
          'Credit Deduction Alert',
          `${price} credit per page will be deducted. Please confirm to proceed.`,
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Confirm', onPress: () => performScannedToText() },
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
      <View style={ScannedToTextStyle.container}>
        <View
          style={
            darkMode === false
              ? ScannedToTextStyle.container
              : ScannedToTextStyle.containerDark
          }>
          {/* ------------- HEADER -------------------------------- */}
          <View
            style={
              darkMode === false
                ? ScannedToTextStyle.heading
                : ScannedToTextStyle.headingDark
            }>
            <TouchableOpacity
              onPress={() => navigation.replace('Main') 
              }>
              <Icons name="arrow-left" color="#ffffff" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('AllFiles', { toolName: 'Image to Text' })
              }
              style={
                darkMode === false
                  ? ScannedToTextStyle.viewAllBtn
                  : ScannedToTextStyle.viewAllBtnDark
              }>
              <Text style={ScannedToTextStyle.viewAllBtnText}>View Files</Text>
            </TouchableOpacity>
          </View>

          {/* UPLOAD CONTAINER */}
          <ScrollView style={ScannedToTextStyle.upload}>
            <View
              style={
                darkMode === false
                  ? ScannedToTextStyle.uploadTop
                  : ScannedToTextStyle.uploadTopDark
              }>
              {file == null ? (
                <Image
                  style={ScannedToTextStyle.uploadImage}
                  source={uploadImg}
                />
              ) : (
                uriTourl &&
                // <View style={{backgroundColor: '#fff', borderRadius: 5}}>
                <Pdf
                  trustAllCerts={false}
                  source={{ uri: uriTourl }}
                  onLoadComplete={(numberOfPages, filePath) => {
                    setLoading(false);
                    setPdfLoading(false);
                    setLoadingPercent(0);
                    setTotalPageNumber(numberOfPages);
                  }}
                  onLoadProgress={percent => {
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
                  style={ScannedToTextStyle.uploadPdf}
                />
                // </View>
              )}

              {file !== null && pdfLoading === false ? (
                <View style={ScannedToTextStyle.pdfActions}>
                  <TouchableOpacity
                    // disabled={pdfLoading}
                    onPress={() => setModalVisible(true)}
                    style={ScannedToTextStyle.expandBtn}>
                    <Icons name="expand" color="#212121" />
                  </TouchableOpacity>
                  <Text
                    // disabled={pdfLoading}
                    onPress={() => {
                      setFile(null);
                    }}
                    style={ScannedToTextStyle.closeBtn}>
                    X
                  </Text>
                </View>
              ) : null}

              <View style={ScannedToTextStyle.toolDetails}>
                <Text style={ScannedToTextStyle.toolHeading}>
                  Image to Text
                </Text>
                <Text style={ScannedToTextStyle.toolDesc}>
                  Scan text from PDF/images to eliminate manual transcription.
                </Text>
              </View>
            </View>

            <View style={ScannedToTextStyle.uploadBottom}>
              <View style={ScannedToTextStyle.uploadButton}>
                <Button
                  customStyle={
                    darkMode == false
                      ? {
                        primaryButton: ScannedToTextStyle.firstBtn,
                        buttonText: ScannedToTextStyle.firstBtnText,
                      }
                      : {
                        primaryButtonDark: ScannedToTextStyle.firstBtnDark,
                        buttonTextDark: ScannedToTextStyle.firstBtnTextDark,
                      }
                  }
                  onPress={selectSingleFile}
                  text="Upload File"
                />
                <View>
                  <Text
                    style={
                      darkMode === false
                        ? ScannedToTextStyle.uploadFileType
                        : ScannedToTextStyle.uploadFileTypeDark
                    }>
                    Select the dodument from Document PDF & Images
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>
          <View style={ScannedToTextStyle.buttonContainer}>
            <Button onPress={() => handleScannedToText()} text="Convert" />
          </View>
        </View>

        {loading && <SpinnerCompo isVisible={loading} />}

        <PreviewerModal
          modalVisible={modalVisible}
          fileUrl={uriTourl}
          setModalVisible={setModalVisible}
          handleProcess={handleScannedToText}
          selectSingleFile={selectSingleFile}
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
