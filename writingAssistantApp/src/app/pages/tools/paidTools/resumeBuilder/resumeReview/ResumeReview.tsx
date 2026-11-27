import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Alert,
  ToastAndroid,
  TouchableOpacity,
} from 'react-native';

// third party libraries
import axios from 'axios';
import { Image } from 'react-native-elements';
import { useDispatch, useSelector } from 'react-redux';
import CheckBox from '@react-native-community/checkbox';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import ImagePicker, { Image as ImageType } from 'react-native-image-crop-picker';

// internal imports
import { ResumeReviewStyle } from './ResumeReview.style';
import { Button } from '../../../../../components/atoms/button/Button';
import { HeaderTwo } from '../../../../../components/atoms/headerTwo/HeaderTwo';
import { postResumeDetails } from '../../../../../redux/toolReducer/action';
import { RootStackParamList } from '../../../../../navigations/BottomNavigation';
import config from '../../../../../../../config/index';
import { SpinnerCompo } from '../../../../../components/molecules/spinnerCompo/SpinnerCompo';
import Icons from '../../../../../components/icons/Icons';
import { Dispatch } from 'redux';
import useRefreshToken from '../../../../../components/atoms/handleRefreshToken/useRefreshToken';
import useLogout from '../../../../../hooks/useLogout';
const resumeDummy = require('../../../../../../assets/images/resumeDummy.webp');
const API_KEY = config.REACT_APP_API_BASE_URL;

