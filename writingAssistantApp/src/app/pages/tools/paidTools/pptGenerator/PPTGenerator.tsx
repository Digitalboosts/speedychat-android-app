import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Modal,
  TouchableOpacity,
  FlatList,
  ToastAndroid,
  Alert,
  ScrollView,
  NativeModules,
} from 'react-native';

// third party libraries
import Pdf from 'react-native-pdf';
import { Image } from 'react-native-elements';
import Entypo from 'react-native-vector-icons/Entypo';
import { useDispatch, useSelector } from 'react-redux';
import { BlurView } from '@react-native-community/blur';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import DocumentPicker from 'react-native-document-picker';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// internal imports
import {
  getAllTemp,
  getUploadPreviewUrl,
  postPPTDetails,
} from '../../../../redux/toolReducer/action';
import Icons from '../../../../components/icons/Icons';
import { PPTGeneratorStyle } from './PPTGenerator.style';
import { Button } from '../../../../components/atoms/button/Button';
import { HeaderTwo } from '../../../../components/atoms/headerTwo/HeaderTwo';
import { accessTokenFromRefresh } from '../../../../redux/authReducer/action';
import { RootStackParamList } from '../../../../navigations/BottomNavigation';
import { SpinnerCompo } from '../../../../components/molecules/spinnerCompo/SpinnerCompo';
import PreviewerModal from '../../../../components/molecules/previewerModal/PreviewerModal';
import { LoadingPercent } from '../../../../components/atoms/loadingPercent/LoadingPercent';
import DisclaimerText from '../../../../components/atoms/disclaimerText/DisclaimerText';
import useRefreshToken from '../../../../components/atoms/handleRefreshToken/useRefreshToken';
import { Dispatch } from 'redux';
import useLogout from '../../../../hooks/useLogout';
import LoginModal from '../../../../components/molecules/loginModal/LoginModal';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import UseUriToUrl from '../../../../hooks/useUriToUrl';
import axios from 'axios';
const uploadImg = require('../../../../../assets/images/upload.webp');
import config from '../../../../../../config/index';
import AsyncStorage from '@react-native-async-storage/async-storage';
const API_KEY = config.REACT_APP_API_BASE_URL

type RouteParams = {
  draftId: string; // Define the expected type of draftId
};

