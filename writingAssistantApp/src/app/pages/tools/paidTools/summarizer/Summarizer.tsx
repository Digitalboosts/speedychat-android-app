import {
  View,
  Text,
  TextInput,
  Alert,
  ToastAndroid,
  TouchableOpacity,
  ScrollView,
  BackHandler,
  NativeModules,
} from 'react-native';
import React, {useEffect, useState} from 'react';

// third party libraries
import Pdf from 'react-native-pdf';
import {Image} from 'react-native-elements';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import DocumentPicker from 'react-native-document-picker';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';

// internal imports
import {SummarizerStyle} from './Summarizer.style';
import {Button} from '../../../../components/atoms/button/Button';
import {
  getAllPaidToolFiles,
  getUploadPreviewUrl,
  uploadSummarizerFile,
  uploadSummarizerText,
} from '../../../../redux/toolReducer/action';
import Icons from '../../../../components/icons/Icons';
const uploadImg = require('../../../../../assets/images/upload.webp');
import {RootStackParamList} from '../../../../navigations/BottomNavigation';
import {accessTokenFromRefresh} from '../../../../redux/authReducer/action';
import {SpinnerCompo} from '../../../../components/molecules/spinnerCompo/SpinnerCompo';
import PreviewerModal from '../../../../components/molecules/previewerModal/PreviewerModal';
import {LoadingPercent} from '../../../../components/atoms/loadingPercent/LoadingPercent';
import DisclaimerText from '../../../../components/atoms/disclaimerText/DisclaimerText';
import useRefreshToken from '../../../../components/atoms/handleRefreshToken/useRefreshToken';
import {Dispatch} from 'redux';
import useLogout from '../../../../hooks/useLogout';
import ShareButton from '../../../../components/atoms/ShareButton/ShareButton';
import LoginModal from '../../../../components/molecules/loginModal/LoginModal';
import UseUriToUrl from '../../../../hooks/useUriToUrl';

