import {
  View,
  Text,
  ToastAndroid,
  Alert,
  TextInput,
  ScrollView,
  PermissionsAndroid,
  Keyboard,
  Linking,
} from 'react-native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { UploadFileStyle } from './UploadFile.style';
import DocumentPicker from 'react-native-document-picker';
import { useDispatch, useSelector } from 'react-redux';
import { Button } from '../../../components/atoms/button/Button';
import * as Api from '../../../redux/toolReducer/action';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigations/BottomNavigation';
import { Image } from 'react-native-elements';
import { SpinnerCompo } from '../../../components/molecules/spinnerCompo/SpinnerCompo';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { TouchableOpacity } from 'react-native';
import Clipboard from '@react-native-community/clipboard';
const uploadImg = require('../../../../assets/images/upload.webp');
import Icons from '../../../components/icons/Icons';
import useLogout from '../../../hooks/useLogout';
import { Dispatch } from 'redux';
import UseUriToUrl from '../../../hooks/useUriToUrl';
import Pdf from 'react-native-pdf';

export default function UploadFile({ route }: any) {
  const dispatch: Dispatch<any> = useDispatch();

  const [file, setFile] = useState(null);
  const [response, setResponse] = useState(null);
  const [uriTourl, setUriToUrl] = useState('');
  const [error, setError] = useState(false);
  const [inputText, setInputText] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [text, setText] = useState('');
  const [textHeading, setTextHeading] = useState('');
  const [loading, setLoading] = useState(false);
  const [barcodeRes, setBarcodeRes] = useState(null);
  const [permissionsGranted, setPermissionsGranted] = useState(false);
  const [isEncrypted, setIsEncrypted] = useState(false);
  const [password, setPassword] = useState('');
  const [totalpageNumber, setTotalPageNumber] = useState(0);
  const { isAuth, token, freeToken } = useSelector(
    (store: any) => store.AuthReducer,
  );
  const [errorDetails, setErrorDetails] = useState(null)
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const toolName = route.params.tool;
  const desc = route.params.desc;
  const scrollViewRef = useRef();
  const formData = new FormData();

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleFieldChange = (text: string) => {
    setInputText(text);
    const words = text.trim().split(/[^\w]+/);
    const filteredWords = words.filter(word => word !== '');
    setWordCount(filteredWords.length);
  };


  const handleFileUpload = async (payload: any) => {
    let apiFunction;
    switch (toolName) {
      // PAID TOOL
      case 'Barcode Scanner':
        apiFunction = Api.barcodeScanner;
        break;
      case 'Compress PDF':
        apiFunction = Api.compressPdf;
        break;
      case 'PDF to JPG':
        apiFunction = Api.pdfToJpg;
        break;
      case 'Text to PDF':
        apiFunction = Api.textToPdf;
        break;
      case 'Image to PDF':
        apiFunction = Api.imageToPdf;
        break;
      case 'PDF to Base64':
        apiFunction = Api.pdfToBase64;
        break;
      case 'Docs to PDF':
        apiFunction = Api.docstopdf;
        break;
      case 'Base64 to PDF':
        apiFunction = Api.base64ToPdf;
        break;
      case 'Unlock PDF':
        apiFunction = Api.unlockPdf;
        break;
      case 'ZIP Extractor':
        apiFunction = Api.zipExtractor;
        break;

      default:
        return;
    }

    setLoading(true);

    try {
      let res = await dispatch(apiFunction(payload, isAuth ? token.access : freeToken));
      await handleApiResponse(res);
    } catch (err: any) {
      console.log('Error:', err);
      if (err.response && err.response.status === 502) {
        setLoading(false);
        // ToastAndroid.showWithGravityAndOffset(
        //   'Our server is experiencing heavy traffic. Please be patient.',
        //   ToastAndroid.LONG,
        //   ToastAndroid.BOTTOM,
        //   25,
        //   50,
        // );
      } else if (err.response && err.response.status === 400) {
        setLoading(false);
        // ToastAndroid.showWithGravityAndOffset(
        //   err.response.data.error,
        //   ToastAndroid.LONG,
        //   ToastAndroid.BOTTOM,
        //   25,
        //   50,
        // );
      } else {
        setLoading(false);
        console.log("error checking:", err);
        // ToastAndroid.showWithGravityAndOffset(
        //   err.response.data.error,
        //   ToastAndroid.LONG,
        //   ToastAndroid.BOTTOM,
        //   25,
        //   50,
        // );
      }
    }
  };

  const handleApiResponse = async res => {
    setLoading(false);

    if (res.status <= 201) {
      if (toolName === 'Barcode Scanner') {
        setBarcodeRes(res?.data?.path);
      } else if (toolName === 'PDF to Base64') {
        navigation.navigate('DownloadFile', {
          toolResponse: res.data,
          toolName: toolName,
        });
      } else if (toolName === 'ZIP Extractor' || toolName === 'PDF to JPG') {
        navigation.navigate('DownloadMultiFiles', {
          toolResponse: res.data,
          toolName: toolName,
        });
      } else {
        navigation.navigate('DownloadFile', {
          toolResponse: res.data,
          toolName: toolName,
        });
      }
    }
  };

  const selectSingleFile = async () => {
    setError(false);
    setFile(null);
    setUriToUrl('');
    setTotalPageNumber(0);
    let allowedTypes;
    if (toolName === 'Barcode Scanner' || toolName === 'Image to PDF') {
      allowedTypes = [DocumentPicker.types.images];
    } else if (toolName === 'Docs to PDF') {
      allowedTypes = [DocumentPicker.types.doc, DocumentPicker.types.docx];
      // Only DOCX files
    } else if (toolName === 'ZIP Extractor') {
      allowedTypes = [DocumentPicker.types.zip];
    } else if (toolName === 'Base64 to PDF') {
      allowedTypes = [DocumentPicker.types.plainText];
    } else {
      allowedTypes = [DocumentPicker.types.pdf];
    }

    const res: any = await DocumentPicker.pick({
      type: allowedTypes,
      allowMultiSelection: toolName === 'Merge PDF' ? true : false,
    });

    console.log('resing:', res);

    const fileSizeInMB = res[0]?.size / (1024 * 1024);
    const fileType = res[0]?.type;

    const maxFileSizes = {
      'application/pdf': 50,
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 50,
      'application/zip': 50,
      'text/plain': 1,
    };

    const imageMaxSize = 10;

    if (
      (fileType.includes('image/') && fileSizeInMB > imageMaxSize) ||
      (maxFileSizes[fileType] && fileSizeInMB > maxFileSizes[fileType])
    ) {
      Alert.alert(
        '',
        `The file size exceeds ${maxFileSizes[fileType] || imageMaxSize
        } MB. Please upload a smaller file.`,
      );
      return;
    } else {
      setFile(res[0]);
      setResponse(res);
    }
  };

  const checkIsEncrypted = async () => {
    setIsEncrypted(false);
  };

  // Start of Use the custom hook ------------------------------------------------------------
  const { updatedUrl } = UseUriToUrl(file?.uri);

  console.log('updatedUrl:', updatedUrl);

  useEffect(() => {
    setUriToUrl(updatedUrl);
    if (totalpageNumber > 50) {
      Alert.alert(
        'Page Limit Exceeded',
        'It should be less than or equal to 50 pages',
        [
          {
            text: 'Cancel',
            onPress: () => {
              console.log('CLicked');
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

    if (
      !error &&
      response &&
      totalpageNumber <= 50 &&
      (totalpageNumber !== 0 ||
        toolName === 'Image to PDF' ||
        toolName === 'Barcode Scanner' ||
        toolName === 'Base64 to PDF' ||
        toolName === 'ZIP Extractor' ||
        toolName === 'Docs to PDF') &&
      (toolName !== 'PDF to JPG' ||
        toolName !== 'Compress PDF' ||
        toolName !== 'Merge PDF' ||
        toolName !== 'PDF Splitter' ||
        toolName !== 'PDF to Base64' ||
        toolName !== 'Unlock PDF')
    ) {
      if (toolName === 'Merge PDF') {
        if (totalpageNumber !== 0) {
          navigation.navigate('MergePdf', { pdf: response });
        }
      } else if (toolName === 'PDF Splitter') {
        if (totalpageNumber !== 0) {
          navigation.navigate('SplitPdf', { pdf: response });
        }
      } else if (toolName === 'Unlock PDF') {
        if (totalpageNumber !== 0) {
          // navigation.navigate()
        }
      } else {
        formData.append('files', response[0]);
      }

      const payload = {
        formData: formData,
        token: isAuth ? token.access : freeToken,
      };
      if (toolName === 'PDF to JPG') {
        if (response[0]?.size > 57671680) {
          Alert.alert('Please Upload less than 50MB');
          return;
        } else {
          handleFileUpload(payload);
        }
      } else if (toolName !== 'Compress PDF' && toolName !== 'Unlock PDF') {
        if (response[0]?.size > 57671680) {
          Alert.alert('Please Upload less than 50MB');
          return;
        } else {
          handleFileUpload(payload);
        }
      } else if (toolName === 'Compress PDF' && totalpageNumber !== 0) {
        Alert.alert(
          'Compress PDF',
          'Can be of same size even after Processing',
          [
            { text: 'Deny', style: 'cancel' },
            { text: 'Allow', onPress: () => handleFileUpload(payload) },
          ],
          { cancelable: false },
        );
      }
    }

    console.log('TotalPageNumber2:', totalpageNumber);
  }, [updatedUrl, totalpageNumber]);

  useEffect(() => {
    console.log('errorDetails', errorDetails);
    if (errorDetails?.message?.includes("Password required")) {
      setIsEncrypted(true);
    }
    if (error === true && !errorDetails?.message?.includes("Password required")) {
      Alert.alert('please upload a valid file');
      setError(false);
    }
    if (error === true && errorDetails?.message?.includes("Password required") && toolName !== "Unlock PDF") {
      Alert.alert(
        "Password-Protected PDF",
        "The PDF you uploaded is password-protected and cannot be processed. Please upload an unlocked PDF.",
        [{ text: "OK", style: "default" }]
      );
      setError(false);
    }
  }, [error]);

  const handleUnprotectedPdf = async () => {
    console.log("Unprotected PDF:", isEncrypted);

    if (!file) {
      console.log("No file selected.");
      return;
    }

    const formData = new FormData();
    formData.append('files', {
      uri: file?.uri,
      type: file?.type,
      name: file?.name,
    });

    const payload = {
      formData: formData,
      token: token.access,
    };

    setLoading(true);

    try {
      const uploadResponse: any = await dispatch(
        Api.getUploadPreviewUrl(payload)
      );

      console.log('Upload Response:', uploadResponse);

      if (uploadResponse.status <= 201) {
        setUriToUrl(uploadResponse.data.res_blob_url);
        ToastAndroid.showWithGravityAndOffset(
          uploadResponse?.data?.msg,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50
        );
        navigation.navigate('DownloadFile', {
          toolResponse: uploadResponse.data,
          toolName: toolName,
        });
        setFile(null);
        setErrorDetails(null)
        setIsEncrypted(false)
      }
    } catch (uploadError: any) {
      console.log('uploadError:', uploadError);
    } finally {
      setLoading(false); // ✅ Ensures loading state is reset even on failure
    }
  };


  console.log('updatedUrl:', updatedUrl);

  // End of Use the custom hook ------------------------------------------------------------

  const handleTextToPdf = () => {
    setLoading(true);
    const payload = {
      para: text,
      heading: textHeading,
    };

    dispatch(Api.textToPdf(payload, isAuth ? token.access : freeToken))
      .then(res => {
        setLoading(false);

        if (res.status <= 201) {
          navigation.navigate('DownloadFile', {
            blobUrl: res.data.msg,
            toolName: toolName,
          });

          ToastAndroid.showWithGravityAndOffset(
            res.data.msg,
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
        }
      })
      .catch(error => {
        ToastAndroid.showWithGravityAndOffset(
          error.error,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      });
  };

  const handleCopy = text => {
    Clipboard.setString(text);
  };

  const checkPermissions = async () => {
    try {
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.CAMERA,
      ]);

      console.log('granted permissions:', granted);

      const anyPermissionNeverAskAgain = Object.values(granted).includes(
        PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN,
      );
      const allPermissionsGranted = Object.values(granted).every(
        result => result === PermissionsAndroid.RESULTS.GRANTED,
      );

      console.log('allPermissionsGranted:', allPermissionsGranted);

      if (anyPermissionNeverAskAgain) {
        Alert.alert(
          'Permission Required',
          'Camera permission is necessary for this feature. Please enable it from settings.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => Linking.openSettings() },
          ],
        );
      } else if (!allPermissionsGranted) {
        Alert.alert(
          'Camera Permission Needed',
          'This app requires camera access to work properly. Please grant permission.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Try Again', onPress: () => checkPermissions() },
          ],
        );
      }

      setPermissionsGranted(allPermissionsGranted);
      return allPermissionsGranted; // Return the permission status
    } catch (error) {
      console.error('Permission check failed:', error);
      return false; // Return false if there's an error
    }
  };

  const handleScanQrCode = async () => {
    console.log('Checking permissions...');
    const granted = await checkPermissions(); // Await the result of checkPermissions
    console.log('granted:', granted);
    if (granted) {
      navigation.navigate('Scanner', {}); // Navigate only if permissions are granted
    } else {
      console.log('Permissions not granted');
    }
  };

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        if (scrollViewRef.current) {
          scrollViewRef.current.scrollToEnd({ animated: true });
        }
      },
    );

    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        if (scrollViewRef.current) {
          scrollViewRef.current.scrollTo({ y: 0, animated: true });
        }
      },
    );

    // Clean up listeners
    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  // UNLOCK PDF ----------------------------------
  const handleUnlockPdf = () => {
    if (password === "") {
      ToastAndroid.showWithGravityAndOffset(
        "Please enter your password",
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
      return;
    }
    if (error && errorDetails?.message?.includes("Password required")) {
      ToastAndroid.showWithGravityAndOffset(
        "Please enter your correct password",
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
      return;
    }
    setLoading(true);
    const formData = new FormData()
    formData.append('files', file);
    formData.append('password', password);

    const payload = {
      formData: formData,
      token: isAuth ? token.access : freeToken,
    };

    handleFileUpload(payload);
    setFile(null);
    setErrorDetails(null)
    setIsEncrypted(false)
    setPassword("")
  };

  return (
    <View
      style={
        darkMode === false
          ? UploadFileStyle.container
          : UploadFileStyle.containerDark
      }>
      {/* ------------- HEADER -------------------------------- */}
      <View
        style={
          darkMode === false
            ? UploadFileStyle.heading
            : UploadFileStyle.headingDark
        }>
        <Icons
          name="arrow-left"
          color="#ffffff"
          onPress={() => navigation.goBack()}
        />
      </View>

      {/* UPLOAD CONTAINER */}
      {toolName === 'Word Count' || toolName === 'Base64 to PDF' ? (
        <ScrollView style={UploadFileStyle.scrollUpload} ref={scrollViewRef}>
          <View
            style={
              darkMode === false
                ? UploadFileStyle.uploadTop
                : UploadFileStyle.uploadTopDark
            }>
            <Image style={UploadFileStyle.uploadImage} source={uploadImg} />
            <View style={UploadFileStyle.toolDetails}>
              <Text style={UploadFileStyle.toolHeading}>{toolName}</Text>
              {toolName === 'Base64 to PDF' ? (
                <Text style={UploadFileStyle.toolDesc}>
                  Convert your Base64 encoded files into PDF format with the
                  help of this tool.
                </Text>
              ) : (
                <Text style={UploadFileStyle.toolDesc}>
                  Effortlessly track your words and be relaxed from manual
                  counting burdens. Simplify your task with ease
                </Text>
              )}
            </View>
          </View>
          <View style={UploadFileStyle.wordCountUploadBottom}>
            {toolName === 'Word Count' ? (
              <View style={UploadFileStyle.uploadContainer}>
                <Text
                  style={
                    darkMode === false
                      ? UploadFileStyle.label
                      : UploadFileStyle.labelDark
                  }>
                  Enter Here
                </Text>
                <TextInput
                  style={
                    darkMode === false
                      ? UploadFileStyle.wcTextAreaInput
                      : UploadFileStyle.wcTextAreaInputDark
                  }
                  multiline
                  numberOfLines={20}
                  textAlignVertical="top"
                  value={inputText}
                  onChangeText={handleFieldChange}
                />
              </View>
            ) : toolName === 'Base64 to PDF' ? (
              <View style={UploadFileStyle.uploadContainer}>
                <Button
                  customStyle={
                    darkMode === false
                      ? {
                        primaryButton: UploadFileStyle.firstBtn,
                        buttonText: UploadFileStyle.firstBtnText,
                      }
                      : {
                        primaryButtonDark: UploadFileStyle.firstBtnDark,
                        buttonTextDark: UploadFileStyle.firstBtnTextDark,
                      }
                  }
                  onPress={selectSingleFile}
                  text="Upload File"
                />
                <View>
                  <Text
                    style={
                      darkMode === false
                        ? UploadFileStyle.uploadFileType
                        : UploadFileStyle.uploadFileTypeDark
                    }>
                    Select the document from Document PDF
                  </Text>
                  <Text></Text>
                </View>
              </View>
            ) : null}
          </View>
        </ScrollView>
      ) : (
        <View style={UploadFileStyle.upload}>
          <View
            style={
              darkMode === false
                ? UploadFileStyle.uploadTop
                : UploadFileStyle.uploadTopDark
            }>
            <Image style={UploadFileStyle.uploadImage} source={uploadImg} />
            <View style={UploadFileStyle.toolDetails}>
              <Text style={UploadFileStyle.toolHeading}>{toolName}</Text>
              <Text style={UploadFileStyle.toolDesc}>{desc}</Text>
            </View>
          </View>
          <View style={UploadFileStyle.wordCountUploadBottom}>
            {toolName === 'Text to PDF' ? (
              <View style={UploadFileStyle.uploadContainer}>
                <TextInput
                  placeholder="Enter your heading"
                  style={UploadFileStyle.input}
                  onChangeText={text => setTextHeading(text)}
                />

                <TextInput
                  style={UploadFileStyle.textAreaInput}
                  multiline
                  numberOfLines={7}
                  textAlignVertical="top"
                  onChangeText={text => setText(text)}
                  placeholder="Enter your Text"
                />
                <Button onPress={handleTextToPdf} text="Generate PDF" />
              </View>
            ) : toolName === 'PDF to Base64' ? (
              <View style={UploadFileStyle.uploadButton}>
                <Button
                  customStyle={
                    darkMode === false
                      ? {
                        primaryButton: UploadFileStyle.firstBtn,
                        buttonText: UploadFileStyle.firstBtnText,
                      }
                      : {
                        primaryButtonDark: UploadFileStyle.firstBtnDark,
                        buttonTextDark: UploadFileStyle.firstBtnTextDark,
                      }
                  }
                  onPress={selectSingleFile}
                  text="Upload File"
                />
                <View>
                  <Text
                    style={
                      darkMode === false
                        ? UploadFileStyle.uploadFileType
                        : UploadFileStyle.uploadFileTypeDark
                    }>
                    Select the document from Document PDF
                  </Text>
                  <Text></Text>
                </View>
              </View>
            ) : toolName === 'Barcode Scanner' ? (
              <View style={UploadFileStyle.uploadButton}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: responsiveWidth(2),
                  }}>
                  <Button
                    customStyle={
                      darkMode === false
                        ? {
                          primaryButton: UploadFileStyle.uploadBarcodeBtn,
                          buttonText: UploadFileStyle.firstBtnText,
                        }
                        : {
                          primaryButtonDark:
                            UploadFileStyle.uploadBarcodeBtnDark,
                          buttonTextDark: UploadFileStyle.firstBtnTextDark,
                        }
                    }
                    onPress={selectSingleFile}
                    text="Upload"
                  />
                  <Button
                    customStyle={
                      darkMode === false
                        ? {
                          primaryButton: UploadFileStyle.uploadBarcodeBtn,
                          buttonText: UploadFileStyle.firstBtnText,
                        }
                        : {
                          primaryButtonDark:
                            UploadFileStyle.uploadBarcodeBtnDark,
                          buttonTextDark: UploadFileStyle.firstBtnTextDark,
                        }
                    }
                    onPress={handleScanQrCode}
                    text="Scan"
                  />
                </View>

                <View>
                  <Text
                    style={
                      darkMode === false
                        ? UploadFileStyle.uploadFileType
                        : UploadFileStyle.uploadFileTypeDark
                    }>
                    Click barcode photo or choose from Gallery {'\n'}JPG, JPEG,
                    PNG
                  </Text>
                </View>
                {barcodeRes == null ? null : (
                  <View style={UploadFileStyle.barcodeResContainer}>
                    <Text style={UploadFileStyle.barcodeResText}>
                      Type: {barcodeRes[0]?.type}
                    </Text>
                    <TouchableOpacity
                      onPress={() => handleCopy(barcodeRes[0]?.text)}>
                      <Text style={UploadFileStyle.barcodeResText}>
                        Content: {barcodeRes[0]?.text}
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            ) : toolName === 'Compress PDF' ? (
              <View style={UploadFileStyle.uploadButton}>
                <Button
                  customStyle={
                    darkMode === false
                      ? {
                        primaryButton: UploadFileStyle.firstBtn,
                        buttonText: UploadFileStyle.firstBtnText,
                      }
                      : {
                        primaryButtonDark: UploadFileStyle.firstBtnDark,
                        buttonTextDark: UploadFileStyle.firstBtnTextDark,
                      }
                  }
                  onPress={selectSingleFile}
                  text="Upload File"
                />
                <View>
                  <Text
                    style={
                      darkMode === false
                        ? UploadFileStyle.uploadFileType
                        : UploadFileStyle.uploadFileTypeDark
                    }>
                    Select the document from Document PDF
                  </Text>
                  <Text></Text>
                </View>
              </View>
            ) : toolName === 'Merge PDF' ? (
              <View style={UploadFileStyle.uploadButton}>
                <Button
                  customStyle={
                    darkMode === false
                      ? {
                        primaryButton: UploadFileStyle.firstBtn,
                        buttonText: UploadFileStyle.firstBtnText,
                      }
                      : {
                        primaryButtonDark: UploadFileStyle.firstBtnDark,
                        buttonTextDark: UploadFileStyle.firstBtnTextDark,
                      }
                  }
                  onPress={selectSingleFile}
                  text="Upload File"
                />
                <View>
                  <Text
                    style={
                      darkMode === false
                        ? UploadFileStyle.uploadFileType
                        : UploadFileStyle.uploadFileTypeDark
                    }>
                    Select the document from Document PDF
                  </Text>
                  <Text></Text>
                </View>
              </View>
            ) : toolName === 'PDF to JPG' ? (
              <View style={UploadFileStyle.uploadButton}>
                <Button
                  customStyle={
                    darkMode === false
                      ? {
                        primaryButton: UploadFileStyle.firstBtn,
                        buttonText: UploadFileStyle.firstBtnText,
                      }
                      : {
                        primaryButtonDark: UploadFileStyle.firstBtnDark,
                        buttonTextDark: UploadFileStyle.firstBtnTextDark,
                      }
                  }
                  onPress={selectSingleFile}
                  text="Upload File"
                />
                <View>
                  <Text
                    style={
                      darkMode === false
                        ? UploadFileStyle.uploadFileType
                        : UploadFileStyle.uploadFileTypeDark
                    }>
                    Select the document from Document PDF
                  </Text>
                </View>
              </View>
            ) : toolName === 'Image to PDF' ? (
              <View style={UploadFileStyle.uploadButton}>
                <Button
                  customStyle={
                    darkMode === false
                      ? {
                        primaryButton: UploadFileStyle.firstBtn,
                        buttonText: UploadFileStyle.firstBtnText,
                      }
                      : {
                        primaryButtonDark: UploadFileStyle.firstBtnDark,
                        buttonTextDark: UploadFileStyle.firstBtnTextDark,
                      }
                  }
                  onPress={selectSingleFile}
                  text="Upload File"
                />
                <View>
                  <Text
                    style={
                      darkMode === false
                        ? UploadFileStyle.uploadFileType
                        : UploadFileStyle.uploadFileTypeDark
                    }>
                    Select the document from Document {'\n'} JPG, JPEG, PNG
                  </Text>
                </View>
              </View>
            ) : toolName === 'PDF Splitter' ? (
              <View style={UploadFileStyle.uploadButton}>
                <Button
                  customStyle={
                    darkMode === false
                      ? {
                        primaryButton: UploadFileStyle.firstBtn,
                        buttonText: UploadFileStyle.firstBtnText,
                      }
                      : {
                        primaryButtonDark: UploadFileStyle.firstBtnDark,
                        buttonTextDark: UploadFileStyle.firstBtnTextDark,
                      }
                  }
                  onPress={selectSingleFile}
                  text="Upload File"
                />
                <View>
                  <Text
                    style={
                      darkMode === false
                        ? UploadFileStyle.uploadFileType
                        : UploadFileStyle.uploadFileTypeDark
                    }>
                    Select the document from Document PDF
                  </Text>
                  <Text></Text>
                </View>
              </View>
            ) : toolName === 'Docs to PDF' ? (
              <View style={UploadFileStyle.uploadButton}>
                <Button
                  customStyle={
                    darkMode === false
                      ? {
                        primaryButton: UploadFileStyle.firstBtn,
                        buttonText: UploadFileStyle.firstBtnText,
                      }
                      : {
                        primaryButtonDark: UploadFileStyle.firstBtnDark,
                        buttonTextDark: UploadFileStyle.firstBtnTextDark,
                      }
                  }
                  onPress={selectSingleFile}
                  text="Upload File"
                />
                <View>
                  <Text
                    style={
                      darkMode === false
                        ? UploadFileStyle.uploadFileType
                        : UploadFileStyle.uploadFileTypeDark
                    }>
                    Select the document from Document {'\n'}DOCX, DOC
                  </Text>
                </View>
              </View>
            ) : toolName === 'ZIP Extractor' ? (
              <View style={UploadFileStyle.uploadButton}>
                <Button
                  customStyle={
                    darkMode === false
                      ? {
                        primaryButton: UploadFileStyle.firstBtn,
                        buttonText: UploadFileStyle.firstBtnText,
                      }
                      : {
                        primaryButtonDark: UploadFileStyle.firstBtnDark,
                        buttonTextDark: UploadFileStyle.firstBtnTextDark,
                      }
                  }
                  onPress={selectSingleFile}
                  text="Upload File"
                />
                <View>
                  <Text
                    style={
                      darkMode === false
                        ? UploadFileStyle.uploadFileType
                        : UploadFileStyle.uploadFileTypeDark
                    }>
                    Select the document from Document ZIP
                  </Text>
                </View>
              </View>
            ) : toolName === 'Unlock PDF' ? (
              <View style={UploadFileStyle.uploadButton}>
                {file === null ? (
                  <>
                    <Button
                      customStyle={
                        darkMode === false
                          ? {
                            primaryButton: UploadFileStyle.firstBtn,
                            buttonText: UploadFileStyle.firstBtnText,
                          }
                          : {
                            primaryButtonDark: UploadFileStyle.firstBtnDark,
                            buttonTextDark: UploadFileStyle.firstBtnTextDark,
                          }
                      }
                      onPress={selectSingleFile}
                      text="Upload File"
                    />
                    <View>
                      <Text
                        style={
                          darkMode === false
                            ? UploadFileStyle.uploadFileType
                            : UploadFileStyle.uploadFileTypeDark
                        }>
                        Select the document from Document PDF
                      </Text>
                    </View>
                  </>
                ) : (file && !isEncrypted) ? (
                  <>
                    <Text
                      style={
                        darkMode === false
                          ? UploadFileStyle.infoText
                          : UploadFileStyle.infoTextDark
                      }>
                      This PDF is not password-protected. Do you still want to proceed?
                    </Text>

                    <Button
                      customStyle={
                        darkMode === false
                          ? {
                            primaryButton: UploadFileStyle.proceedBtn,
                            buttonText: UploadFileStyle.firstBtnText,
                          }
                          : {
                            primaryButtonDark: UploadFileStyle.proceedBtnDark,
                            buttonTextDark: UploadFileStyle.firstBtnTextDark,
                          }
                      }
                      onPress={handleUnprotectedPdf} // ✅ Proceed action
                      text="Proceed"
                    />

                    <Button
                      customStyle={
                        darkMode === false
                          ? {
                            primaryButton: UploadFileStyle.uploadAnotherBtn,
                            buttonText: UploadFileStyle.uploadAnotherBtnText,
                          }
                          : {
                            primaryButtonDark: UploadFileStyle.uploadAnotherBtnDark,
                            buttonTextDark: UploadFileStyle.uploadAnotherBtnTextDark,
                          }
                      }
                      onPress={selectSingleFile} // ✅ Function to upload another file
                      text="Upload Another"
                    />
                  </>

                ) : (
                  <>
                    <TextInput
                      style={
                        darkMode === false
                          ? UploadFileStyle.unlockPdfInputBox
                          : UploadFileStyle.unlockPdfInputBoxDark
                      }
                      value={password}
                      onChangeText={(text) => setPassword(text)}
                      placeholder="Enter PDF Password"
                      placeholderTextColor={darkMode ? "#ccc" : "#888"}
                    />

                    <Button
                      customStyle={
                        darkMode === false
                          ? {
                            primaryButton: UploadFileStyle.proceedBtn,
                            buttonText: UploadFileStyle.firstBtnText,
                          }
                          : {
                            primaryButtonDark: UploadFileStyle.proceedBtnDark,
                            buttonTextDark: UploadFileStyle.firstBtnTextDark,
                          }
                      }
                      onPress={handleUnlockPdf}
                      text="Unlock Now"
                    />
                  </>
                )}
              </View>

            ) : null}
          </View>
        </View>
      )}
      {loading && <SpinnerCompo isVisible={loading} />}
      {/* </View> */}
      {toolName === 'Word Count' && (
        <View style={UploadFileStyle.wordCountTextContainer}>
          <Text style={UploadFileStyle.wordCountText}>
            Word Count: {wordCount}
          </Text>
        </View>
      )}
      <View style={{ backfaceVisibility: 'hidden' }}>
        {updatedUrl &&
          toolName !== 'Image to PDF' &&
          toolName !== 'Barcode Scanner' &&
          toolName != 'Base64 to PDF' &&
          toolName != 'ZIP Extractor' &&
          toolName !== 'Docs to PDF' && (
            <Pdf
              trustAllCerts={false}
              source={{ uri: updatedUrl }}
              onLoadComplete={(numberOfPages, filePath) => {
                setLoading(false);
                setTotalPageNumber(numberOfPages);
                setError(false);
                // setErrorDetails(null);
                setIsEncrypted(false)
              }}
              onLoadProgress={() => {
                setLoading(true);
              }}
              onError={error => {
                console.log('Check error:', error);
                setError(true);
                setErrorDetails(error)
                setLoading(false);
              }}
              password={password}
              style={{
                width: responsiveWidth(20),
                height: responsiveHeight(12),
                borderRadius: 5,
                marginTop: 1,
                position: 'absolute',
                zIndex: -1,
              }}
            />
          )}
      </View>
    </View>
  );
}