export default function ResumeReview({ route }: any) {
  const dispatch: Dispatch<any> = useDispatch();
  const refreshToken = useRefreshToken();
  const { handleLogout } = useLogout();
  const [imageUploaded, setImageUploaded] = useState(false);
  const { tempInfo, formData, sections, docsId, isOldResumeUploaded } = route.params;

  const [newFormData, setNewFormData] = useState(formData);
  const docs_id = docsId;
  const { token } = useSelector((store:any) => store.AuthReducer);
  const { darkMode } = useSelector((store:any) => store.AppReducer);
  const [resumePhoto, setResumePhoto] = useState(resumeDummy);
  const [allChecked, setAllChecked] = useState(false);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [loading, setLoading] = useState(false);

  const [checkboxState, setCheckboxState] = useState(() => {
    const initialState = {};

    Object.keys(formData).forEach(parentKey => {
      if (Array.isArray(formData[parentKey])) {
        if (
          parentKey !== 'skills' &&
          parentKey !== 'extracurricularActivities' &&
          parentKey !== 'interests' &&
          parentKey !== 'summary'
        ) {
          formData[parentKey].forEach((item, index) => {
            Object.keys(item).forEach(childKey => {
              initialState[`${childKey}_${parentKey}_${index}`] = false;
            });
          });
        } else if (parentKey === 'skills') {
          initialState[parentKey] = false
        } else if (parentKey === 'interests') {
          initialState[parentKey] = false;
        }
      } else if (typeof formData[parentKey] === 'object') {
        Object.keys(formData[parentKey]).forEach(childKey => {
          initialState[`${childKey}_${parentKey}`] = false;
        });
      } else {
        initialState[parentKey] = false;
      }
    });

    return initialState;
  });
  useEffect(() => {
    const anyUnchecked = Object.values(checkboxState).some(
      value => value === false,
    );

    if (anyUnchecked) {
      setAllChecked(false);
    }
  }, [checkboxState]);

  const handleAllCheckboxChange = () => {
    const allChecked = Object.values(checkboxState).every(checked => checked);

    const updatedCheckboxState = {};
    Object.keys(checkboxState).forEach(stateKey => {
      updatedCheckboxState[stateKey] = !allChecked;
    });

    setCheckboxState(updatedCheckboxState);

    setSelectedInput(null);

    setAllChecked(!allChecked);
  };


  const handleRemoveField = (section: any, educationIndex: any) => {
    console.log("sections:", section)
    console.log("index:", educationIndex)
    if (section === "education") {
      const updatedFormData = { ...formData };
      updatedFormData.education.splice(educationIndex, 1);
      setNewFormData(updatedFormData);
    } else if (section === "experience") {
      const updatedFormData = { ...formData };
      updatedFormData.experience.splice(educationIndex, 1);
      setNewFormData(updatedFormData);
    }
  };

  const [editedData, setEditedData] = useState(formData);
  const [selectedInput, setSelectedInput] = useState(null);


  const handleCheckboxChange = key => {
    setCheckboxState(prevState => ({
      ...prevState,
      [key]: !prevState[key],
    }));

    if (selectedInput === key) {
      setSelectedInput(null);
    }
  };
  const handleSkillValueChange = (category, newValue) => {
    setNewFormData(prevData => {
      // Make a copy of the previous data
      const newData = { ...prevData };

      // Find the skills section and update the specific category's items
      newData.skills = newData.skills.map(skill => {
        if (skill.category === category) {
          return {
            ...skill,
            items: newValue,
          };
        }
        return skill;
      });

      return newData;
    });
  };

  const handleInputChange = (value, index) => {
    const updatedActivities = [...newFormData.extracurricularActivities];
    updatedActivities[index] = value;
    setNewFormData({
      ...newFormData,
      extracurricularActivities: updatedActivities,
    });
  };

  const handleValueChange = (key, newValue, index) => {
    if (key in newFormData.personalInformation) {
      setNewFormData(prevData => ({
        ...prevData,
        personalInformation: {
          ...prevData.personalInformation,
          [key]: newValue,
        },
      }));
    } else if (key in newFormData.education[index]) {
      // Assuming education[0] represents the first education item
      setNewFormData(prevState => ({
        ...prevState,
        education: prevState.education.map((edu, i) => {
          if (i === index) {
            return {
              ...edu,
              [key]: newValue,
            };
          }
          return edu;
        }),
      }));
    } else if (key in newFormData.experience[index]) {
      // Assuming education[0] represents the first education item
      setNewFormData(prevState => ({
        ...prevState,
        experience: prevState.experience.map((edu, i) => {
          if (i === index) {
            return {
              ...edu,
              [key]: newValue,
            };
          }
          return edu;
        }),
      }));
    } else if (key in newFormData.certifications[index]) {
      // Assuming education[0] represents the first education item
      setNewFormData(prevState => ({
        ...prevState,
        certifications: prevState.certifications.map((edu, i) => {
          if (i === index) {
            return {
              ...edu,
              [key]: newValue,
            };
          }
          return edu;
        }),
      }));
    } else if (key in newFormData.projects[index]) {
      // Assuming education[0] represents the first education item
      setNewFormData(prevState => ({
        ...prevState,
        projects: prevState.projects.map((edu, i) => {
          if (i === index) {
            return {
              ...edu,
              [key]: newValue,
            };
          }
          return edu;
        }),
      }));
    } else if (key in newFormData.socialWorks[index]) {
      // Assuming education[0] represents the first education item
      setNewFormData(prevState => ({
        ...prevState,
        socialWorks: prevState.socialWorks.map((edu, i) => {
          if (i === index) {
            return {
              ...edu,
              [key]: newValue,
            };
          }
          return edu;
        }),
      }));
    } else if (key in newFormData.languages[index]) {
      // Assuming education[0] represents the first education item
      setNewFormData(prevState => ({
        ...prevState,
        languages: prevState.languages.map((edu, i) => {
          if (i === index) {
            return {
              ...edu,
              [key]: newValue,
            };
          }
          return edu;
        }),
      }));
    } else {
      setNewFormData(prevData => ({
        ...prevData,
        [key]: newValue,
      }));
    }
  };

  const handleEditClick = key => {
    setCheckboxState(prevState => ({
      ...prevState,
      [key]: false,
    }));
    setSelectedInput(key);
  };

  const handleChooseImage = async () => {
    try {
      const image = await ImagePicker.openPicker({
        cropping: true,
        cropperCircleOverlay: true,
        mediaType: 'photo',
      });
  
      const formData = new FormData();
      formData.append('files', {
        uri: image?.path,
        type: image?.mime,
        name: image?.filename || 'image.jpg',
      });
  
      const options = {
        method: 'POST',
        url: `${API_KEY}generate/image/blob/url/`,
        data: formData,
        headers: {
          Authorization: `Bearer ${token.access}`,
          'Content-Type': 'multipart/form-data',
        },
      };
  
      const response = await axios(options);
  
      if (response.status <= 201) {
        setImageUploaded(true);
        setResumePhoto({ uri: image.path });
        setNewFormData(prevFormData => ({
          ...prevFormData,
          image: response.data.res_blob_url,
        }));
      } else if (response.status >= 400) {
        // Handle client errors
        ToastAndroid.showWithGravityAndOffset(
          response.data.error,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      }
    } catch (error:any) {
      if (error.response && error.response.status === 401) {
        try {
          const newToken = await refreshToken();
          const options = {
            method: 'POST',
            url: `${API_KEY}generate/image/blob/url/`,
            data: formData,
            headers: {
              Authorization: `Bearer ${newToken.access}`,
              'Content-Type': 'multipart/form-data',
            },
          };
          const retryResponse = await axios(options);
          setImageUploaded(true);
          setResumePhoto({ uri: image?.path });
          setNewFormData(prevFormData => ({
            ...prevFormData,
            image: retryResponse.data.res_blob_url,
          }));
        } catch (retryError) {
          handleLogout()
        }
      }else if (error.response && error.response.status === 502) {
        ToastAndroid.showWithGravityAndOffset(
          'Our server is experiencing heavy traffic. Please be patient.',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50
        );
      } else {
        console.error('Image upload error:', error);
        ToastAndroid.showWithGravityAndOffset(
          'Image upload failed. Please try again.',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      }
    }
  
    handleValueChange('image', image.path);
  };

  const submitConfirmation = () => {

    if (sections.image_required === 'true' && !imageUploaded) {
      Alert.alert('Please Upload Your Photo');
      return;
    }

    resumePhoto;
    isOldResumeUploaded
      ? handleSubmit()
      : Alert.alert(
        'Credit Deduction Alert',
        `${tempInfo.charge} credits will be deducted. Please confirm to proceed.`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Confirm', onPress: () => handleSubmit() },
        ],
        { cancelable: false },
      );
  };

  const handleSubmit = async () => {
    const allChecked = Object.values(checkboxState).every(checked => checked);

    if (!allChecked) {
      Alert.alert('Please review and check all boxes before submitting.');
      return;
    }
  
    const formData = new FormData();
    if (isOldResumeUploaded) {
      formData.append('docs_id', docs_id);
    } else {
      formData.append('template_charge', tempInfo.charge);
    }
    formData.append('json_data', JSON.stringify(newFormData));
    formData.append('template', tempInfo.name);
  
    const payload = {
      resumeFormData: formData,
      token: token.access,
    };
  
    try {
      setLoading(true);
      await dispatch(postResumeDetails(payload));
      setLoading(false);
      navigation.navigate('AllFiles', { toolName: 'Resume Builder' });
    } catch (err:any) {
      if (err.response && err.response.status === 401) {
        try {
          const newToken = await refreshToken();
          const payload = {
            resumeFormData: formData,
            token: newToken.access,
          };
          await dispatch(postResumeDetails(payload));
          setLoading(false);
          navigation.navigate('AllFiles', { toolName: 'Resume Builder' });
        } catch (retryError) {
          setLoading(false);
          handleLogout();
        }
      }else if (err.response && err.response.status === 502) {
        setLoading(false);
        ToastAndroid.showWithGravityAndOffset(
          'Our server is experiencing heavy traffic. Please be patient.',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50
        );
      } else {
        setLoading(false);
        console.error('Error:', err);
        Alert.alert('Something went wrong');
      }
    }
  };
  


  const handleTopup = () => {
    navigation.navigate('TopUp', {});
  };

  const formatLabel = key => {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase());
  };

  return (
    <View
      style={
        darkMode == false
          ? ResumeReviewStyle.container
          : ResumeReviewStyle.containerDark
      }>
      <View style={ResumeReviewStyle.heading}>
        <HeaderTwo heading="Resume Review" />
        <CheckBox value={allChecked} onValueChange={handleAllCheckboxChange}
         tintColors={darkMode ? { true: '#fff', false: '#fff' } : { true: '#42ccb4', false: '#42ccb4' }}
        />
      </View>

      {formData.photo && (
        <View style={ResumeReviewStyle.photoContainer}>
          <Image
            source={{ uri: formData.photo }}
            style={ResumeReviewStyle.photo}
          />
        </View>
      )}

      <ScrollView style={ResumeReviewStyle.formDataContainer}>
        {Object.entries(newFormData).map(([section, data]) => (
          <View key={section}>
            {/* PERSONAL INFOMRATION --------------------------------------------- */}
            {section == 'personalInformation' && (
              <View>
                <Text
                  style={
                    darkMode == false
                      ? [ResumeReviewStyle.sectionTitle]
                      : [ResumeReviewStyle.sectionTitleDark]
                  }>
                  Personal Information
                </Text>
                {Object.entries(data).map(([key, value]) => (
                  <View key={key} style={ResumeReviewStyle.inputBoxContainer}>
                    <Text
                      style={
                        darkMode == false
                          ? ResumeReviewStyle.label
                          : ResumeReviewStyle.labelDark
                      }>
                      {formatLabel(key)}
                    </Text>
                    <View style={ResumeReviewStyle.inputBoxBottom}>
                      <View style={ResumeReviewStyle.checkboxContainer}>
                        <CheckBox
                          value={checkboxState[`${key}_${section}`]}
                          onValueChange={() =>
                            handleCheckboxChange(`${key}_${section}`)
                          }
                          tintColors={darkMode ? { true: '#fff', false: '#fff' } : { true: '#42ccb4', false: '#42ccb4' }}
                        />
                        {/* <Text style={ darkMode == false ? ResumeReviewStyle.label : ResumeReviewStyle.labelDark}>{formatLabel(key)}</Text> */}
                      </View>
                      <TextInput
                        style={
                          darkMode == false
                            ? checkboxState[key]
                              ? ResumeReviewStyle.textAreaInputDisabled
                              : ResumeReviewStyle.textAreaInput
                            : checkboxState[key]
                              ? ResumeReviewStyle.textAreaInputDisabledDark
                              : ResumeReviewStyle.textAreaInputDark
                        }
                        value={
                          newFormData[key] !== undefined
                            ? newFormData[key]
                            : value
                        }
                        onChangeText={newValue =>
                          handleValueChange(key, newValue)
                        }
                        placeholderTextColor={
                          darkMode == false ? '#1e1e1e' : '#fff'
                        }
                        editable={!checkboxState[`${key}_${section}`]}
                      />
                    </View>
                  </View>
                ))}
              </View>
            )}

            {/* SUMMARY --------------------------------------------- */}
            {section === 'summary' && (
              <View style={ResumeReviewStyle.inputBoxContainer}>
                <Text
                  style={
                    darkMode == false
                      ? ResumeReviewStyle.label
                      : ResumeReviewStyle.labelDark
                  }>
                  Summary
                </Text>
                <View style={ResumeReviewStyle.inputBoxBottom}>
                  <View style={ResumeReviewStyle.checkboxContainer}>
                    <CheckBox
                      value={checkboxState[section]}
                      onValueChange={() => handleCheckboxChange(section)}
                      tintColors={darkMode ? { true: '#fff', false: '#fff' } : { true: '#42ccb4', false: '#42ccb4' }}
                    />
                  </View>
                  <TextInput
                    style={
                      darkMode == false
                        ? checkboxState[section]
                          ? ResumeReviewStyle.textAreaInputDisabled
                          : ResumeReviewStyle.summaryTextAreaInput
                        : checkboxState[section]
                          ? ResumeReviewStyle.textAreaInputDisabledDark
                          : ResumeReviewStyle.summaryTextAreaInputDark
                    }
                    multiline
                    numberOfLines={10}
                    value={data ? data : ''}
                    onChangeText={text =>
                      setNewFormData(prevState => ({
                        ...prevState,
                        summary: text,
                      }))
                    }
                    editable={!checkboxState[section]}
                    placeholderTextColor={
                      darkMode == false ? '#1e1e1e' : '#fff'
                    }
                  />
                </View>
              </View>
            )}

            {/* EDUCATION --------------------------------------------- */}
            {section === 'education' && (
              <View>
                {/* <Text style={ResumeReviewStyle.sectionTitle}>Education</Text> */}
                {Array.isArray(newFormData.education) &&
                  newFormData.education.map((educationItem, educationIndex) => (
                    <View key={educationIndex}>
                      <Text
                        style={
                          darkMode == false
                            ? ResumeReviewStyle.subSectionTitle
                            : ResumeReviewStyle.subSectionTitleDark
                        }>
                        Education {educationIndex + 1}
                      </Text>
                      {Object.entries(educationItem).map(([key, value]) => (
                        <View
                          key={key}
                          style={ResumeReviewStyle.inputBoxContainer}>
                          <Text
                            style={
                              darkMode == false
                                ? ResumeReviewStyle.label
                                : ResumeReviewStyle.labelDark
                            }>
                            {formatLabel(key)}
                          </Text>
                          <View style={ResumeReviewStyle.inputBoxBottom}>
                            <View style={ResumeReviewStyle.checkboxContainer}>
                              <CheckBox
                                value={
                                  checkboxState[
                                  `${key}_${section}_${educationIndex}`
                                  ]
                                } // Use unique key for each checkbox
                                onValueChange={() =>
                                  handleCheckboxChange(
                                    `${key}_${section}_${educationIndex}`,
                                  )
                                }
                                tintColors={darkMode ? { true: '#fff', false: '#fff' } : { true: '#42ccb4', false: '#42ccb4' }}
                              />
                            </View>
                            <TextInput
                              style={
                                darkMode == false
                                  ? checkboxState[
                                    `${key}_${section}_${educationIndex}`
                                  ]
                                    ? ResumeReviewStyle.textAreaInputDisabled
                                    : ResumeReviewStyle.textAreaInput
                                  : checkboxState[
                                    `${key}_${section}_${educationIndex}`
                                  ]
                                    ? ResumeReviewStyle.textAreaInputDisabledDark
                                    : ResumeReviewStyle.textAreaInputDark
                              }
                              value={
                                newFormData.education[educationIndex].key !==
                                  undefined
                                  ? newFormData.education[educationIndex].key
                                  : value
                              }
                              onChangeText={newValue =>
                                handleValueChange(key, newValue, educationIndex)
                              }
                              placeholderTextColor={
                                darkMode == false ? '#1e1e1e' : '#fff'
                              }
                              editable={
                                !checkboxState[
                                `${key}_${section}_${educationIndex}`
                                ]
                              }
                            />
                          </View>
                        </View>
                      ))}
                      {formData.education.length > sections.education && (
                        <View style={ResumeReviewStyle.addRemoveButton}>
                          <TouchableOpacity
                            style={
                              darkMode == false
                                ? ResumeReviewStyle.addButton
                                : ResumeReviewStyle.addButtonDark
                            }
                            onPress={() => { handleRemoveField("education", educationIndex) }}>
                            {/* <Text style={ResumeFormStyle.addButtonText}> */}
                            <Icons
                              name="minus"
                              color={darkMode == false ? '#42ccb4' : '#fff'}
                              size={12}
                            />
                            {/* </Text> */}
                          </TouchableOpacity>
                        </View>
                      )}
                    </View>
                  ))}
              </View>
            )}
            {/* EXPERIENCE --------------------------------------------- */}
            {section === 'experience' && (
              <View>
                {/* <Text style={ResumeReviewStyle.sectionTitle}>Experience</Text> */}
                {Array.isArray(newFormData.experience) &&
                  newFormData.experience.map(
                    (experienceItem, experienceIndex) => (
                      <View key={experienceIndex}>
                        <Text
                          style={
                            darkMode == false
                              ? ResumeReviewStyle.subSectionTitle
                              : ResumeReviewStyle.subSectionTitleDark
                          }>
                          Experience {experienceIndex + 1}
                        </Text>
                        {Object.entries(experienceItem).map(([key, value]) => (
                          key !== "responsibilities" ? <View
                            key={key}
                            style={ResumeReviewStyle.inputBoxContainer}>
                            <Text
                              style={
                                darkMode == false
                                  ? ResumeReviewStyle.label
                                  : ResumeReviewStyle.labelDark
                              }>
                              {formatLabel(key)}
                            </Text>
                            <View style={ResumeReviewStyle.inputBoxBottom}>
                              <View style={ResumeReviewStyle.checkboxContainer}>
                                <CheckBox
                                  value={
                                    checkboxState[
                                    `${key}_${section}_${experienceIndex}`
                                    ]
                                  }
                                  onValueChange={() =>
                                    handleCheckboxChange(
                                      `${key}_${section}_${experienceIndex}`,
                                    )
                                  }
                                  tintColors={darkMode ? { true: '#fff', false: '#fff' } : { true: '#42ccb4', false: '#42ccb4' }}
                                />
                              </View>
                              <TextInput
                                style={
                                  darkMode == false
                                    ? checkboxState[
                                      `${key}_${section}_${experienceIndex}`
                                    ]
                                      ? ResumeReviewStyle.textAreaInputDisabled
                                      : ResumeReviewStyle.textAreaInput
                                    : checkboxState[
                                      `${key}_${section}_${experienceIndex}`
                                    ]
                                      ? ResumeReviewStyle.textAreaInputDisabledDark
                                      : ResumeReviewStyle.textAreaInputDark
                                }
                                value={
                                  newFormData.experience[experienceIndex]
                                    .key !== undefined
                                    ? newFormData.experience[experienceIndex]
                                      .key
                                    : value
                                }
                                onChangeText={newValue =>
                                  handleValueChange(
                                    key,
                                    newValue,
                                    experienceIndex,
                                  )
                                }
                                placeholderTextColor={
                                  darkMode == false ? '#1e1e1e' : '#fff'
                                }
                                editable={
                                  !checkboxState[
                                  `${key}_${section}_${experienceIndex}`
                                  ]
                                }
                              />
                            </View>

                          </View> : <View
                            key={key}
                            style={ResumeReviewStyle.inputBoxContainer}>
                            <Text
                              style={
                                darkMode == false
                                  ? ResumeReviewStyle.label
                                  : ResumeReviewStyle.labelDark
                              }>
                              {formatLabel(key)}
                            </Text>
                            <View style={ResumeReviewStyle.inputBoxBottom}>
                              <View style={ResumeReviewStyle.checkboxContainer}>
                                <CheckBox
                                  value={
                                    checkboxState[
                                    `${key}_${section}_${experienceIndex}`
                                    ]
                                  }
                                  onValueChange={() =>
                                    handleCheckboxChange(
                                      `${key}_${section}_${experienceIndex}`,
                                    )
                                  }
                                  tintColors={darkMode ? { true: '#fff', false: '#fff' } : { true: '#42ccb4', false: '#42ccb4' }}
                                />
                              </View>
                              <TextInput
                                style={
                                  darkMode == false
                                    ? [
                                      ResumeReviewStyle.summaryTextAreaInput,
                                    ]
                                    : [
                                      ResumeReviewStyle.summaryTextAreaInputDark,
                                    ]
                                }
                                multiline
                                numberOfLines={10}
                                value={
                                  newFormData.experience[experienceIndex]
                                    .key !== undefined
                                    ? newFormData.experience[experienceIndex]
                                      .key
                                    : value
                                }
                                onChangeText={newValue =>
                                  handleValueChange(
                                    key,
                                    newValue,
                                    experienceIndex,
                                  )
                                }
                                placeholderTextColor={
                                  darkMode == false ? '#1e1e1e' : '#fff'
                                }
                                editable={
                                  !checkboxState[
                                  `${key}_${section}_${experienceIndex}`
                                  ]
                                }
                              />
                            </View>

                          </View>
                        ))}
                        {formData.experience.length > sections.experience && (
                          <View style={ResumeReviewStyle.addRemoveButton}>
                            <TouchableOpacity
                              style={
                                darkMode == false
                                  ? ResumeReviewStyle.addButton
                                  : ResumeReviewStyle.addButtonDark
                              }
                              onPress={() => { handleRemoveField("experience", experienceIndex) }}>
                              {/* <Text style={ResumeFormStyle.addButtonText}> */}
                              <Icons
                                name="minus"
                                color={darkMode == false ? '#42ccb4' : '#fff'}
                                size={12}
                              />
                              {/* </Text> */}
                            </TouchableOpacity>
                          </View>
                        )}
                      </View>
                    ),
                  )}
              </View>
            )}

            {/* SKILLS --------------------------------------------- */}
            {section === 'skills' && (
              <View>
                <Text
                  style={
                    darkMode == false
                      ? [
                        ResumeReviewStyle.sectionTitle,
                        ResumeReviewStyle.paddingBottom,
                      ]
                      : [
                        ResumeReviewStyle.sectionTitleDark,
                        ResumeReviewStyle.paddingBottom,
                      ]
                  }
                >
                  Skills
                </Text>
                <View style={ResumeReviewStyle.inputBoxContainer}>
                  <View style={ResumeReviewStyle.inputBoxBottom}>
                    <View style={ResumeReviewStyle.checkboxContainer}>
                      <CheckBox
                        value={checkboxState.skills} // Set the value based on checkboxState.skills
                        onValueChange={() => handleCheckboxChange("skills")}
                        tintColors={darkMode ? { true: '#fff', false: '#fff' } : { true: '#42ccb4', false: '#42ccb4' }}
                      />
                    </View>
                    <TextInput
                      style={
                        darkMode == false
                          ? [
                            ResumeReviewStyle.summaryTextAreaInput,
                          ]
                          : [
                            ResumeReviewStyle.summaryTextAreaInputDark,
                          ]
                      }
                      multiline
                      numberOfLines={10}
                      value={data && Array.isArray(data) ? data.join(', ') : ''}
                      onChangeText={newValue => {
                        const newSkills = newValue.split(',').map((skill) => skill.trim(" "));
                        setNewFormData({ ...newFormData, skills: newSkills });
                      }
                      }
                      placeholderTextColor={
                        darkMode == false ? '#1e1e1e' : '#fff'
                      }
                      editable={!checkboxState.skills}
                    />
                  </View>
                </View>
              </View>
            )}

            {/* PROJECTS --------------------------------------------- */}
            {section === 'projects' && (
              <View>
                <Text
                  style={
                    darkMode == false
                      ? [
                        ResumeReviewStyle.sectionTitle,
                        ResumeReviewStyle.paddingBottom,
                      ]
                      : [
                        ResumeReviewStyle.sectionTitleDark,
                        ResumeReviewStyle.paddingBottom,
                      ]
                  }>
                  Projects
                </Text>
                {newFormData.projects.map((project, index) => (
                  <View key={index}>
                    {Object.entries(project).map(([key, value]) => (
                      key !== "description" ? <View
                        key={key}
                        style={ResumeReviewStyle.inputBoxContainer}>
                        <Text
                          style={
                            darkMode == false
                              ? ResumeReviewStyle.label
                              : ResumeReviewStyle.labelDark
                          }>
                          {formatLabel(key)}
                        </Text>
                        <View style={ResumeReviewStyle.inputBoxBottom}>
                          <View style={ResumeReviewStyle.checkboxContainer}>
                            <CheckBox
                              value={
                                checkboxState[`${key}_${section}_${index}`]
                              }
                              onValueChange={() =>
                                handleCheckboxChange(
                                  `${key}_${section}_${index}`,
                                )
                              }
                              tintColors={darkMode ? { true: '#fff', false: '#fff' } : { true: '#42ccb4', false: '#42ccb4' }}
                            />
                          </View>
                          <TextInput
                            style={
                              darkMode == false
                                ? checkboxState[`${key}_${section}_${index}`]
                                  ? ResumeReviewStyle.textAreaInputDisabled
                                  : ResumeReviewStyle.textAreaInput
                                : checkboxState[`${key}_${section}_${index}`]
                                  ? ResumeReviewStyle.textAreaInputDisabledDark
                                  : ResumeReviewStyle.textAreaInputDark
                            }
                            placeholderTextColor={
                              darkMode == false ? '#1e1e1e' : '#fff'
                            }
                            value={value}
                            onChangeText={text =>
                              handleValueChange(key, text, index)
                            }
                            editable={
                              !checkboxState[`${key}_${section}_${index}`]
                            }
                          />
                        </View>
                      </View> :
                        <View
                          key={key}
                          style={ResumeReviewStyle.inputBoxContainer}>
                          <Text
                            style={
                              darkMode == false
                                ? ResumeReviewStyle.label
                                : ResumeReviewStyle.labelDark
                            }>
                            {formatLabel(key)}
                          </Text>
                          <View style={ResumeReviewStyle.inputBoxBottom}>
                            <View style={ResumeReviewStyle.checkboxContainer}>
                              <CheckBox
                                value={
                                  checkboxState[`${key}_${section}_${index}`]
                                }
                                onValueChange={() =>
                                  handleCheckboxChange(
                                    `${key}_${section}_${index}`,
                                  )
                                }
                                tintColors={darkMode ? { true: '#fff', false: '#fff' } : { true: '#42ccb4', false: '#42ccb4' }}
                              />
                            </View>
                            <TextInput
                              style={
                                darkMode == false
                                  ? [
                                    ResumeReviewStyle.descriptionTextAreaInput,
                                  ]
                                  : [
                                    ResumeReviewStyle.descriptionTextAreaInputDark,
                                  ]
                              }
                              multiline
                              numberOfLines={6}
                              placeholderTextColor={
                                darkMode == false ? '#1e1e1e' : '#fff'
                              }
                              value={value}
                              onChangeText={text =>
                                handleValueChange(key, text, index)
                              }
                              editable={
                                !checkboxState[`${key}_${section}_${index}`]
                              }
                            />
                          </View>
                        </View>
                    ))}
                  </View>
                ))}
              </View>
            )}

            {/* CERTIFICATIONS --------------------------------------------- */}
            {section === 'certifications' && (
              <View>
                {Array.isArray(newFormData.certifications) &&
                  newFormData.certifications.map(
                    (certificationsItem, certificationsIndex) => (
                      <View key={certificationsIndex}>
                        <Text
                          style={
                            darkMode == false
                              ? ResumeReviewStyle.subSectionTitle
                              : ResumeReviewStyle.subSectionTitleDark
                          }>
                          Certifications {certificationsIndex + 1}
                        </Text>
                        {Object.entries(certificationsItem).map(
                          ([key, value]) => (
                            <View
                              key={key}
                              style={ResumeReviewStyle.inputBoxContainer}>
                              <Text
                                style={
                                  darkMode == false
                                    ? ResumeReviewStyle.label
                                    : ResumeReviewStyle.labelDark
                                }>
                                {formatLabel(key)}
                              </Text>
                              <View style={ResumeReviewStyle.inputBoxBottom}>
                                <View
                                  style={ResumeReviewStyle.checkboxContainer}>
                                  <CheckBox
                                    value={
                                      checkboxState[
                                      `${key}_${section}_${certificationsIndex}`
                                      ]
                                    }
                                    onValueChange={() =>
                                      handleCheckboxChange(
                                        `${key}_${section}_${certificationsIndex}`,
                                      )
                                    }
                                    tintColors={darkMode ? { true: '#fff', false: '#fff' } : { true: '#42ccb4', false: '#42ccb4' }}
                                  />
                                </View>
                                <TextInput
                                  style={
                                    darkMode == false
                                      ? checkboxState[
                                        `${key}_${section}_${certificationsIndex}`
                                      ]
                                        ? ResumeReviewStyle.textAreaInputDisabled
                                        : ResumeReviewStyle.textAreaInput
                                      : checkboxState[
                                        `${key}_${section}_${certificationsIndex}`
                                      ]
                                        ? ResumeReviewStyle.textAreaInputDisabledDark
                                        : ResumeReviewStyle.textAreaInputDark
                                  }
                                  value={
                                    newFormData.certifications[
                                      certificationsIndex
                                    ].key !== undefined
                                      ? newFormData.certifications[
                                        certificationsIndex
                                      ].key
                                      : value
                                  }
                                  onChangeText={newValue =>
                                    handleValueChange(
                                      key,
                                      newValue,
                                      certificationsIndex,
                                    )
                                  }
                                  placeholderTextColor={
                                    darkMode == false ? '#1e1e1e' : '#fff'
                                  }
                                  editable={
                                    !checkboxState[
                                    `${key}_${section}_${certificationsIndex}`
                                    ]
                                  }
                                />
                              </View>
                            </View>
                          ),
                        )}
                      </View>
                    ),
                  )}
              </View>
            )}

            {/* LANGUAGE --------------------------------------------- */}
            {section === 'languages' && (
              <View>
                {Array.isArray(newFormData.languages) &&
                  newFormData.languages.map((languagesItem, languagesIndex) => (
                    <View key={languagesIndex}>
                      <Text
                        style={
                          darkMode == false
                            ? ResumeReviewStyle.subSectionTitle
                            : ResumeReviewStyle.subSectionTitleDark
                        }>
                        Languages {languagesIndex + 1}
                      </Text>
                      {Object.entries(languagesItem).map(([key, value]) => (
                        <View
                          key={key}
                          style={ResumeReviewStyle.inputBoxContainer}>
                          <Text
                            style={
                              darkMode == false
                                ? ResumeReviewStyle.label
                                : ResumeReviewStyle.labelDark
                            }>
                            {formatLabel(key)}
                          </Text>
                          <View style={ResumeReviewStyle.inputBoxBottom}>
                            <View style={ResumeReviewStyle.checkboxContainer}>
                              <CheckBox
                                value={
                                  checkboxState[
                                  `${key}_${section}_${languagesIndex}`
                                  ]
                                }
                                onValueChange={() =>
                                  handleCheckboxChange(
                                    `${key}_${section}_${languagesIndex}`,
                                  )
                                }
                                tintColors={darkMode ? { true: '#fff', false: '#fff' } : { true: '#42ccb4', false: '#42ccb4' }}
                              />
                            </View>
                            <TextInput
                              style={
                                darkMode == false
                                  ? checkboxState[
                                    `${key}_${section}_${languagesIndex}`
                                  ]
                                    ? ResumeReviewStyle.textAreaInputDisabled
                                    : ResumeReviewStyle.textAreaInput
                                  : checkboxState[
                                    `${key}_${section}_${languagesIndex}`
                                  ]
                                    ? ResumeReviewStyle.textAreaInputDisabledDark
                                    : ResumeReviewStyle.textAreaInputDark
                              }
                              value={
                                newFormData.languages[languagesIndex].key !==
                                  undefined
                                  ? newFormData.languages[languagesIndex].key
                                  : value
                              }
                              onChangeText={newValue =>
                                handleValueChange(key, newValue, languagesIndex)
                              }
                              placeholderTextColor={
                                darkMode == false ? '#1e1e1e' : '#fff'
                              }
                              editable={
                                !checkboxState[
                                `${key}_${section}_${languagesIndex}`
                                ]
                              }
                            />
                          </View>
                        </View>
                      ))}
                    </View>
                  ))}
              </View>
            )}

            {/* EXTRA CURRICULAR ACTIVITIES --------------------------------------------- */}
            {section === 'extracurricularActivities' && (
              <>
                <Text
                  style={
                    darkMode == false
                      ? ResumeReviewStyle.subSectionTitle
                      : ResumeReviewStyle.subSectionTitleDark
                  }>
                  Extra Curricular Activities
                </Text>
                <View style={ResumeReviewStyle.inputBoxContainer}>
                  <Text
                    style={
                      darkMode == false
                        ? ResumeReviewStyle.label
                        : ResumeReviewStyle.labelDark
                    }>
                    Extracurricular Activities
                  </Text>
                  <View style={ResumeReviewStyle.inputBoxBottom}>
                    <View style={ResumeReviewStyle.checkboxContainer}>
                      <CheckBox
                        value={checkboxState[section]}
                        onValueChange={() => handleCheckboxChange(section)}
                        tintColors={darkMode ? { true: '#fff', false: '#fff' } : { true: '#42ccb4', false: '#42ccb4' }}
                      />
                    </View>
                    <TextInput
                      style={
                        darkMode == false
                          ? checkboxState[section]
                            ? ResumeReviewStyle.textAreaInputDisabled
                            : ResumeReviewStyle.textAreaInput
                          : checkboxState[section]
                            ? ResumeReviewStyle.textAreaInputDisabledDark
                            : ResumeReviewStyle.textAreaInputDark
                      }
                      value={data ? data : ''}
                      onChangeText={text =>
                        setNewFormData(prevState => ({
                          ...prevState,
                          extracurricularActivities: text,
                        }))
                      }
                      placeholderTextColor={
                        darkMode == false ? '#1e1e1e' : '#fff'
                      }
                      editable={!checkboxState[section]}
                    />
                  </View>
                </View>
              </>
            )}

            {/* VOLUNTEER EXPERIENCE --------------------------------------------- */}
            {section === 'socialWorks' && (
              <View>
                {/* <Text style={ResumeReviewStyle.sectionTitle}>Education</Text> */}
                {Array.isArray(newFormData.socialWorks) &&
                  newFormData.socialWorks.map(
                    (socialWorksItem, socialWorksIndex) => (
                      <View key={socialWorksIndex}>
                        <Text
                          style={
                            darkMode == false
                              ? ResumeReviewStyle.subSectionTitle
                              : ResumeReviewStyle.subSectionTitleDark
                          }>
                          SocialWorks {socialWorksIndex + 1}
                        </Text>
                        {Object.entries(socialWorksItem).map(([key, value]) => (
                          <View
                            key={key}
                            style={ResumeReviewStyle.inputBoxContainer}>
                            <Text
                              style={
                                darkMode == false
                                  ? ResumeReviewStyle.label
                                  : ResumeReviewStyle.labelDark
                              }>
                              {formatLabel(key)}
                            </Text>
                            <View style={ResumeReviewStyle.inputBoxBottom}>
                              <View style={ResumeReviewStyle.checkboxContainer}>
                                <CheckBox
                                  value={
                                    checkboxState[
                                    `${key}_${section}_${socialWorksIndex}`
                                    ]
                                  } // Use unique key for each checkbox
                                  onValueChange={() =>
                                    handleCheckboxChange(
                                      `${key}_${section}_${socialWorksIndex}`,
                                    )
                                  }
                                  tintColors={darkMode ? { true: '#fff', false: '#fff' } : { true: '#42ccb4', false: '#42ccb4' }}
                                />
                              </View>
                              <TextInput
                                style={
                                  darkMode == false
                                    ? checkboxState[
                                      `${key}_${section}_${socialWorksIndex}`
                                    ]
                                      ? ResumeReviewStyle.textAreaInputDisabled
                                      : ResumeReviewStyle.textAreaInput
                                    : checkboxState[
                                      `${key}_${section}_${socialWorksIndex}`
                                    ]
                                      ? ResumeReviewStyle.textAreaInputDisabledDark
                                      : ResumeReviewStyle.textAreaInputDark
                                }
                                value={
                                  newFormData.education[socialWorksIndex]
                                    .key !== undefined
                                    ? newFormData.education[socialWorksIndex]
                                      .key
                                    : value
                                }
                                onChangeText={newValue =>
                                  handleValueChange(
                                    key,
                                    newValue,
                                    socialWorksIndex,
                                  )
                                }
                                placeholderTextColor={
                                  darkMode == false ? '#1e1e1e' : '#fff'
                                }
                                editable={
                                  !checkboxState[
                                  `${key}_${section}_${socialWorksIndex}`
                                  ]
                                }
                              />
                            </View>
                          </View>
                        ))}
                      </View>
                    ),
                  )}
              </View>
            )}

            {/* INTEREST --------------------------------------------- */}
            {section === 'interests' && (
              <>
                <Text
                  style={
                    darkMode == false
                      ? ResumeReviewStyle.subSectionTitle
                      : ResumeReviewStyle.subSectionTitleDark
                  }>
                  Social Works
                </Text>
                <View style={ResumeReviewStyle.inputBoxContainer}>
                  <Text
                    style={
                      darkMode == false
                        ? ResumeReviewStyle.label
                        : ResumeReviewStyle.labelDark
                    }>
                    Interests
                  </Text>

                  <View style={ResumeReviewStyle.inputBoxBottom}>
                    <View style={ResumeReviewStyle.checkboxContainer}>
                      <CheckBox
                        value={checkboxState[section]}
                        onValueChange={() => handleCheckboxChange(section)}
                        tintColors={darkMode ? { true: '#fff', false: '#fff' } : { true: '#42ccb4', false: '#42ccb4' }}
                      />
                    </View>

                    {/* Assuming 'item' is the language string */}
                    <TextInput
                      style={
                        darkMode == false
                          ? checkboxState[section]
                            ? ResumeReviewStyle.textAreaInputDisabled
                            : ResumeReviewStyle.textAreaInput
                          : checkboxState[section]
                            ? ResumeReviewStyle.textAreaInputDisabledDark
                            : ResumeReviewStyle.textAreaInputDark
                      }
                      value={data && Array.isArray(data) ? data.join(', ') : ''}
                      onChangeText={newValue =>
                        handleValueChange(data, [newValue])
                      }
                      placeholderTextColor={
                        darkMode == false ? '#1e1e1e' : '#fff'
                      }
                      editable={!checkboxState[data]}
                    />
                  </View>
                </View>
              </>
            )}

            {/* REFERENCES --------------------------------------------- */}
            {section === 'references' && (
              <View>
                {/* <Text style={ResumeReviewStyle.sectionTitle}>Education</Text> */}
                {Array.isArray(newFormData.references) &&
                  newFormData.references.map(
                    (referencesItem, referencesIndex) => (
                      <View key={referencesIndex}>
                        <Text
                          style={
                            darkMode == false
                              ? ResumeReviewStyle.subSectionTitle
                              : ResumeReviewStyle.subSectionTitleDark
                          }>
                          References {referencesIndex + 1}
                        </Text>
                        {Object.entries(referencesItem).map(([key, value]) => (
                          <View
                            key={key}
                            style={ResumeReviewStyle.inputBoxContainer}>
                            <Text
                              style={
                                darkMode == false
                                  ? ResumeReviewStyle.label
                                  : ResumeReviewStyle.labelDark
                              }>
                              {formatLabel(key)}
                            </Text>
                            <View style={ResumeReviewStyle.inputBoxBottom}>
                              <View style={ResumeReviewStyle.checkboxContainer}>
                                <CheckBox
                                  value={
                                    checkboxState[
                                    `${key}_${section}_${referencesIndex}`
                                    ]
                                  } // Use unique key for each checkbox
                                  onValueChange={() =>
                                    handleCheckboxChange(
                                      `${key}_${section}_${referencesIndex}`,
                                    )
                                  }
                                  tintColors={darkMode ? { true: '#fff', false: '#fff' } : { true: '#42ccb4', false: '#42ccb4' }}
                                />
                              </View>
                              <TextInput
                                style={
                                  darkMode == false
                                    ? checkboxState[
                                      `${key}_${section}_${referencesIndex}`
                                    ]
                                      ? ResumeReviewStyle.textAreaInputDisabled
                                      : ResumeReviewStyle.textAreaInput
                                    : checkboxState[
                                      `${key}_${section}_${referencesIndex}`
                                    ]
                                      ? ResumeReviewStyle.textAreaInputDisabledDark
                                      : ResumeReviewStyle.textAreaInputDark
                                }
                                value={
                                  newFormData.references[referencesIndex]
                                    .key !== undefined
                                    ? newFormData.references[referencesIndex]
                                      .key
                                    : value
                                }
                                onChangeText={newValue =>
                                  handleValueChange(
                                    key,
                                    newValue,
                                    referencesIndex,
                                  )
                                }
                                placeholderTextColor={
                                  darkMode == false ? '#1e1e1e' : '#fff'
                                }
                                editable={
                                  !checkboxState[
                                  `${key}_${section}_${referencesIndex}`
                                  ]
                                }
                              />
                            </View>
                          </View>
                        ))}
                      </View>
                    ),
                  )}
              </View>
            )}
          </View>
        ))}
      </ScrollView>

      <View style={ResumeReviewStyle.btnContainer}>
        {sections.image_required === 'true' ? (
          <View style={ResumeReviewStyle.resumePhotoContainer}>
            <Image style={ResumeReviewStyle.resumePhoto} source={resumePhoto} />
            <Button
              text="Choose Photo"
              onPress={handleChooseImage}
              customStyle={darkMode == false ? {
                primaryButton: ResumeReviewStyle.resumePhotoBtn,
                buttonText: ResumeReviewStyle.resumePhotoBtnText,
              } :
                {
                  primaryButtonDark: ResumeReviewStyle.resumePhotoBtnDark,
                  buttonTextDark: ResumeReviewStyle.resumePhotoBtnTextDark,
                }
              }
            />
          </View>
        ) : null}

        <Button text="Generate PDF" onPress={submitConfirmation} />
        {/* Spinner Container */}
        {loading && <SpinnerCompo isVisible={loading} />}
      </View>
    </View>
  );
}