export default function PPTGenerator() {
  const refreshToken = useRefreshToken();
  const dispatch: Dispatch<any> = useDispatch();
  const { handleLogout } = useLogout();
  const route = useRoute();
  // console.log('Route params:', route?.params);
  const draftId = route?.params?.draftId;
  console.log("draft id: " + draftId);

  const { token, allMessage, account, isAuth } = useSelector(
    (store: any) => store.AuthReducer,
  );
  const { pptTemp } = useSelector((store: any) => store.ToolReducer);
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const [showTemplates, setShowTemplates] = useState(false);
  const [selectTemplate, setSelectTemplate] = useState(
    pptTemp[0]?.template_blob_url,
  );
  const [selectTemplateName, setSelectTemplateName] = useState(
    pptTemp.length > 0 ? pptTemp[0]?.template_name : '',
  );
  const [uploadFileBtnText, setUploadFileBtnText] = useState('Upload File');
  const [presentationTitle, setPresentationTitle] = useState('');
  const [presenterName, setPresenterName] = useState('');
  const [numberOfSlides, setNumberOfSlides] = useState('');
  const [userText, setUserText] = useState('');
  const [fileSelected, setFileSelected] = useState({});
  const [textAreaDisabled, setTextAreaDisabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [loadingPercent, setLoadingPercent] = useState(1);
  const [totalpageNumber, setTotalPageNumber] = useState(0);
  const [slideRange, setSlideRange] = useState(0);
  const [error, setError] = useState(false);
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const [draftData, setDraftData] = useState([]);
  const [selectedDraft, setSelectedDraft] = useState(null);
  const price = allMessage
    .filter((tool: any) => tool.tool_name === 'PPT Generator')
    .map(tool => tool.price)[0];

  const [modalVisible, setModalVisible] = useState(false);
  const [isWidgetRoute, setIsWidgetRoute] = useState(false);
  const [file, setFile] = useState(null);
  const [uriTourl, setUriToUrl] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(!isAuth);
  const formData = new FormData();


  useEffect(() => {
    const fetchDrafts = async () => {
      try {
        const savedDrafts = await AsyncStorage.getItem('drafts');
        setDraftData(savedDrafts ? JSON.parse(savedDrafts) : []);
      } catch (error) {
        console.error('Error loading drafts:', error);
      }
    };
    fetchDrafts();
  }, []);
  useEffect(() => {
    if (file) {
      setUploadFileBtnText(file?.name)
    }
  }, [file])
  useEffect(() => {
    if (draftData && draftId) {
      const foundDraft: any = draftData.find((draft: any) => String(draft.id) === String(draftId));
      setSelectedDraft(foundDraft);
    }
  }, [draftData, draftId]);

  useEffect(() => {
    if (selectedDraft?.files) {
      setFile(selectedDraft?.files)
    }
    if (selectedDraft) {
      setPresentationTitle(selectedDraft?.title);
      setPresenterName(selectedDraft?.presenter_name);
      setUserText(selectedDraft?.user_text);
      setNumberOfSlides(selectedDraft?.number_of_slide);
    }
  }, [selectedDraft]);

  console.log("selectedDraft:", selectedDraft)
  console.log("selectTemplateName:", selectTemplateName)

  // const getBinaryDataFromLocalStorage = () => {
  //   const base64String = selectedDraft?.files;
  //   if (base64String) {
  //     // Decode Base64 string
  //     const byteString = atob(base64String.split(',')[1]); // Decode Base64 to binary string
  //     const mimeString = base64String.split(',')[0].split(':')[1].split(';')[0]; // Extract MIME type
  //     const binaryData = new Uint8Array(byteString.length); // Create Uint8Array for binary data

  //     console.log('binaryData:', binaryData);
  //     for (let i = 0; i < byteString.length; i++) {
  //       binaryData[i] = byteString.charCodeAt(i); // Fill Uint8Array with binary data
  //     }

  //     // Create a Blob object with the binary data and MIME type
  //     const fileObject = new Blob([binaryData], { type: mimeString });

  //     console.log('Retrieved File Object:', fileObject);
  //     return fileObject; // Return the file object
  //   }

  //   console.log('No file found in localStorage.');
  //   return null;
  // };



  // Temporrary Debug Code
  console.log('draftData:', draftData);
  console.log('selectedDraft:', selectedDraft);
  console.log('file:', file);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleCloseModal = () => {
    navigation.replace('Main');
  };

  const handleClose = () => {
    setFile(null);
    setUploadFileBtnText('Choose File');
    setSlideRange(0);
  };

  // console.log('filePage2:', totalpageNumber);


  const selectSingleFile = async () => {
    setFile(null);
    setUriToUrl('');
    setTotalPageNumber(0);
    setModalVisible(false);
    if (userText.trim() === '') {
      const allowedTypes = [DocumentPicker.types.pdf];
      const res: any = await DocumentPicker.pick({
        type: allowedTypes,
      });

      setFile(res[0]);

      console.log("filezz:", res)
    }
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
        'It should be less than or equal to 50 pages',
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
    // console.log('TotalPageNumber2:', totalpageNumber);
  }, [updatedUrl, totalpageNumber]);

  useEffect(() => {
    // console.log("error", error)
    if (error === true) {
      Alert.alert("please upload a valid file");
      setError(false);
    }
    setUploadFileBtnText("Upload File")
    setFile(null);
    setUriToUrl('');
    setTotalPageNumber(0);
  }, [error])


  // console.log('updatedUrl:', updatedUrl);

  // End of Use the custom hook ------------------------------------------------------------

  const checkIsServerBusy = async () => {
    try {
      // Request processing for GET request
      const response = await axios.get(`${API_KEY}get/status/count/?doc_type=ppt_data`, {
        headers: {
          Authorization: `Bearer ${token.access}`, // Replace "Bearer" with your scheme if different
          'Content-Type': 'application/json',
        },
      });
      console.log('Status Result:', response); // Assuming response is JSON
      // console.log('Status Result:', response.data.processing_count); // Assuming response is JSON
      return response?.data?.permission;
    } catch (error) {
      console.error('Error checking server status:', error);
      ToastAndroid.showWithGravityAndOffset(
        "Unable to check server status. Please try again later.",
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
      throw error; // Re-throw error to stop further execution
    }
  };

  const handleSaveDraft = async (availableFile: any) => {
    // Implement your save draft logic here
    console.log('Saving as draft...');
    setIsModalVisible(false);
    await saveAsDraft(availableFile);
    // Call the function to save as draft (e.g., saveDraft())
  };
  const saveAsDraft = async (availableFile: any) => {
    console.log('Saving', availableFile);
    try {
      const drafts = await AsyncStorage.getItem('drafts');
      const existingDrafts = drafts ? JSON.parse(drafts) : [];

      const newDraft = {
        status: 'draft',
        id: Date.now(),
        title: presentationTitle,
        user_text: userText,
        presentation_title: presentationTitle,
        number_of_slide: numberOfSlides,
        presenter_name: presenterName,
        template_choice: selectTemplateName,
        insert_image: true,
      };

      if (userText === '' && availableFile) {
        console.log("hello");
        newDraft.files = availableFile;
      }

      console.log('newDraft:', newDraft);
      console.log('existingDrafts:', existingDrafts);

      // Function to remove 'id' from an object for comparison
      const removeId = (obj: any) => {
        const { id, ...rest } = obj;
        return rest;
      };

      // Deep comparison function
      const deepEqual = (obj1: any, obj2: any) => {
        return Object.keys(obj1).every((key) => obj1[key] === obj2[key]) &&
          Object.keys(obj2).every((key) => obj1[key] === obj2[key]);
      };

      // Check if a draft with the same content already exists
      const isDuplicate = existingDrafts.some((draft: any) =>
        deepEqual(removeId(draft), removeId(newDraft))
      );

      console.log("isDuplicate:", isDuplicate);

      if (isDuplicate) {
        ToastAndroid.showWithGravityAndOffset(
          'Your work has been saved as a draft',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
        return;
      }

      // Add the new draft to the existing drafts
      existingDrafts.push(newDraft);

      // Save the updated drafts array back to local storage
      await AsyncStorage.setItem('drafts', JSON.stringify(existingDrafts));

      // Show a success toast
      ToastAndroid.showWithGravityAndOffset(
        'Your work has been saved as a draft',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
    } catch (error) {
      console.error('Error saving draft:', error);
      ToastAndroid.showWithGravityAndOffset(
        'Failed to save as draft. Please try again.',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
    } finally {
      setIsPopupVisible(false);
    }
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const performPPTGenerating = async () => {
    const serverPermission = await checkIsServerBusy(); // Ensure checkIsServerBusy() is awaited
    console.log('status: ', serverPermission);
    if (serverPermission === false) {
      Alert.alert(
        'Server is Busy',
        'The server is currently handling multiple requests. What would you like to do?',
        [
          {
            text: 'Cancel',
            onPress: () => {
              console.log("CLicked")

            },
          },
          {
            text: 'Save as draft',
            onPress: () => {
              handleSaveDraft(file);
            },
          },
        ],
        { cancelable: true },
      );
      return;
    }
    formData.append('presentation_title', presentationTitle);
    formData.append('presenter_name', presenterName);
    formData.append('number_of_slide', numberOfSlides);
    formData.append('template_choice', selectTemplateName);
    formData.append('user_text', userText);
    formData.append('insert_image', false);

    if (file) {
      formData.append('files', file);
    }

    const payload = {
      formData: formData,
      token: token.access,
    };

    console.log('formData:', formData);

    // Reset form fields
    setPresentationTitle('');
    setPresenterName('');
    setNumberOfSlides('');
    setUserText('');
    setFileSelected({});
    setFile(null);
    setUploadFileBtnText('Choose File');
    setSlideRange(0);

    console.log("payload:", payload);

    navigation.navigate('AllFiles', { toolName: 'PPT Generator', next: true });

    try {
      const res: any = await dispatch(postPPTDetails(payload));



      if (res.status <= 201) {
        // Handle success if status code is less than or equal to 201
        ToastAndroid.showWithGravityAndOffset(
          res.data.msg,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      }
    } catch (error: any) {
      console.log("error:", error);

      if (
        error.response &&
        error.response.data.error === 'Insufficient Funds, Please Recharge.'
      ) {
        Alert.alert(
          'InSufficient Credit Alert',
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
          const payload = {
            formData: formData,
            token: newToken.access,
          };
          const newRes: any = await dispatch(postPPTDetails(payload));
          if (newRes.status <= 201) {
            ToastAndroid.showWithGravityAndOffset(
              newRes.data.msg,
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
      } else if (error.response && error.response.status === 502) {
        setLoading(false);
        ToastAndroid.showWithGravityAndOffset(
          'Our server is experiencing heavy traffic. Please be patient.',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      } else if (error.response && error.response.status === 504) {
        ToastAndroid.showWithGravityAndOffset(
          'File Processed Successfully',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );

      } else {
        Alert.alert('Error', 'An error occurred while uploading the file.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleTopup = () => {
    navigation.navigate('TopUp', { previousScreen: 'PPTGenerator' });
  };

  const handleGeneratePPT = () => {
    if (userText) {
      const wordCount = userText.trim().split(/\s+/).length; // Count words in userText

      if (wordCount < 3) {
        Alert.alert(
          "Invalid Text/Prompt Length",
          "Please enter at least 3 words in the text/prompt area!"
        );
        return;
      }
    }
    if (
      presentationTitle.trim() === '' ||
      presenterName.trim() === '' ||
      numberOfSlides.trim() === '' ||
      (file === false && userText.trim() === '')
    ) {
      Alert.alert('Missing Information', 'Please fill in all required fields.');
      return;
    }
    if (numberOfSlides < 10 || numberOfSlides > 21) {
      Alert.alert(
        "Invalid Slide Count",
        "Please enter a number between 10 and 21."
      );
      return;
    }

    if (file === null && userText !== "") {

    }
    if (file != null || userText != '') {
      if (userText.trim().split(/\s+/).length >= 10000) {
        Alert.alert(
          '',
          'You have exceeded the word limit of 9999. Please reduce the word count to proceed',
        );
        return;
      }

      if (numberOfSlides * price > account) {
        Alert.alert(
          'InSufficient Credit Alert',
          `You have ${account} credit, but ${numberOfSlides * price
          } are required. Please add credits to proceed.`,
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Add Credits', onPress: () => handleTopup() },
          ],
          { cancelable: false },
        );
      } else {
        Alert.alert(
          'Credit Deduction Alert',
          `${price} credits per slide will be deducted whereas the First and last slides are free. Please confirm to proceed.`,
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Confirm', onPress: () => performPPTGenerating() },
          ],
          { cancelable: false },
        );
      }
    } else {
      Alert.alert('Upload any file or type any value to proceed');
    }
  };

  const Templates = () => {
    return (
      <Modal visible={showTemplates} animationType="slide" transparent={true}>
        <View style={PPTGeneratorStyle.modalContainer}>
          <BlurView
            style={PPTGeneratorStyle.blurView}
            blurType="dark"
            blurAmount={4}
          />
          <View
            style={
              darkMode === false
                ? PPTGeneratorStyle.modal
                : PPTGeneratorStyle.modalDark
            }>
            <View style={PPTGeneratorStyle.modalHeadingContainer}>
              <Text
                style={
                  darkMode === false
                    ? PPTGeneratorStyle.modalHeading
                    : PPTGeneratorStyle.modalHeadingDark
                }>
                Choose Template
              </Text>
              <TouchableOpacity onPress={() => setShowTemplates(false)}>
                <Entypo
                  name="cross"
                  style={
                    darkMode === false
                      ? PPTGeneratorStyle.crossIcon
                      : PPTGeneratorStyle.crossIconDark
                  }
                />
              </TouchableOpacity>
            </View>
            <FlatList
              data={[...pptTemp].reverse()}
              keyExtractor={item => item._id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => {
                    setSelectTemplate(item?.template_blob_url);
                    setSelectTemplateName(item?.template_name);
                    setShowTemplates(false);
                  }}>
                  <View style={PPTGeneratorStyle.fileCard}>
                    <Image
                      style={PPTGeneratorStyle.templateImage}
                      source={{ uri: item.template_blob_url }}
                    />
                    <Text
                      style={
                        darkMode === false
                          ? PPTGeneratorStyle.fileName
                          : PPTGeneratorStyle.fileNameDark
                      }>
                      {item?.template_name}
                    </Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    );
  };


  // Differentiate whether its a normal or Widget Route 

  const { WidgetTextModule } = NativeModules;
  WidgetTextModule.getText((text: string) => {
    // console.log('NativeModules route:', text);
    setIsWidgetRoute(text == 'Summarizer');
  });

  // console.log('isWidgetRoute:', isWidgetRoute);

  return (
    <>
      <View
        style={
          darkMode === false
            ? PPTGeneratorStyle.container
            : [PPTGeneratorStyle.container, PPTGeneratorStyle.containerDark]
        }>
        {/* HEADING */}
        <View
          style={
            darkMode === false
              ? PPTGeneratorStyle.heading
              : [PPTGeneratorStyle.heading, PPTGeneratorStyle.headingDark]
          }>
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              gap: responsiveWidth(3),
              alignItems: 'center',
            }}>
            <TouchableOpacity onPress={() => navigation.replace('Main')}>
              <Icons name="arrow-left" color={darkMode ? '#fff' : '#1e1e1e'} />
            </TouchableOpacity>
            <Text
              style={{
                fontSize: responsiveFontSize(2.3),
                color: darkMode ? '#fff' : '#1e1e1e',
              }}>
              PPT Generator
            </Text>
          </View>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate('DraftManagerView')
            }
            style={
              darkMode === false
                ? PPTGeneratorStyle.viewAllBtn
                : [PPTGeneratorStyle.viewAllBtn, PPTGeneratorStyle.viewAllBtnDark]
            }>
            <Text style={PPTGeneratorStyle.viewAllBtnText}>Draft</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('AllFiles', { toolName: 'PPT Generator' })
            }
            style={
              darkMode === false
                ? PPTGeneratorStyle.viewAllBtn
                : [PPTGeneratorStyle.viewAllBtn, PPTGeneratorStyle.viewAllBtnDark]
            }>
            <Text style={PPTGeneratorStyle.viewAllBtnText}>View Files</Text>
          </TouchableOpacity>
        </View>

        {/* FORM CONTAINER */}
        <ScrollView style={PPTGeneratorStyle.formContainer}>
          <Text
            style={
              darkMode === false
                ? PPTGeneratorStyle.description
                : PPTGeneratorStyle.descriptionDark
            }>
            Create a unique presentation with impressive content & graphics.
          </Text>
          <View style={PPTGeneratorStyle.form}>
            <Text
              style={
                darkMode === false
                  ? PPTGeneratorStyle.label
                  : [PPTGeneratorStyle.label, PPTGeneratorStyle.labelDark]
              }>
              Presentation title -{' '}
              {presentationTitle.trim().split(/\s+/).length}
              /15
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? PPTGeneratorStyle.input
                  : [PPTGeneratorStyle.input, PPTGeneratorStyle.inputDark]
              }
              value={presentationTitle}
              onChangeText={text => {
                const words = text.trim().split(/\s+/);
                if (words.length <= 15) {
                  setPresentationTitle(text);
                } else {
                  setPresentationTitle(words.slice(0, 15).join(' '));
                }
              }}
            />
            {/* Warning message if word count > 1 and < 3 */}
            {presentationTitle &&
              presentationTitle.trim().split(/\s+/).length < 3 && (
                <Text style={{ fontWeight: '500', color: 'red', marginTop: responsiveHeight(0.5) }}>
                  {' '}{' '}The title should have at least 3 words.
                </Text>
              )}


            <Text
              style={
                darkMode === false
                  ? PPTGeneratorStyle.label
                  : [PPTGeneratorStyle.label, PPTGeneratorStyle.labelDark]
              }>
              Presenter name
            </Text>
            <TextInput
              style={
                darkMode === false
                  ? PPTGeneratorStyle.input
                  : [PPTGeneratorStyle.input, PPTGeneratorStyle.inputDark]
              }
              value={presenterName}
              onChangeText={text => setPresenterName(text)}
            />

            <View
              style={
                darkMode === false
                  ? PPTGeneratorStyle.orContainer
                  : [PPTGeneratorStyle.orContainer, PPTGeneratorStyle.orContainerDark]
              }>
              <TouchableOpacity
                onPress={() =>
                  file !== null
                    ? Alert.alert('', 'Please clear Upload first')
                    : null
                }>
                <Text
                  style={
                    darkMode === false
                      ? PPTGeneratorStyle.label
                      : [PPTGeneratorStyle.label, PPTGeneratorStyle.labelDark]
                  }>
                  Enter your text / prompt -{' '}
                  {userText.trim().split(/\s+/).length}
                  /10000
                </Text>
                <TextInput
                  style={[
                    darkMode === false
                      ? PPTGeneratorStyle.textAreaInput
                      : [PPTGeneratorStyle.textAreaInput, PPTGeneratorStyle.textAreaInputDark],
                    { maxHeight: 250 }
                  ]}
                  multiline
                  numberOfLines={5}
                  textAlignVertical="top"
                  value={userText}
                  onChangeText={text => {
                    const words = text.trim().split(/\s+/);
                    if (words.length <= 10000) {
                      setUserText(text);
                      let calculatedSlideRange = Math.ceil(words.length / 200);
                      // Restrict calculated slide range to a maximum of 50
                      if (calculatedSlideRange > 15) {
                        calculatedSlideRange = 15;
                      }
                      setSlideRange(calculatedSlideRange);
                      // setSlideRange(Math.ceil(words.length / 200));
                    } else {
                      Alert.alert('', 'Word limit is 10,000. Please shorten your text.');
                    }
                  }}
                  editable={!file} // Enable text area only if file is not selected
                />
                {userText &&
                  userText.trim().split(/\s+/).length < 3 && (
                    <Text>
                      {' '}{' '}The Prompt should have at least 3 words.
                    </Text>
                  )}
              </TouchableOpacity>


              <Text
                style={
                  darkMode === false
                    ? PPTGeneratorStyle.uploadOr
                    : [PPTGeneratorStyle.uploadOr, PPTGeneratorStyle.uploadOrDark]
                }
                ellipsizeMode="tail"
                numberOfLines={1}>
                - - - - - - - - - - - - - - - OR - - - - - - - - - - - - - - -
              </Text>

              <View style={PPTGeneratorStyle.uploadBtnContainer}>
                {file == null ? (
                  <Image
                    style={PPTGeneratorStyle.uploadImage}
                    source={uploadImg}
                  />
                ) : (
                  uriTourl && <Pdf
                    trustAllCerts={false}
                    source={{ uri: uriTourl }}
                    onLoadComplete={(numberOfPages, filePath) => {
                      setPdfLoading(false);
                      setLoadingPercent(0);
                      setTotalPageNumber(numberOfPages);
                      setSlideRange(numberOfPages);
                    }}
                    onLoadProgress={percent => {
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
                        fontSize={1}
                      />
                    )}
                    style={PPTGeneratorStyle.uploadPdf}
                  />
                )}
                <Button
                  customStyle={{
                    primaryButton: darkMode
                      ? PPTGeneratorStyle.firstBtnDark
                      : PPTGeneratorStyle.firstBtn,
                    primaryButtonDark: PPTGeneratorStyle.firstBtnDark,

                    buttonText: darkMode
                      ? PPTGeneratorStyle.firstBtnTextDark
                      : PPTGeneratorStyle.firstBtnText,
                  }}
                  onPress={
                    userText
                      ? () => Alert.alert("Alert", "Please clear the text field before selecting a file.")
                      : selectSingleFile
                  }
                  text={uploadFileBtnText.slice(0, 25)}
                />
              </View>
              {file !== null && pdfLoading === false ? (
                <View style={PPTGeneratorStyle.pdfActions}>
                  <TouchableOpacity
                    onPress={() => setModalVisible(true)}
                    style={PPTGeneratorStyle.expandBtn}>
                    <Icons name="expand" color="#212121" />
                  </TouchableOpacity>
                  <Text
                    onPress={() => {
                      setFile(null);
                      setUploadFileBtnText('Choose File');
                      setSlideRange(0);
                    }}
                    style={
                      darkMode == false
                        ? PPTGeneratorStyle.closeBtn
                        : [PPTGeneratorStyle.closeBtn, PPTGeneratorStyle.closeBtnDark]
                    }>
                    <Entypo name="cross" style={PPTGeneratorStyle.closeIcon} />
                  </Text>
                </View>
              ) : null}

              <Text
                style={
                  darkMode === false
                    ? PPTGeneratorStyle.uploadFileType
                    : [PPTGeneratorStyle.uploadFileType, PPTGeneratorStyle.uploadFileTypeDark]
                }>
                Select the document from Document PDF
              </Text>
            </View>
          </View>
          <Text
            style={
              darkMode === false
                ? PPTGeneratorStyle.rangeBoxText
                : PPTGeneratorStyle.rangeBoxDarkText
            }>
            <Icons name="info-circle" color={darkMode ? "grey" : "grey"} /> Enter the number of slides between 10 and 21{' '}
            for better output.
          </Text>
          <Text
            style={
              darkMode === false
                ? PPTGeneratorStyle.label
                : PPTGeneratorStyle.labelDark
            }>
            Number of slides
          </Text>
          <TextInput
            style={
              darkMode === false
                ? PPTGeneratorStyle.input
                : PPTGeneratorStyle.inputDark
            }
            keyboardType="numeric"
            value={numberOfSlides}
            onChangeText={text => {
              setNumberOfSlides(text); // Directly set the input value
            }}
            placeholder="Enter number of slides"
            placeholderTextColor={darkMode === false ? 'grey' : 'grey'}
          />

        </ScrollView>

        {/* ACTION BUTTONS */}
        <View style={PPTGeneratorStyle.actionButtons}>
          <View style={PPTGeneratorStyle.chooseTempContainer}>
            <Image
              style={PPTGeneratorStyle.chooseImage}
              source={{ uri: selectTemplate }}
            />
            <TouchableOpacity onPress={() => {
              setShowTemplates(true);
            }} style={PPTGeneratorStyle.chooseButon}>
              <Text
                style={PPTGeneratorStyle.chooseButonText}
              >
                {selectTemplateName}
              </Text>
            </TouchableOpacity>
          </View>
          <View style={{ marginTop: 0 }}>
            <Button
              text="Generate PPT"
              onPress={handleGeneratePPT}
              customStyle={{
                primaryButton: PPTGeneratorStyle.generateBtn,
                primaryButtonDark: PPTGeneratorStyle.generateBtnDark,
                buttonText: PPTGeneratorStyle.generateBtnText,
              }}
            />
          </View>
          <DisclaimerText color="#ffffff" />
          <Templates />
        </View>
        {loading && <SpinnerCompo isVisible={loading} />}
        <PreviewerModal
          modalVisible={modalVisible}
          fileUrl={uriTourl}
          setModalVisible={setModalVisible}
          handleProcess={handleGeneratePPT}
          selectSingleFile={selectSingleFile}
          // loading={loading}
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