export default function Summarizer() {
  const {token, account, allMessage, user, isAuth} = useSelector(
    (store: any) => store.AuthReducer,
  );
  const [isModalVisible, setIsModalVisible] = useState(!isAuth);
  const [inputText, setInputText] = useState('');
  const {darkMode} = useSelector((store: any) => store.AppReducer);
  const [wordCount, setWordCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [isWidgetRoute, setIsWidgetRoute] = useState(false);
  const [uriTourl, setUriToUrl] = useState('');

  // FILE PREVIEW
  const [file, setFile] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [loadingPercent, setLoadingPercent] = useState(1);
  const [totalpageNumber, setTotalPageNumber] = useState(0);
  const [error, setError] = useState(false);
  const dispatch: Dispatch<any> = useDispatch();
  const refreshToken = useRefreshToken();
  const {handleLogout} = useLogout();
  console.log('token:', token);

  const price = allMessage
    .filter((tool: any) => tool.tool_name === 'Summarizer')
    .map((tool: any) => tool.price)[0];

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleCloseModal = () => {
    navigation.replace('Main');
  };

  const handleFieldChange = (text: string) => {
    setInputText(text);
    const words = text.trim().split(/\s+/);
    setWordCount(words.length);
  };

  const handleClose = () => {
    setPdfLoading(false);
    setLoadingPercent(0);
    setFile(null);
  };

  const selectSingleFile = async () => {
    setFile(null);
    setUriToUrl('');
    setTotalPageNumber(0);

    setModalVisible(false);
    if (inputText.trim() !== '') {
      Alert.alert('Please clear the text area before selecting a file.');
      return;
    }

    try {
      const allowedTypes = [
        DocumentPicker.types.images,
        DocumentPicker.types.pdf,
        DocumentPicker.types.plainText,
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
            {cancelable: true},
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
          // setLoading(false);
          console.log('Upload Response:', uploadResponse);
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
          console.log('uploadError:', uploadError);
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
              // setLoading(false);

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
    } catch (err) {}
  };

  // Start of Use the custom hook ------------------------------------------------------------
  const {updatedUrl} = UseUriToUrl(file?.uri);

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
          {cancelable: true},
        );
      } else if (totalpageNumber > 50) {
        Alert.alert(
          'Page Limit Exceeded',
          `You have uploaded a PDF with ${totalpageNumber} pages, but it should be 50 pages or fewer.`,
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
          {cancelable: true}, // Set the alert as cancelable here
        );
      }

      console.log('TotalPageNumber2:', totalpageNumber);
    }
  }, [updatedUrl, totalpageNumber]);
  useEffect(() => {
    console.log('error', error);
    if (error === true) {
      Alert.alert('please upload a valid file');
      setError(false);
    }
    setFile(null);
    setUriToUrl('');
    setTotalPageNumber(0);
  }, [error]);

  console.log('updatedUrl:', updatedUrl);

  // End of Use the custom hook ------------------------------------------------------------

  const performSummarizing = async () => {
    setInputText('');
    setUriToUrl('');

    navigation.navigate('AllFiles', {toolName: 'Summarizer', next: true});
    setFile(null);
    const formData = new FormData();
    formData.append('files', file);
    formData.append('filetype', 'summarizer');
    // formData.append('filetype', '');
    formData.append('language', JSON.stringify(['en']));

    try {
      const payload = {
        formData:
          file != null
            ? formData
            : {para: inputText, language: 'en', filetype: 'summarizer'},
        token: token.access,
      };

      let res: any;
      if (file == null) {
        res = await dispatch(uploadSummarizerText(payload));
      } else {
        res = await dispatch(uploadSummarizerFile(payload));
      }

      if (res.status <= 201) {
        setFile(null);
        ToastAndroid.showWithGravityAndOffset(
          res.data.msg,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      }
      // const hello = dispatch(
      //   getAllPaidToolFiles({ toolName: 'summarizer', token: token.access }),
      // );
    } catch (error) {
      handleError(error);
    }
  };

  const handleError = async (error: any) => {
    if (error.response) {
      const status = error.response.status;
      if (status === 401) {
        try {
          const newToken = await refreshToken();

          const formData = new FormData();
          formData.append('files', file);
          formData.append('filetype', 'summarizer');
          formData.append('language', JSON.stringify(['en']));

          const payload = {
            formData:
              file != null
                ? formData
                : {para: inputText, language: 'en', filetype: 'summarizer'},
            token: newToken.access,
          };

          let res: any;
          if (file == null) {
            res = await dispatch(uploadSummarizerText(payload));
          } else {
            res = await dispatch(uploadSummarizerFile(payload));
          }

          if (res.status <= 201) {
            setFile(null);
            setLoading(false);
            ToastAndroid.showWithGravityAndOffset(
              res.data.msg,
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50,
            );
          }
        } catch (refreshErr) {
          setLoading(false);
          handleLogout();
        }
      } else if (status === 402) {
        setLoading(false);
        Alert.alert(
          'Payment Required',
          'You need to make a payment to proceed.',
          [
            {text: 'Ok', style: 'cancel'},
            {text: 'Make Payment', onPress: () => handleTopup()},
          ],
          {cancelable: false},
        );
      } else if (status === 404 || 500) {
        setLoading(false);
        Alert.alert(
          'Error',
          `Something went wrong! Please try again`,
          [
            {text: 'Ok', style: 'cancel'},
            {text: 'Report', onPress: () => sendReport(error)},
          ],
          {cancelable: false},
        );
      } else if (status === 502) {
        setLoading(false);
        ToastAndroid.showWithGravityAndOffset(
          'Our server is experiencing heavy traffic. Please be patient.',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      } else {
        setLoading(false);
        Alert.alert(
          'Error',
          `Something went wrong! Please try again`,
          [
            {text: 'Ok', style: 'cancel'},
            {text: 'Report', onPress: () => sendReport(error)},
          ],
          {cancelable: false},
        );
      }
    } else {
      setLoading(false);
      Alert.alert(
        'Network Error',
        'Please check your internet connection and try again.',
        [
          {text: 'Ok', style: 'cancel'},
          {text: 'Report', onPress: () => sendReport(error)},
        ],
        {cancelable: false},
      );
    }
  };

  // https://script.google.com/a/macros/digitalboosts.com/s/AKfycbyPAIdok3ExL8gM46RZrhelCYDjEAtKFeQu-TqIQAv4U4Stsjj5eE6reuym3Xgmpxn0Dg/exec

  const sendReport = async (error: any) => {
    const errorDetails = {
      user: user.email, // Replace with actual user identifier
      tool: 'Summarizer',
      error: error.response.data.error,
    };

    try {
      const response = await fetch(
        'https://script.google.com/a/macros/digitalboosts.com/s/AKfycbyPAIdok3ExL8gM46RZrhelCYDjEAtKFeQu-TqIQAv4U4Stsjj5eE6reuym3Xgmpxn0Dg/exec',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(errorDetails),
        },
      );

      if (response.ok) {
        ToastAndroid.showWithGravityAndOffset(
          'Error report sent successfully.',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      } else {
        ToastAndroid.showWithGravityAndOffset(
          'Failed to send error report.',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      }
    } catch (error) {
      ToastAndroid.showWithGravityAndOffset(
        'Failed to send error report.',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
    }
  };

  const handleTopup = () => {
    navigation.navigate('TopUp', {previousScreen: 'Summarizer'});
  };

  const handleSummarizeNow = () => {
    if (file) {
      if (totalpageNumber >= 200) {
        Alert.alert(
          'Page Limit exceeded',
          `It should be less than 200 pages`,
          [
            {text: 'Cancel', style: 'cancel'},
            {text: 'Upload another', onPress: () => selectSingleFile()},
          ],
          {cancelable: false},
        );
      } else if (totalpageNumber * price <= account) {
        Alert.alert(
          'Credit Deduction Alert',
          `${price} credits per page will be deducted. Please confirm to proceed.`,
          [
            {text: 'Cancel', style: 'cancel'},
            {text: 'Confirm', onPress: () => performSummarizing()},
          ],
          {cancelable: false},
        );
      } else {
        Alert.alert(
          'InSufficient Credit Alert',
          `You have ${account} credits but you need ${
            totalpageNumber * price
          } credits. Please TopUp your wallet`,
          [
            {text: 'Cancel', style: 'cancel'},
            {text: 'Add Credits', onPress: () => handleTopup()},
          ],
          {cancelable: false},
        );
      }
    } else if (file === null && inputText !== '') {
      if (wordCount < 100) {
        Alert.alert('Minimum 100 words required');
      } else if (wordCount > 2000) {
        Alert.alert('Maximum word limit 2000 reached');
      } else {
        if (Math.ceil(wordCount / 200) * price > account) {
          Alert.alert(
            'InSufficient Credit Alert',
            `You have ${account} credits, but ${
              Math.ceil(wordCount / 200) * price
            } are required. Please add credits to continue.`,
            [
              {text: 'Cancel', style: 'cancel'},
              {text: 'Add Credits', onPress: () => handleTopup()},
            ],
            {cancelable: false},
          );
        } else {
          Alert.alert(
            'Credit Deduction Alert',
            wordCount < 200
              ? `${price} credits per page will be deducted. Please confirm to proceed.`
              : `Your document comprises ${wordCount} words. Deductions are calculated at ${price} credits per 200 words. Confirm to proceed with deductions as necessary`,
            [
              {text: 'Cancel', style: 'cancel'},
              {text: 'Confirm', onPress: () => performSummarizing()},
            ],
            {cancelable: false},
          );
        }
      }
    } else {
      Alert.alert('', 'Upload any file or type any value to proceed');
    }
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
      <View style={SummarizerStyle.container}>
        <View
          style={
            darkMode === false
              ? SummarizerStyle.container
              : SummarizerStyle.containerDark
          }>
          {/* ------------- HEADER -------------------------------- */}
          <View
            style={
              darkMode === false
                ? SummarizerStyle.heading
                : SummarizerStyle.headingDark
            }>
            <TouchableOpacity onPress={() => navigation.replace('Main')}>
              <Icons name="arrow-left" color="#ffffff" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('AllFiles', {toolName: 'Summarizer'})
              }
              style={
                darkMode === false
                  ? SummarizerStyle.viewAllBtn
                  : SummarizerStyle.viewAllBtnDark
              }>
              <Text style={SummarizerStyle.viewAllBtnText}>View Files</Text>
            </TouchableOpacity>
          </View>

          {/* UPLOAD CONTAINER */}
          <ScrollView style={SummarizerStyle.upload}>
            <View
              style={
                darkMode === false
                  ? SummarizerStyle.uploadTop
                  : SummarizerStyle.uploadTopDark
              }>
              {file == null ? (
                <Image style={SummarizerStyle.uploadImage} source={uploadImg} />
              ) : (
                // <View style={{ backgroundColor: '#fff', borderRadius: 5 }}>
                uriTourl && (
                  <Pdf
                    trustAllCerts={false}
                    // singlePage={true}
                    source={{uri: uriTourl}}
                    renderActivityIndicator={() => (
                      <LoadingPercent
                        loadingPercent={loadingPercent}
                        fontSize="2.5"
                      />
                    )}
                    onLoadComplete={(numberOfPages, filePath) => {
                      setLoading(false);
                      setPdfLoading(false);
                      setLoadingPercent(0);
                      setTotalPageNumber(numberOfPages);
                      console.log('numberOfPages:', numberOfPages);
                    }}
                    onError={error => {
                      console.log('chek', error);
                      setError(true);
                      setLoading(false);
                    }}
                    onLoadProgress={percent => {
                      setLoading(true);
                      setPdfLoading(true);
                      setLoadingPercent(percent);
                    }}
                    style={SummarizerStyle.uploadPdf}
                  />
                )
                // </View>
              )}

              {file !== null && pdfLoading === false ? (
                <View style={SummarizerStyle.pdfActions}>
                  <TouchableOpacity
                    // disabled={pdfLoading}
                    onPress={() => setModalVisible(true)}
                    style={SummarizerStyle.expandBtn}>
                    <Icons name="expand" color="#212121" />
                  </TouchableOpacity>
                  <Text
                    // disabled={pdfLoading}
                    onPress={() => {
                      setFile(null);
                    }}
                    style={SummarizerStyle.closeBtn}>
                    X
                  </Text>
                </View>
              ) : null}

              <View style={SummarizerStyle.toolDetails}>
                <Text style={SummarizerStyle.toolHeading}>Summarizer</Text>
                <Text style={SummarizerStyle.toolDesc}>
                  Convert your lengthy paragraphs into relevant information.
                </Text>
                {/* <ShareButton screenName="Summarizer" /> */}
              </View>
            </View>

            <View style={SummarizerStyle.uploadBottom}>
              <View style={SummarizerStyle.uploadButton}>
                <Button
                  customStyle={
                    darkMode == false
                      ? {
                          primaryButton: SummarizerStyle.firstBtn,
                          buttonText: SummarizerStyle.firstBtnText,
                        }
                      : {
                          primaryButtonDark: SummarizerStyle.firstBtnDark,
                          buttonTextDark: SummarizerStyle.firstBtnText,
                        }
                  }
                  onPress={() => selectSingleFile()}
                  text="Upload File"
                />
                <View>
                  <Text
                    style={
                      darkMode === false
                        ? SummarizerStyle.uploadFileType
                        : SummarizerStyle.uploadFileTypeDark
                    }>
                    PDF, TXT & Images
                  </Text>
                </View>
              </View>
              <View style={SummarizerStyle.orSeparator}>
                <Text
                  style={
                    darkMode === false
                      ? SummarizerStyle.uploadOr
                      : SummarizerStyle.uploadOrDark
                  }
                  ellipsizeMode="tail"
                  numberOfLines={1}>
                  - - - - - - - - - - - - - - - OR - - - - - - - - - - - - - - -
                </Text>
              </View>
              <TouchableOpacity
                onPress={() =>
                  file !== null ? Alert.alert('', 'Clear Upload first') : null
                }>
                <Text
                  style={
                    darkMode === false
                      ? SummarizerStyle.label
                      : SummarizerStyle.labelDark
                  }>
                  Enter Your Text Here - {inputText.trim().split(/\s+/).length}
                  /2000
                </Text>
                <TextInput
                  style={[
                    darkMode === false
                      ? SummarizerStyle.textAreaInput
                      : SummarizerStyle.textAreaInputDark,
                    {height: responsiveHeight(30)},
                  ]}
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                  value={inputText || ''}
                  onChangeText={text => {
                    handleFieldChange(text);
                    setInputText(text);
                  }}
                  editable={!file} // Disable text area when a file is uploaded
                />
              </TouchableOpacity>
            </View>
          </ScrollView>
          <View style={SummarizerStyle.btnContainer}>
            <Button
              customStyle={
                darkMode === false
                  ? {
                      primaryButton: SummarizerStyle.secondBtn,
                      buttonText: SummarizerStyle.secondBtnText,
                    }
                  : {
                      primaryButtonDark: SummarizerStyle.secondBtnDark,
                      buttonTextDark: SummarizerStyle.secondBtnTextDark,
                    }
              }
              onPress={() => handleSummarizeNow()}
              text="Summarize Now"
            />
            <DisclaimerText color="#1e1e1e" />
          </View>
        </View>

        {loading && <SpinnerCompo isVisible={loading} />}
        <PreviewerModal
          modalVisible={modalVisible}
          fileUrl={uriTourl}
          setModalVisible={setModalVisible}
          handleProcess={handleSummarizeNow}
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
