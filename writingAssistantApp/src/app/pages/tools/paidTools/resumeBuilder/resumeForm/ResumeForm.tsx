import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ToastAndroid,
} from 'react-native';
import React, { useEffect, useState } from 'react';

// third party libraries
import Collapsible from 'react-native-collapsible';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import DocumentPicker from 'react-native-document-picker';
import { responsiveHeight } from 'react-native-responsive-dimensions';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

// internal imports
import { ResumeFormStyle } from './ResumeForm.style';
import Icons from '../../../../../components/icons/Icons';
import { Button } from '../../../../../components/atoms/button/Button';
import { uploadOldResume } from '../../../../../redux/toolReducer/action';
import { HeaderTwo } from '../../../../../components/atoms/headerTwo/HeaderTwo';
import { RootStackParamList } from '../../../../../navigations/BottomNavigation';
import { CategoryButton } from '../../../../../components/atoms/categoryButton/CategoryButton';
import { SpinnerCompo } from '../../../../../components/molecules/spinnerCompo/SpinnerCompo';
import DisclaimerText from '../../../../../components/atoms/disclaimerText/DisclaimerText';
import useRefreshToken from '../../../../../components/atoms/handleRefreshToken/useRefreshToken';
import { Dispatch } from 'redux';
import useLogout from '../../../../../hooks/useLogout';


export default function ResumeForm({ route }: any) {
  const dispatch: Dispatch<any> = useDispatch();
  const refreshToken = useRefreshToken();
  const { handleLogout } = useLogout();
  const { tempInfo } = route.params;
  const { sections } = tempInfo;
  const { token, account } = useSelector((store: any) => store.AuthReducer);
  const { darkMode } = useSelector((store: any) => store.AppReducer);

  const [data, setData] = useState({});
  const [formType, setFormType] = useState('General');
  const [formSections, setFormSections] = useState(sections);
  const [addedFieldCounts, setAddedFieldCounts] = useState({});
  const [isOldResumeUploaded, setIsOldResumeUploaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploadFileBtnText, setUploadFileBtnText] =
    useState('Upload your resume');
  const [personalInformationOpen, setPersonalInformationOpen] = useState(true);

  const updateFormSections = (type: any) => {
    if (type === "Fresher") {
      setFormSections(sections);
      const { experience, certifications, ...rest } = formSections;
      setFormSections(rest);
    } else if (type === "General") {
      setFormSections(sections);
    } else if (type === "IT Professional") {
      setFormSections(sections);
      const { certifications, exxtracurricularActivities, references, socialWorks, ...rest } = formSections;
      setFormSections(rest);
    } else if (type === "Sales Professional") {
      setFormSections(sections);
      const { certifications, projects, exxtracurricularActivities, references, socialWorks, ...rest } = formSections;
      setFormSections(rest);
    } else if (type === "Marketing Professional") {
      setFormSections(sections);
      const { certifications, projects, exxtracurricularActivities, references, socialWorks, ...rest } = formSections;
      setFormSections(rest);
    }
  };

  useEffect(() => {
    updateFormSections(formType)
  }, [formType])

  const togglePersonalInformation = () => {
    setPersonalInformationOpen(!personalInformationOpen);
  };
  const [summaryOpen, setSummaryOpen] = useState(false);
  const toggleSummary = () => {
    setSummaryOpen(!summaryOpen);
  };
  const [skillsOpen, setSkillsOpen] = useState(false);
  const toggleSkills = () => {
    setSkillsOpen(!skillsOpen);
  };
  const [experienceOpen, setExperienceOpen] = useState(false);
  const toggleExperience = () => {
    setExperienceOpen(!experienceOpen);
  };
  const [projectOpen, setProjectOpen] = useState(false);
  const toggleProject = () => {
    setProjectOpen(!projectOpen);
  };
  const [certificationsOpen, setCertificationsOpen] = useState(false);
  const toggleCertifications = () => {
    setCertificationsOpen(!certificationsOpen); // Toggle accordion state
  };
  const [languagesOpen, setLanguagesOpen] = useState(false);
  const toggleLanguages = () => {
    setLanguagesOpen(!languagesOpen);
  };
  const [exxtracurricularActivitiesOpen, setExxtracurricularActivitiesOpen] =
    useState(false);
  const toggleExxtracurricularActivities = () => {
    setExxtracurricularActivitiesOpen(!exxtracurricularActivitiesOpen);
  };
  const [socialWorksOpen, setSocialWorksOpen] = useState(false);
  const toggleSocialWorks = () => {
    setSocialWorksOpen(!socialWorksOpen);
  };
  const [interestsOpen, setInterestsOpen] = useState(false);
  const toggleInterests = () => {
    setInterestsOpen(!interestsOpen);
  };

  const [accordionOpen, setAccordionOpen] = useState(false);
  const toggleAccordion = () => {
    setAccordionOpen(!accordionOpen);
  };

  const formData = new FormData();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleTopup = () => {
    navigation.navigate('TopUp', {});
  };

  const uploadOldResumeFunc = () => {
    if (tempInfo.charge > account) {
      Alert.alert(
        'InSufficient Credit Alert',
        `You have ${account} credits but you need ${tempInfo.charge} credits. Please TopUp your wallet`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Add Credits', onPress: () => handleTopup() },
        ],
        { cancelable: false },
      );
    } else {
      Alert.alert(
        'Credit Deduction Alert',
        `${tempInfo.charge} credits will be deducted. Please confirm to proceed.`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Confirm', onPress: () => selectSingleFile() },
        ],
        { cancelable: false },
      );
    }
  };

  const selectSingleFile = async () => {
    try {
      const allowedTypes = [DocumentPicker.types.pdf];
      const res = await DocumentPicker.pick({ type: allowedTypes });

      if (res) {
        setUploadFileBtnText(res[0].name);
        formData.append('template', tempInfo.name);
        formData.append('files', res[0]);
        formData.append('template_charge', tempInfo.charge);

        await handleUpload(token.access);
      }
    } catch (err) {
      console.log("document picker error: " + err);
      setLoading(false);
      setUploadFileBtnText('Upload your resume');
    }
  };

  const handleUpload = async (accessToken:any) => {
    const payload = { formData: formData, token: accessToken };

    try {
      setLoading(true);
      const res = await dispatch(uploadOldResume(payload));

      setLoading(false);
      if (res.status <= 201) {
        setIsOldResumeUploaded(true);
        navigation.navigate('ResumeReview', {
          tempInfo: tempInfo,
          formData: res.data.msg,
          sections: formSections,
          docsId: res.data.docs_id,
          isOldResumeUploaded: true,
        });
      }
    } catch (error:any) {
      console.log("resume upload error: " + error);
      if (error.response && error.response.status === 401) {
        try {
          const newToken = await refreshToken();
          await handleUpload(newToken.access);
        } catch (refreshError) {
          setLoading(false);
          setUploadFileBtnText('Upload your resume');
          handleLogout();
        }
      }else if (error.response && error.response.status === 502) {
        setLoading(false);
        setUploadFileBtnText('Upload your resume');
        ToastAndroid.showWithGravityAndOffset(
          'Our server is experiencing heavy traffic. Please be patient.',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50
        );
      } else {
        setLoading(false);
        setUploadFileBtnText('Upload your resume');
      }
    } finally {
      setLoading(false);
    }
  };


  const renderFormFields = () => {
    return (
      <View style={ResumeFormStyle.form}>
        {Object.keys(formSections).map((section, index) => {
          const sectionCount = formSections[section];
          const addedCount = addedFieldCounts[section] || 0;

          if (sectionCount === 0) {
            return null;
          } else {
            return (
              <View
                key={index}
                style={
                  darkMode == false
                    ? { backgroundColor: '#fff' }
                    : { backgroundColor: '#1e1e1e' }
                }>
                {renderFieldsForSection(section, 1 + addedCount)}
                {sectionCount > 1 && section !== "skills" && (
                  <View style={ResumeFormStyle.addRemoveButton}>
                    <TouchableOpacity
                      style={
                        darkMode == false
                          ? ResumeFormStyle.addButton
                          : ResumeFormStyle.addButtonDark
                      }
                      onPress={() => handleRemoveField(section)}>
                      <Icons
                        name="minus"
                        color={darkMode == false ? '#42ccb4' : '#fff'}
                        size={12}
                      />
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={
                        darkMode == false
                          ? [
                            ResumeFormStyle.addButton,
                            ResumeFormStyle.backgroundColor,
                          ]
                          : [
                            ResumeFormStyle.addButtonDark,
                            ResumeFormStyle.backgroundColorDark,
                          ]
                      }
                      onPress={() => handleAddField(section)}>
                      <Icons
                        name="plus"
                        color={darkMode == false ? '#fff' : '#fff'}
                        size={12}
                      />
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          }
        })}
      </View>
    );
  };

  const renderFieldsForSection = (section: string, sectionCount: any) => {
    return Array.from({ length: sectionCount }).map((_, index) => (
      <View key={index} style={ResumeFormStyle.accrodionSection}>
        {section === 'education' ? (
          <TouchableOpacity
            onPress={toggleAccordion}
            style={
              darkMode == false
                ? [ResumeFormStyle.accrodionHead]
                : [ResumeFormStyle.accrodionHeadDark]
            }>
            <Text
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionLabel
                  : ResumeFormStyle.accordionLabelDark
              }>
              Education: {index + 1}
            </Text>
            <Icons
              name="arrow-down"
              color={darkMode == false ? '#1e1e1e' : '#fff'}
            />
          </TouchableOpacity>
        ) : (
          ''
        )}
        {section === 'experience' ? (
          <TouchableOpacity
            onPress={toggleExperience}
            style={
              darkMode == false
                ? [ResumeFormStyle.accrodionHead]
                : [ResumeFormStyle.accrodionHeadDark]
            }>
            <Text
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionLabel
                  : ResumeFormStyle.accordionLabelDark
              }>
              Work Experience: {index + 1}
            </Text>
            <Icons
              name="arrow-down"
              color={darkMode == false ? '#1e1e1e' : '#fff'}
            />
          </TouchableOpacity>
        ) : (
          ''
        )}
        {section === 'skills' ? (
          <TouchableOpacity
            onPress={toggleSkills}
            style={
              darkMode == false
                ? [ResumeFormStyle.accrodionHead]
                : [ResumeFormStyle.accrodionHeadDark]
            }>
            <Text
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionLabel
                  : ResumeFormStyle.accordionLabelDark
              }>
              Skills: {index + 1}
            </Text>
            <Icons
              name="arrow-down"
              color={darkMode == false ? '#1e1e1e' : '#fff'}
            />
          </TouchableOpacity>
        ) : (
          ''
        )}
        {section === 'projects' ? (
          <TouchableOpacity
            onPress={toggleProject}
            style={
              darkMode == false
                ? [ResumeFormStyle.accrodionHead]
                : [ResumeFormStyle.accrodionHeadDark]
            }>
            <Text
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionLabel
                  : ResumeFormStyle.accordionLabelDark
              }>
              Projects: {index + 1}
            </Text>
            <Icons
              name="arrow-down"
              color={darkMode == false ? '#1e1e1e' : '#fff'}
            />
          </TouchableOpacity>
        ) : (
          ''
        )}
        {section === 'certifications' ? (
          <TouchableOpacity
            onPress={toggleCertifications}
            style={
              darkMode == false
                ? [ResumeFormStyle.accrodionHead]
                : [ResumeFormStyle.accrodionHeadDark]
            }>
            <Text
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionLabel
                  : ResumeFormStyle.accordionLabelDark
              }>
              Certifications: {index + 1}
            </Text>
            <Icons
              name="arrow-down"
              color={darkMode == false ? '#1e1e1e' : '#fff'}
            />
          </TouchableOpacity>
        ) : (
          ''
        )}
        {section === 'languages' ? (
          <TouchableOpacity
            onPress={toggleLanguages}
            style={
              darkMode == false
                ? [ResumeFormStyle.accrodionHead]
                : [ResumeFormStyle.accrodionHeadDark]
            }>
            <Text
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionLabel
                  : ResumeFormStyle.accordionLabelDark
              }>
              Languages: {index + 1}
            </Text>
            <Icons
              name="arrow-down"
              color={darkMode == false ? '#1e1e1e' : '#fff'}
            />
          </TouchableOpacity>
        ) : (
          ''
        )}
        {section === 'socialWorks' ? (
          <TouchableOpacity
            onPress={toggleSocialWorks}
            style={
              darkMode == false
                ? [ResumeFormStyle.accrodionHead]
                : [ResumeFormStyle.accrodionHeadDark]
            }>
            <Text
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionLabel
                  : ResumeFormStyle.accordionLabelDark
              }>
              Volunteer Experience: {index + 1}
            </Text>
            <Icons
              name="arrow-down"
              color={darkMode == false ? '#1e1e1e' : '#fff'}
            />
          </TouchableOpacity>
        ) : (
          ''
        )}
        {section === 'interests' ? (
          <TouchableOpacity
            onPress={toggleInterests}
            style={
              darkMode == false
                ? [ResumeFormStyle.accrodionHead]
                : [ResumeFormStyle.accrodionHeadDark]
            }>
            <Text
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionLabel
                  : ResumeFormStyle.accordionLabelDark
              }>
              Hobbies and Interests: {index + 1}
            </Text>
            <Icons
              name="arrow-down"
              color={darkMode == false ? '#1e1e1e' : '#fff'}
            />
          </TouchableOpacity>
        ) : (
          ''
        )}
        {section === 'exxtracurricularActivities' ? (
          <TouchableOpacity
            onPress={toggleExxtracurricularActivities}
            style={
              darkMode == false
                ? [ResumeFormStyle.accrodionHead]
                : [ResumeFormStyle.accrodionHeadDark]
            }>
            <Text
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionLabel
                  : ResumeFormStyle.accordionLabelDark
              }>
              Extracurricular Activities: {index + 1}
            </Text>
            <Icons
              name="arrow-down"
              color={darkMode == false ? '#1e1e1e' : '#fff'}
            />
          </TouchableOpacity>
        ) : (
          ''
        )}

        {getFieldsForSection(section, index)}
      </View>
    ));
  };
  const handleEducationInputChange = (field: string, value: string, index: number) => {
    setFormField(prevState => ({
      ...prevState,
      education: prevState.education.map((edu, i) => {
        if (i === index) {
          return {
            ...edu,
            [field]: value,
          };
        }
        return edu;
      }),
    }));
  };
  const handleExperienceInputChange = (field: string, value: string, index: number) => {
    setFormField(prevState => ({
      ...prevState,
      experience: prevState.experience.map((exp, i) => {
        if (i === index) {
          return {
            ...exp,
            [field]: value,
          };
        }
        return exp;
      }),
    }));
  };
  const handleProjectInputChange = (field: string, value: string, index: number) => {
    setFormField(prevState => ({
      ...prevState,
      projects: prevState.projects.map((title, i) => {
        if (i === index) {
          return {
            ...title,
            [field]: value,
          };
        }
        return title;
      }),
    }));
  };
  const handleCertificationsInputChange = (field: string, value: string, index: number) => {
    setFormField(prevState => ({
      ...prevState,
      certifications: prevState.certifications.map((title, i) => {
        if (i === index) {
          return {
            ...title,
            [field]: value,
          };
        }
        return title;
      }),
    }));
  };
  const handleLanguageInputChange = (field: string, value: string, index: number) => {
    setFormField(prevState => ({
      ...prevState,
      languages: prevState.languages.map((title, i) => {
        if (i === index) {
          return {
            ...title,
            [field]: value,
          };
        }
        return title;
      }),
    }));
  };
  const handleSocialWorksInputChange = (field: string, value: string, index: number) => {
    setFormField(prevState => ({
      ...prevState,
      socialWorks: prevState.socialWorks.map((title, i) => {
        if (i === index) {
          return {
            ...title,
            [field]: value,
          };
        }
        return title;
      }),
    }));
  };
  const handleReferencesInputChange = (field: string, value: string, index: number) => {
    setFormField(prevState => ({
      ...prevState,
      references: prevState.references.map((title, i) => {
        if (i === index) {
          return {
            ...title,
            [field]: value,
          };
        }
        return title;
      }),
    }));
  };

  const getFieldsForSection = (section: any, index: number) => {
    if (formType === 'General') {
      switch (section) {
        case 'personalInformation':
          return (
            <>
              <TouchableOpacity
                onPress={togglePersonalInformation}
                style={
                  darkMode == false
                    ? [ResumeFormStyle.accrodionHead]
                    : [ResumeFormStyle.accrodionHeadDark]
                }>
                <Text
                  style={
                    darkMode == false
                      ? ResumeFormStyle.accordionLabel
                      : ResumeFormStyle.accordionLabelDark
                  }>
                  Personal Information:
                </Text>
                <Icons
                  name="arrow-down"
                  color={darkMode == false ? '#1e1e1e' : '#fff'}
                />
              </TouchableOpacity>
              <Collapsible
                duration={1}
                collapsed={!personalInformationOpen}
                style={
                  darkMode == false
                    ? ResumeFormStyle.accordionBody
                    : ResumeFormStyle.accordionBodyDark
                }>
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  value={formField.personalInformation.firstName || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        firstName: value,
                      },
                    }))
                  }
                  placeholder="First Name"
                />

                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  value={formField.personalInformation.lastName || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        lastName: value,
                      },
                    }))
                  }
                  placeholder="Last Name"
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Phone"
                  value={formField.personalInformation.phone || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        phone: value,
                      },
                    }))
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Email"
                  value={formField.personalInformation.email || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        email: value,
                      },
                    }))
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Address"
                  value={formField.personalInformation.address || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        address: value,
                      },
                    }))
                  }
                />
              </Collapsible>
            </>
          );

        case 'summary':
          return (
            <>
              <TouchableOpacity
                onPress={toggleSummary}
                style={
                  darkMode == false
                    ? [ResumeFormStyle.accrodionHead]
                    : [ResumeFormStyle.accrodionHeadDark]
                }>
                <Text
                  style={
                    darkMode == false
                      ? ResumeFormStyle.accordionLabel
                      : ResumeFormStyle.accordionLabelDark
                  }>
                  Professional Summary:
                </Text>
                <Icons
                  name="arrow-down"
                  color={darkMode == false ? '#1e1e1e' : '#fff'}
                />
              </TouchableOpacity>
              <Collapsible
                duration={1}
                collapsed={!summaryOpen}
                style={
                  darkMode == false
                    ? ResumeFormStyle.accordionBody
                    : ResumeFormStyle.accordionBodyDark
                }>
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.textAreaInput
                      : ResumeFormStyle.textAreaInputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  multiline
                  numberOfLines={7}
                  textAlignVertical="top"
                  value={formField.summary || ''}
                  onChangeText={text =>
                    setFormField(prevState => ({
                      ...prevState,
                      summary: text,
                    }))
                  }
                  placeholder="Brief overview of skills, experiences, and career goals."
                />
              </Collapsible>
            </>
          );

        case 'skills':
          return (
            <Collapsible
              duration={1}
              collapsed={!skillsOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode === false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Enter Your Skills"
                value={formField.skills}
                onChangeText={value => {
                  const newSkills = value.split(',').map((skill) => skill.trim(" "));
                  setFormField({ ...formField, skills: newSkills });
                }}
              />
            </Collapsible>
          );

        case 'experience':
          return (
            <Collapsible
              duration={1}
              collapsed={!experienceOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              {/* <Text style={ResumeFormStyle.label}>Work Experience:</Text> */}
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Job Title"
                value={formField.experience[index].position || ''}
                onChangeText={value =>
                  handleExperienceInputChange('position', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Company"
                value={formField.experience[index].company || ''}
                onChangeText={value =>
                  handleExperienceInputChange('company', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Location"
                value={formField.experience[index].location || ''}
                onChangeText={value =>
                  handleExperienceInputChange('location', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Start Date"
                value={formField.experience[index].startDate || ''}
                onChangeText={value =>
                  handleExperienceInputChange('startDate', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="End Date"
                value={formField.experience[index].endDate || ''}
                onChangeText={value =>
                  handleExperienceInputChange('endDate', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.textAreaInput
                    : ResumeFormStyle.textAreaInputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                multiline
                numberOfLines={7}
                textAlignVertical="top"
                value={formField.experience[index].responsibilities || ''}
                onChangeText={value =>
                  handleExperienceInputChange('responsibilities', value, index)
                }
                placeholder="Responsibilities"
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.textAreaInput
                    : ResumeFormStyle.textAreaInputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                multiline
                numberOfLines={7}
                textAlignVertical="top"
                value={formField.experience[index].achievements || ''}
                onChangeText={value =>
                  handleExperienceInputChange('achievements', value, index)
                }
                placeholder="Achievements"
              />
            </Collapsible>
          );

        case 'education':
          return (
            <>
              <Collapsible
                duration={1}
                collapsed={!accordionOpen}
                style={
                  darkMode == false
                    ? ResumeFormStyle.accordionBody
                    : ResumeFormStyle.accordionBodyDark
                }>
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Degree"
                  value={formField.education[index].degree || ''}
                  onChangeText={value =>
                    handleEducationInputChange('degree', value, index)
                  }
                />

                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Major"
                  value={formField.education[index].major || ''}
                  onChangeText={value =>
                    handleEducationInputChange('major', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="University or College"
                  value={formField.education[index].institution || ''}
                  onChangeText={value =>
                    handleEducationInputChange('institution', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Location"
                  value={formField.education[index].location || ''}
                  onChangeText={value =>
                    handleEducationInputChange('location', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Graduation Year"
                  value={formField.education[index].graduationDate || ''}
                  onChangeText={value =>
                    handleEducationInputChange('graduationDate', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="GPA (if applicable)"
                  value={formField.education[index].additionalDetails || ''}
                  onChangeText={value =>
                    handleEducationInputChange(
                      'additionalDetails',
                      value,
                      index,
                    )
                  }
                />
              </Collapsible>
            </>
          );

        case 'projects':
          return (
            <Collapsible
              duration={1}
              collapsed={!projectOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              {/* <Text style={ResumeFormStyle.label}>Projects:</Text> */}
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Project Title"
                value={formField.projects[index].title || ''}
                onChangeText={value =>
                  handleProjectInputChange('title', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.textAreaInput
                    : ResumeFormStyle.textAreaInputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                multiline
                numberOfLines={7}
                textAlignVertical="top"
                value={formField.projects[index].description || ''}
                onChangeText={value =>
                  handleProjectInputChange('description', value, index)
                }
                placeholder="Project Description"
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Technologies used"
                value={
                  formField.projects[index].technologiesUsed.join(', ') || ''
                }
                onChangeText={value => {
                  const updatedProjects = [...formField.projects];
                  updatedProjects[index].technologiesUsed = value
                    .split(',')
                    .map(tech => tech.trim());
                  setFormField({ ...formField, projects: updatedProjects });
                }}
              />

              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Project URL"
                value={formField.projects[index].url || ''}
                onChangeText={value =>
                  handleProjectInputChange('url', value, index)
                }
              />
            </Collapsible>
          );

        case 'certifications':
          return (
            <Collapsible duration={1} collapsed={!certificationsOpen}>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Certification Name"
                value={formField.certifications[index].name || ''}
                onChangeText={value =>
                  handleCertificationsInputChange('name', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Issuing Organization"
                value={formField.certifications[index].authority || ''}
                onChangeText={value =>
                  handleCertificationsInputChange('authority', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Date of Certification"
                value={formField.certifications[index].date || ''}
                onChangeText={value =>
                  handleCertificationsInputChange('date', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Certificate Description"
                value={formField.certifications[index].description || ''}
                onChangeText={value =>
                  handleCertificationsInputChange('description', value, index)
                }
              />
            </Collapsible>
          );

        case 'languages':
          return (
            <Collapsible duration={1} collapsed={!languagesOpen}>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Language"
                value={formField.languages[index].language || ''}
                onChangeText={value =>
                  handleLanguageInputChange('language', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Proficiency (ex. Low, Medium, HigH)"
                value={formField.languages[index].proficiency || ''}
                onChangeText={value =>
                  handleLanguageInputChange('proficiency', value, index)
                }
              />
            </Collapsible>
          );

        case 'exxtracurricularActivities':
          return (
            <Collapsible
              duration={1}
              collapsed={!exxtracurricularActivitiesOpen}>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Clubs, Sports, Volunteering, etc."
                value={formField.extracurricularActivities[index] || ''}
                onChangeText={value => {
                  const updatedSkills = [
                    ...formField.extracurricularActivities,
                  ];
                  updatedSkills[index] = value;
                  setFormField({
                    ...formField,
                    extracurricularActivities: updatedSkills,
                  });
                }}
              />
            </Collapsible>
          );

        case 'socialWorks':
          return (
            <Collapsible duration={1} collapsed={!socialWorksOpen}>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Organization"
                value={formField.socialWorks[index].organization || ''}
                onChangeText={value =>
                  handleSocialWorksInputChange('organization', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Volunteering Role"
                value={formField.socialWorks[index].role || ''}
                onChangeText={value =>
                  handleSocialWorksInputChange('role', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Start Date"
                value={formField.socialWorks[index].startDate || ''}
                onChangeText={value =>
                  handleSocialWorksInputChange('startDate', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="End Date"
                value={formField.socialWorks[index].endDate || ''}
                onChangeText={value =>
                  handleSocialWorksInputChange('endDate', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.textAreaInput
                    : ResumeFormStyle.textAreaInputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                multiline
                numberOfLines={7}
                textAlignVertical="top"
                value={formField.socialWorks[index].description || ''}
                onChangeText={value =>
                  handleSocialWorksInputChange('description', value, index)
                }
                placeholder="Role and Contributions"
              />
            </Collapsible>
          );

        case 'interests':
          return (
            <Collapsible
              duration={1}
              collapsed={!interestsOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Personal interests outside of work/study"
                value={formField.interests[index] || ''}
                onChangeText={value => {
                  const updatedInterests = [...formField.interests];
                  updatedInterests[index] = value;
                  setFormField({ ...formField, interests: updatedInterests });
                }}
              />
            </Collapsible>
          );

        case 'references':
          return (
            <>
              <TouchableOpacity
                onPress={toggleSummary}
                style={
                  darkMode == false
                    ? [ResumeFormStyle.accrodionHead]
                    : [ResumeFormStyle.accrodionHeadDark]
                }>
                <Text
                  style={
                    darkMode == false
                      ? ResumeFormStyle.accordionLabel
                      : ResumeFormStyle.accordionLabelDark
                  }>
                  References:
                </Text>
                <Icons
                  name="arrow-down"
                  color={darkMode == false ? '#1e1e1e' : '#fff'}
                />
              </TouchableOpacity>
              <Collapsible
                duration={1}
                collapsed={!summaryOpen}
                style={
                  darkMode == false
                    ? ResumeFormStyle.accordionBody
                    : ResumeFormStyle.accordionBodyDark
                }>
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Name"
                  value={formField.references[index].name || ''}
                  onChangeText={value =>
                    handleReferencesInputChange('name', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Position"
                  value={formField.references[index].position || ''}
                  onChangeText={value =>
                    handleReferencesInputChange('position', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Company"
                  value={formField.references[index].company || ''}
                  onChangeText={value =>
                    handleReferencesInputChange('company', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Contact"
                  value={formField.references[index].contact || ''}
                  onChangeText={value =>
                    handleReferencesInputChange('contact', value, index)
                  }
                />
              </Collapsible>
            </>
          );

        default:
          return null;
      }
    } else if (formType === 'Fresher') {
      switch (section) {
        case 'personalInformation':
          return (
            <>
              <TouchableOpacity
                onPress={togglePersonalInformation}
                style={
                  darkMode == false
                    ? [ResumeFormStyle.accrodionHead]
                    : [ResumeFormStyle.accrodionHeadDark]
                }>
                <Text
                  style={
                    darkMode == false
                      ? ResumeFormStyle.accordionLabel
                      : ResumeFormStyle.accordionLabelDark
                  }>
                  Personal Information:
                </Text>
                <Icons
                  name="arrow-down"
                  color={darkMode == false ? '#1e1e1e' : '#fff'}
                />
              </TouchableOpacity>
              <Collapsible
                duration={1}
                collapsed={!personalInformationOpen}
                style={
                  darkMode == false
                    ? ResumeFormStyle.accordionBody
                    : ResumeFormStyle.accordionBodyDark
                }>
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  value={formField.personalInformation.firstName || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        firstName: value,
                      },
                    }))
                  }
                  placeholder="First Name"
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  value={formField.personalInformation.lastName || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        lastName: value,
                      },
                    }))
                  }
                  placeholder="Last Name"
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Phone"
                  value={formField.personalInformation.phone || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        phone: value,
                      },
                    }))
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Email"
                  value={formField.personalInformation.email || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        email: value,
                      },
                    }))
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Address"
                  value={formField.personalInformation.address || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        address: value,
                      },
                    }))
                  }
                />
              </Collapsible>
            </>
          );

        case 'summary':
          return (
            <>
              <TouchableOpacity
                onPress={toggleSummary}
                style={
                  darkMode == false
                    ? [ResumeFormStyle.accrodionHead]
                    : [ResumeFormStyle.accrodionHeadDark]
                }>
                <Text
                  style={
                    darkMode == false
                      ? ResumeFormStyle.accordionLabel
                      : ResumeFormStyle.accordionLabelDark
                  }>
                  Professional Summary:
                </Text>
                <Icons
                  name="arrow-down"
                  color={darkMode == false ? '#1e1e1e' : '#fff'}
                />
              </TouchableOpacity>
              <Collapsible
                duration={1}
                collapsed={!summaryOpen}
                style={
                  darkMode == false
                    ? ResumeFormStyle.accordionBody
                    : ResumeFormStyle.accordionBodyDark
                }>
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.textAreaInput
                      : ResumeFormStyle.textAreaInputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  multiline
                  numberOfLines={7}
                  textAlignVertical="top"
                  value={formField.summary || ''}
                  onChangeText={text =>
                    setFormField(prevState => ({
                      ...prevState,
                      summary: text,
                    }))
                  }
                  placeholder="Brief overview of skills, experiences, and career goals."
                />
              </Collapsible>
            </>
          );

        case 'education':
          return (
            <>
              <Collapsible
                duration={1}
                collapsed={!accordionOpen}
                style={
                  darkMode == false
                    ? ResumeFormStyle.accordionBody
                    : ResumeFormStyle.accordionBodyDark
                }>
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Degree"
                  value={formField.education[index].degree || ''}
                  onChangeText={value =>
                    handleEducationInputChange('degree', value, index)
                  }
                />

                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Major"
                  value={formField.education[index].major || ''}
                  onChangeText={value =>
                    handleEducationInputChange('major', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="University or College"
                  value={formField.education[index].institution || ''}
                  onChangeText={value =>
                    handleEducationInputChange('institution', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Location"
                  value={formField.education[index].location || ''}
                  onChangeText={value =>
                    handleEducationInputChange('location', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Graduation Year"
                  value={formField.education[index].graduationDate || ''}
                  onChangeText={value =>
                    handleEducationInputChange('graduationDate', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="GPA (if applicable)"
                  value={formField.education[index].additionalDetails || ''}
                  onChangeText={value =>
                    handleEducationInputChange(
                      'additionalDetails',
                      value,
                      index,
                    )
                  }
                />
              </Collapsible>
            </>
          );

        case 'experience':
          return (
            <Collapsible
              duration={1}
              collapsed={!experienceOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Job Title"
                value={formField.experience[index].position || ''}
                onChangeText={value =>
                  handleExperienceInputChange('position', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Company"
                value={formField.experience[index].company || ''}
                onChangeText={value =>
                  handleExperienceInputChange('company', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Location"
                value={formField.experience[index].location || ''}
                onChangeText={value =>
                  handleExperienceInputChange('location', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Start Date"
                value={formField.experience[index].startDate || ''}
                onChangeText={value =>
                  handleExperienceInputChange('startDate', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="End Date"
                value={formField.experience[index].endDate || ''}
                onChangeText={value =>
                  handleExperienceInputChange('endDate', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.textAreaInput
                    : ResumeFormStyle.textAreaInputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                multiline
                numberOfLines={7}
                textAlignVertical="top"
                value={formField.experience[index].responsibilities || ''}
                onChangeText={value =>
                  handleExperienceInputChange('responsibilities', value, index)
                }
                placeholder="Responsibilities"
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.textAreaInput
                    : ResumeFormStyle.textAreaInputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                multiline
                numberOfLines={7}
                textAlignVertical="top"
                value={formField.experience[index].achievements || ''}
                onChangeText={value =>
                  handleExperienceInputChange('achievements', value, index)
                }
                placeholder="Achievements"
              />
            </Collapsible>
          );

        case 'skills':
          return (
            <Collapsible
              duration={1}
              collapsed={!skillsOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode === false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Enter Your Skills"
                value={formField.skills}
                onChangeText={value => {
                  const newSkills = value.split(',').map((skill) => skill.trim(" "));
                  setFormField({ ...formField, skills: newSkills });
                }}
              />
            </Collapsible>
          );

        case 'projects':
          return (
            <Collapsible
              duration={1}
              collapsed={!projectOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Project Title"
                value={formField.projects[index].title || ''}
                onChangeText={value =>
                  handleProjectInputChange('title', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.textAreaInput
                    : ResumeFormStyle.textAreaInputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                multiline
                numberOfLines={7}
                textAlignVertical="top"
                value={formField.projects[index].description || ''}
                onChangeText={value =>
                  handleProjectInputChange('description', value, index)
                }
                placeholder="Project Description"
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Technologies used"
                value={
                  formField.projects[index].technologiesUsed.join(', ') || ''
                }
                onChangeText={value => {
                  const updatedProjects = [...formField.projects];
                  updatedProjects[index].technologiesUsed = value
                    .split(',')
                    .map(tech => tech.trim());
                  setFormField({ ...formField, projects: updatedProjects });
                }}
              />

              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Project URL"
                value={formField.projects[index].url || ''}
                onChangeText={value =>
                  handleProjectInputChange('url', value, index)
                }
              />
            </Collapsible>
          );

        case 'languages':
          return (
            <Collapsible
              duration={1}
              collapsed={!languagesOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Language"
                value={formField.languages[index].language || ''}
                onChangeText={value =>
                  handleLanguageInputChange('language', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Proficiency (ex. Low, Medium, HigH)"
                value={formField.languages[index].proficiency || ''}
                onChangeText={value =>
                  handleLanguageInputChange('proficiency', value, index)
                }
              />
            </Collapsible>
          );

        case 'exxtracurricularActivities':
          return (
            <Collapsible
              duration={1}
              collapsed={!exxtracurricularActivitiesOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>

              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Clubs, Sports, Volunteering, etc."
                value={formField.extracurricularActivities[index] || ''}
                onChangeText={value => {
                  const updatedSkills = [
                    ...formField.extracurricularActivities,
                  ];
                  updatedSkills[index] = value;
                  setFormField({
                    ...formField,
                    extracurricularActivities: updatedSkills,
                  });
                }}
              />
            </Collapsible>
          );

        default:
          return null;
      }
    } else if (formType === 'IT Professional') {
      switch (section) {
        case 'personalInformation':
          return (
            <>
              <TouchableOpacity
                onPress={togglePersonalInformation}
                style={
                  darkMode == false
                    ? [ResumeFormStyle.accrodionHead]
                    : [ResumeFormStyle.accrodionHeadDark]
                }>
                <Text
                  style={
                    darkMode == false
                      ? ResumeFormStyle.accordionLabel
                      : ResumeFormStyle.accordionLabelDark
                  }>
                  Personal Information:
                </Text>
                <Icons
                  name="arrow-down"
                  color={darkMode == false ? '#1e1e1e' : '#fff'}
                />
              </TouchableOpacity>
              <Collapsible
                duration={1}
                collapsed={!personalInformationOpen}
                style={
                  darkMode == false
                    ? ResumeFormStyle.accordionBody
                    : ResumeFormStyle.accordionBodyDark
                }>
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  value={formField.personalInformation.firstName || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        firstName: value,
                      },
                    }))
                  }
                  placeholder="First Name"
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  value={formField.personalInformation.lastName || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        lastName: value,
                      },
                    }))
                  }
                  placeholder="Last Name"
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Phone"
                  value={formField.personalInformation.phone || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        phone: value,
                      },
                    }))
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Email"
                  value={formField.personalInformation.email || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        email: value,
                      },
                    }))
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Address"
                  value={formField.personalInformation.address || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        address: value,
                      },
                    }))
                  }
                />
              </Collapsible>
            </>
          );

        case 'summary':
          return (
            <>
              <TouchableOpacity
                onPress={toggleSummary}
                style={
                  darkMode == false
                    ? [ResumeFormStyle.accrodionHead]
                    : [ResumeFormStyle.accrodionHeadDark]
                }>
                <Text
                  style={
                    darkMode == false
                      ? ResumeFormStyle.accordionLabel
                      : ResumeFormStyle.accordionLabelDark
                  }>
                  Professional Summary:
                </Text>
                <Icons
                  name="arrow-down"
                  color={darkMode == false ? '#1e1e1e' : '#fff'}
                />
              </TouchableOpacity>
              <Collapsible
                duration={1}
                collapsed={!summaryOpen}
                style={
                  darkMode == false
                    ? ResumeFormStyle.accordionBody
                    : ResumeFormStyle.accordionBodyDark
                }>
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.textAreaInput
                      : ResumeFormStyle.textAreaInputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  multiline
                  numberOfLines={7}
                  textAlignVertical="top"
                  value={formField.summary || ''}
                  onChangeText={text =>
                    setFormField(prevState => ({
                      ...prevState,
                      summary: text,
                    }))
                  }
                  placeholder="Brief overview of skills, experiences, and career goals."
                />
              </Collapsible>
            </>
          );

        case 'skills':
          return (
            <Collapsible
              duration={1}
              collapsed={!skillsOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode === false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Enter Your Skills"
                value={formField.skills}
                onChangeText={value => {
                  const newSkills = value.split(',').map((skill) => skill.trim(" "));
                  setFormField({ ...formField, skills: newSkills });
                }}
              />
            </Collapsible>
          );

        case 'experience':
          return (
            <Collapsible
              duration={1}
              collapsed={!experienceOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Job Title"
                value={formField.experience[index].position || ''}
                onChangeText={value =>
                  handleExperienceInputChange('position', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Company"
                value={formField.experience[index].company || ''}
                onChangeText={value =>
                  handleExperienceInputChange('company', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Location"
                value={formField.experience[index].location || ''}
                onChangeText={value =>
                  handleExperienceInputChange('location', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Start Date"
                value={formField.experience[index].startDate || ''}
                onChangeText={value =>
                  handleExperienceInputChange('startDate', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="End Date"
                value={formField.experience[index].endDate || ''}
                onChangeText={value =>
                  handleExperienceInputChange('endDate', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.textAreaInput
                    : ResumeFormStyle.textAreaInputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                multiline
                numberOfLines={7}
                textAlignVertical="top"
                value={formField.experience[index].responsibilities || ''}
                onChangeText={value =>
                  handleExperienceInputChange('responsibilities', value, index)
                }
                placeholder="Responsibilities"
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.textAreaInput
                    : ResumeFormStyle.textAreaInputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                multiline
                numberOfLines={7}
                textAlignVertical="top"
                value={formField.experience[index].achievements || ''}
                onChangeText={value =>
                  handleExperienceInputChange('achievements', value, index)
                }
                placeholder="Achievements"
              />
            </Collapsible>
          );

        case 'education':
          return (
            <>
              <Collapsible
                duration={1}
                collapsed={!accordionOpen}
                style={
                  darkMode == false
                    ? ResumeFormStyle.accordionBody
                    : ResumeFormStyle.accordionBodyDark
                }>
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Degree"
                  value={formField.education[index].degree || ''}
                  onChangeText={value =>
                    handleEducationInputChange('degree', value, index)
                  }
                />

                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Major"
                  value={formField.education[index].major || ''}
                  onChangeText={value =>
                    handleEducationInputChange('major', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="University or College"
                  value={formField.education[index].institution || ''}
                  onChangeText={value =>
                    handleEducationInputChange('institution', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Location"
                  value={formField.education[index].location || ''}
                  onChangeText={value =>
                    handleEducationInputChange('location', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Graduation Year"
                  value={formField.education[index].graduationDate || ''}
                  onChangeText={value =>
                    handleEducationInputChange('graduationDate', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="GPA (if applicable)"
                  value={formField.education[index].additionalDetails || ''}
                  onChangeText={value =>
                    handleEducationInputChange(
                      'additionalDetails',
                      value,
                      index,
                    )
                  }
                />
              </Collapsible>
            </>
          );

        case 'certifications':
          return (
            <Collapsible
              duration={1}
              collapsed={!certificationsOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Certification Name"
                value={formField.certifications[index].name || ''}
                onChangeText={value =>
                  handleCertificationsInputChange('name', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Issuing Organization"
                value={formField.certifications[index].authority || ''}
                onChangeText={value =>
                  handleCertificationsInputChange('authority', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Date of Certification"
                value={formField.certifications[index].date || ''}
                onChangeText={value =>
                  handleCertificationsInputChange('date', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Certificate Description"
                value={formField.certifications[index].description || ''}
                onChangeText={value =>
                  handleCertificationsInputChange('description', value, index)
                }
              />
            </Collapsible>
          );

        case 'projects':
          return (
            <Collapsible
              duration={1}
              collapsed={!projectOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Project Title"
                value={formField.projects[index].title || ''}
                onChangeText={value =>
                  handleProjectInputChange('title', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.textAreaInput
                    : ResumeFormStyle.textAreaInputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                multiline
                numberOfLines={7}
                textAlignVertical="top"
                value={formField.projects[index].description || ''}
                onChangeText={value =>
                  handleProjectInputChange('description', value, index)
                }
                placeholder="Project Description"
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Technologies used"
                value={
                  formField.projects[index].technologiesUsed.join(', ') || ''
                }
                onChangeText={value => {
                  const updatedProjects = [...formField.projects];
                  updatedProjects[index].technologiesUsed = value
                    .split(',')
                    .map(tech => tech.trim());
                  setFormField({ ...formField, projects: updatedProjects });
                }}
              />

              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Project URL"
                value={formField.projects[index].url || ''}
                onChangeText={value =>
                  handleProjectInputChange('url', value, index)
                }
              />
            </Collapsible>
          );

        case 'interests':
          return (
            <Collapsible
              duration={1}
              collapsed={!interestsOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Personal interests outside of work/study"
                value={formField.interests[index] || ''}
                onChangeText={value => {
                  const updatedInterests = [...formField.interests];
                  updatedInterests[index] = value;
                  setFormField({ ...formField, interests: updatedInterests });
                }}
              />
            </Collapsible>
          );

        default:
          return null;
      }
    } else if (formType === 'Sales Professional') {
      switch (section) {
        case 'personalInformation':
          return (
            <>
              <TouchableOpacity
                onPress={togglePersonalInformation}
                style={
                  darkMode == false
                    ? [ResumeFormStyle.accrodionHead]
                    : [ResumeFormStyle.accrodionHeadDark]
                }>
                <Text
                  style={
                    darkMode == false
                      ? ResumeFormStyle.accordionLabel
                      : ResumeFormStyle.accordionLabelDark
                  }>
                  Personal Information:
                </Text>
                <Icons
                  name="arrow-down"
                  color={darkMode == false ? '#1e1e1e' : '#fff'}
                />
              </TouchableOpacity>
              <Collapsible
                duration={1}
                collapsed={!personalInformationOpen}
                style={
                  darkMode == false
                    ? ResumeFormStyle.accordionBody
                    : ResumeFormStyle.accordionBodyDark
                }>
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  value={formField.personalInformation.firstName || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        firstName: value,
                      },
                    }))
                  }
                  placeholder="First Name"
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  value={formField.personalInformation.lastName || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        lastName: value,
                      },
                    }))
                  }
                  placeholder="Last Name"
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Phone"
                  value={formField.personalInformation.phone || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        phone: value,
                      },
                    }))
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Email"
                  value={formField.personalInformation.email || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        email: value,
                      },
                    }))
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Address"
                  value={formField.personalInformation.address || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        address: value,
                      },
                    }))
                  }
                />
              </Collapsible>
            </>
          );

        case 'summary':
          return (
            <>
              <TouchableOpacity
                onPress={toggleSummary}
                style={
                  darkMode == false
                    ? [ResumeFormStyle.accrodionHead]
                    : [ResumeFormStyle.accrodionHeadDark]
                }>
                <Text
                  style={
                    darkMode == false
                      ? ResumeFormStyle.accordionLabel
                      : ResumeFormStyle.accordionLabelDark
                  }>
                  Professional Summary:
                </Text>
                <Icons
                  name="arrow-down"
                  color={darkMode == false ? '#1e1e1e' : '#fff'}
                />
              </TouchableOpacity>
              <Collapsible
                duration={1}
                collapsed={!summaryOpen}
                style={
                  darkMode == false
                    ? ResumeFormStyle.accordionBody
                    : ResumeFormStyle.accordionBodyDark
                }>
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.textAreaInput
                      : ResumeFormStyle.textAreaInputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  multiline
                  numberOfLines={7}
                  textAlignVertical="top"
                  value={formField.summary || ''}
                  onChangeText={text =>
                    setFormField(prevState => ({
                      ...prevState,
                      summary: text,
                    }))
                  }
                  placeholder="Brief overview of skills, experiences, and career goals."
                />
              </Collapsible>
            </>
          );

        case 'skills':
          return (
            <Collapsible
              duration={1}
              collapsed={!skillsOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode === false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Enter Your Skills"
                value={formField.skills}
                onChangeText={value => {
                  const newSkills = value.split(',').map((skill) => skill.trim(" "));
                  setFormField({ ...formField, skills: newSkills });
                }}
              />
            </Collapsible>
          );

        case 'experience':
          return (
            <Collapsible
              duration={1}
              collapsed={!experienceOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Job Title"
                value={formField.experience[index].position || ''}
                onChangeText={value =>
                  handleExperienceInputChange('position', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Company"
                value={formField.experience[index].company || ''}
                onChangeText={value =>
                  handleExperienceInputChange('company', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Location"
                value={formField.experience[index].location || ''}
                onChangeText={value =>
                  handleExperienceInputChange('location', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Start Date"
                value={formField.experience[index].startDate || ''}
                onChangeText={value =>
                  handleExperienceInputChange('startDate', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="End Date"
                value={formField.experience[index].endDate || ''}
                onChangeText={value =>
                  handleExperienceInputChange('endDate', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.textAreaInput
                    : ResumeFormStyle.textAreaInputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                multiline
                numberOfLines={7}
                textAlignVertical="top"
                value={formField.experience[index].responsibilities || ''}
                onChangeText={value =>
                  handleExperienceInputChange('responsibilities', value, index)
                }
                placeholder="Responsibilities"
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.textAreaInput
                    : ResumeFormStyle.textAreaInputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                multiline
                numberOfLines={7}
                textAlignVertical="top"
                value={formField.experience[index].achievements || ''}
                onChangeText={value =>
                  handleExperienceInputChange('achievements', value, index)
                }
                placeholder="Achievements"
              />
            </Collapsible>
          );

        case 'education':
          return (
            <>
              <Collapsible
                duration={1}
                collapsed={!accordionOpen}
                style={
                  darkMode == false
                    ? ResumeFormStyle.accordionBody
                    : ResumeFormStyle.accordionBodyDark
                }>
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Degree"
                  value={formField.education[index].degree || ''}
                  onChangeText={value =>
                    handleEducationInputChange('degree', value, index)
                  }
                />

                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Major"
                  value={formField.education[index].major || ''}
                  onChangeText={value =>
                    handleEducationInputChange('major', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="University or College"
                  value={formField.education[index].institution || ''}
                  onChangeText={value =>
                    handleEducationInputChange('institution', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Location"
                  value={formField.education[index].location || ''}
                  onChangeText={value =>
                    handleEducationInputChange('location', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Graduation Year"
                  value={formField.education[index].graduationDate || ''}
                  onChangeText={value =>
                    handleEducationInputChange('graduationDate', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="GPA (if applicable)"
                  value={formField.education[index].additionalDetails || ''}
                  onChangeText={value =>
                    handleEducationInputChange(
                      'additionalDetails',
                      value,
                      index,
                    )
                  }
                />
              </Collapsible>
            </>
          );

        case 'certifications':
          return (
            <Collapsible
              duration={1}
              collapsed={!certificationsOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Certification Name"
                value={formField.certifications[index].name || ''}
                onChangeText={value =>
                  handleCertificationsInputChange('name', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Issuing Organization"
                value={formField.certifications[index].authority || ''}
                onChangeText={value =>
                  handleCertificationsInputChange('authority', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Date of Certification"
                value={formField.certifications[index].date || ''}
                onChangeText={value =>
                  handleCertificationsInputChange('date', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Certificate Description"
                value={formField.certifications[index].description || ''}
                onChangeText={value =>
                  handleCertificationsInputChange('description', value, index)
                }
              />
            </Collapsible>
          );

        case 'projects':
          return (
            <Collapsible
              duration={1}
              collapsed={!projectOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Project Title"
                value={formField.projects[index].title || ''}
                onChangeText={value =>
                  handleProjectInputChange('title', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.textAreaInput
                    : ResumeFormStyle.textAreaInputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                multiline
                numberOfLines={7}
                textAlignVertical="top"
                value={formField.projects[index].description || ''}
                onChangeText={value =>
                  handleProjectInputChange('description', value, index)
                }
                placeholder="Project Description"
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Technologies used"
                value={
                  formField.projects[index].technologiesUsed.join(', ') || ''
                }
                onChangeText={value => {
                  const updatedProjects = [...formField.projects];
                  updatedProjects[index].technologiesUsed = value
                    .split(',')
                    .map(tech => tech.trim());
                  setFormField({ ...formField, projects: updatedProjects });
                }}
              />

              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Project URL"
                value={formField.projects[index].url || ''}
                onChangeText={value =>
                  handleProjectInputChange('url', value, index)
                }
              />
            </Collapsible>
          );

        case 'interests':
          return (
            <Collapsible
              duration={1}
              collapsed={!interestsOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Personal interests outside of work/study"
                value={formField.interests[index] || ''}
                onChangeText={value => {
                  const updatedInterests = [...formField.interests];
                  updatedInterests[index] = value;
                  setFormField({ ...formField, interests: updatedInterests });
                }}
              />
            </Collapsible>
          );

        default:
          return null;
      }
    } else if (formType === 'Marketing Professional') {
      switch (section) {
        case 'personalInformation':
          return (
            <>
              <TouchableOpacity
                onPress={togglePersonalInformation}
                style={
                  darkMode == false
                    ? [ResumeFormStyle.accrodionHead]
                    : [ResumeFormStyle.accrodionHeadDark]
                }>
                <Text
                  style={
                    darkMode == false
                      ? ResumeFormStyle.accordionLabel
                      : ResumeFormStyle.accordionLabelDark
                  }>
                  Personal Information:
                </Text>
                <Icons
                  name="arrow-down"
                  color={darkMode == false ? '#1e1e1e' : '#fff'}
                />
              </TouchableOpacity>
              <Collapsible
                duration={1}
                collapsed={!personalInformationOpen}
                style={
                  darkMode == false
                    ? ResumeFormStyle.accordionBody
                    : ResumeFormStyle.accordionBodyDark
                }>
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  value={formField.personalInformation.firstName || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        firstName: value,
                      },
                    }))
                  }
                  placeholder="First Name"
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  value={formField.personalInformation.lastName || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        lastName: value,
                      },
                    }))
                  }
                  placeholder="Last Name"
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Phone"
                  value={formField.personalInformation.phone || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        phone: value,
                      },
                    }))
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Email"
                  value={formField.personalInformation.email || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        email: value,
                      },
                    }))
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Address"
                  value={formField.personalInformation.address || ''}
                  onChangeText={value =>
                    setFormField(prevData => ({
                      ...prevData,
                      personalInformation: {
                        ...prevData.personalInformation,
                        address: value,
                      },
                    }))
                  }
                />
              </Collapsible>
            </>
          );

        case 'summary':
          return (
            <>
              <TouchableOpacity
                onPress={toggleSummary}
                style={
                  darkMode == false
                    ? [ResumeFormStyle.accrodionHead]
                    : [ResumeFormStyle.accrodionHeadDark]
                }>
                <Text
                  style={
                    darkMode == false
                      ? ResumeFormStyle.accordionLabel
                      : ResumeFormStyle.accordionLabelDark
                  }>
                  Professional Summary:
                </Text>
                <Icons
                  name="arrow-down"
                  color={darkMode == false ? '#1e1e1e' : '#fff'}
                />
              </TouchableOpacity>
              <Collapsible
                duration={1}
                collapsed={!summaryOpen}
                style={
                  darkMode == false
                    ? ResumeFormStyle.accordionBody
                    : ResumeFormStyle.accordionBodyDark
                }>
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.textAreaInput
                      : ResumeFormStyle.textAreaInputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  multiline
                  numberOfLines={7}
                  textAlignVertical="top"
                  value={formField.summary || ''}
                  onChangeText={text =>
                    setFormField(prevState => ({
                      ...prevState,
                      summary: text,
                    }))
                  }
                  placeholder="Brief overview of skills, experiences, and career goals."
                />
              </Collapsible>
            </>
          );

        case 'skills':
          return (
            <Collapsible
              duration={1}
              collapsed={!skillsOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode === false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Enter Your Skills"
                value={formField.skills}
                onChangeText={value => {
                  const newSkills = value.split(',').map((skill) => skill.trim(" "));
                  setFormField({ ...formField, skills: newSkills });
                }}
              />
            </Collapsible>
          );

        case 'experience':
          return (
            <Collapsible
              duration={1}
              collapsed={!experienceOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Job Title"
                value={formField.experience[index].position || ''}
                onChangeText={value =>
                  handleExperienceInputChange('position', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Company"
                value={formField.experience[index].company || ''}
                onChangeText={value =>
                  handleExperienceInputChange('company', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Location"
                value={formField.experience[index].location || ''}
                onChangeText={value =>
                  handleExperienceInputChange('location', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Start Date"
                value={formField.experience[index].startDate || ''}
                onChangeText={value =>
                  handleExperienceInputChange('startDate', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="End Date"
                value={formField.experience[index].endDate || ''}
                onChangeText={value =>
                  handleExperienceInputChange('endDate', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.textAreaInput
                    : ResumeFormStyle.textAreaInputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                multiline
                numberOfLines={7}
                textAlignVertical="top"
                value={formField.experience[index].responsibilities || ''}
                onChangeText={value =>
                  handleExperienceInputChange('responsibilities', value, index)
                }
                placeholder="Responsibilities"
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.textAreaInput
                    : ResumeFormStyle.textAreaInputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                multiline
                numberOfLines={7}
                textAlignVertical="top"
                value={formField.experience[index].achievements || ''}
                onChangeText={value =>
                  handleExperienceInputChange('achievements', value, index)
                }
                placeholder="Achievements"
              />
            </Collapsible>
          );

        case 'certifications':
          return (
            <Collapsible
              duration={1}
              collapsed={!certificationsOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              {/* <Text style={ResumeFormStyle.label}>Certifications:</Text> */}
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Certification Name"
                value={formField.certifications[index].name || ''}
                onChangeText={value =>
                  handleCertificationsInputChange('name', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Issuing Organization"
                value={formField.certifications[index].authority || ''}
                onChangeText={value =>
                  handleCertificationsInputChange('authority', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Date of Certification"
                value={formField.certifications[index].date || ''}
                onChangeText={value =>
                  handleCertificationsInputChange('date', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Certificate Description"
                value={formField.certifications[index].description || ''}
                onChangeText={value =>
                  handleCertificationsInputChange('description', value, index)
                }
              />
            </Collapsible>
          );

        case 'education':
          return (
            <>
              <Collapsible
                duration={1}
                collapsed={!accordionOpen}
                style={
                  darkMode == false
                    ? ResumeFormStyle.accordionBody
                    : ResumeFormStyle.accordionBodyDark
                }>
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Degree"
                  value={formField.education[index].degree || ''}
                  onChangeText={value =>
                    handleEducationInputChange('degree', value, index)
                  }
                />

                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Major"
                  value={formField.education[index].major || ''}
                  onChangeText={value =>
                    handleEducationInputChange('major', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="University or College"
                  value={formField.education[index].institution || ''}
                  onChangeText={value =>
                    handleEducationInputChange('institution', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Location"
                  value={formField.education[index].location || ''}
                  onChangeText={value =>
                    handleEducationInputChange('location', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="Graduation Year"
                  value={formField.education[index].graduationDate || ''}
                  onChangeText={value =>
                    handleEducationInputChange('graduationDate', value, index)
                  }
                />
                <TextInput
                  style={
                    darkMode == false
                      ? ResumeFormStyle.input
                      : ResumeFormStyle.inputDark
                  }
                  placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                  placeholder="GPA (if applicable)"
                  value={formField.education[index].additionalDetails || ''}
                  onChangeText={value =>
                    handleEducationInputChange(
                      'additionalDetails',
                      value,
                      index,
                    )
                  }
                />
              </Collapsible>
            </>
          );

        case 'projects':
          return (
            <Collapsible
              duration={1}
              collapsed={!projectOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Project Title"
                value={formField.projects[index].title || ''}
                onChangeText={value =>
                  handleProjectInputChange('title', value, index)
                }
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.textAreaInput
                    : ResumeFormStyle.textAreaInputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                multiline
                numberOfLines={7}
                textAlignVertical="top"
                value={formField.projects[index].description || ''}
                onChangeText={value =>
                  handleProjectInputChange('description', value, index)
                }
                placeholder="Project Description"
              />
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Technologies used"
                value={
                  formField.projects[index].technologiesUsed.join(', ') || ''
                }
                onChangeText={value => {
                  const updatedProjects = [...formField.projects];
                  updatedProjects[index].technologiesUsed = value
                    .split(',')
                    .map(tech => tech.trim());
                  setFormField({ ...formField, projects: updatedProjects });
                }}
              />

              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Project URL"
                value={formField.projects[index].url || ''}
                onChangeText={value =>
                  handleProjectInputChange('url', value, index)
                }
              />
            </Collapsible>
          );

        case 'interests':
          return (
            <Collapsible
              duration={1}
              collapsed={!interestsOpen}
              style={
                darkMode == false
                  ? ResumeFormStyle.accordionBody
                  : ResumeFormStyle.accordionBodyDark
              }>
              <TextInput
                style={
                  darkMode == false
                    ? ResumeFormStyle.input
                    : ResumeFormStyle.inputDark
                }
                placeholderTextColor={darkMode === false ? '#1e1e1e' : 'grey'}
                placeholder="Personal interests outside of work/study"
                value={formField.interests[index] || ''}
                onChangeText={value => {
                  const updatedInterests = [...formField.interests];
                  updatedInterests[index] = value;
                  setFormField({ ...formField, interests: updatedInterests });
                }}
              />
            </Collapsible>
          );

        default:
          return null;
      }
    } else {
      return null;
    }
  };

  const handleRemoveField = (section: string) => {
    const addedCount = addedFieldCounts[section] || 0;

    if (addedCount > 0) {
      setAddedFieldCounts(prevCounts => ({
        ...prevCounts,
        [section]: addedCount - 1,
      }));

      if (section === 'education') {
        setFormField(prevState => ({
          ...prevState,
          education: prevState.education.slice(0, -1),
        }));
      } else if (section === 'experience') {
        setFormField(prevState => ({
          ...prevState,
          experience: prevState.experience.slice(0, -1),
        }));
      } else if (section === 'skills') {
        setFormField(prevState => ({
          ...prevState,
          skills: prevState.skills.slice(0, -1),
        }));
      } else if (section === 'projects') {
        setFormField(prevState => ({
          ...prevState,
          projects: prevState.projects.slice(0, -1),
        }));
      } else if (section === 'certifications') {
        setFormField(prevState => ({
          ...prevState,
          certifications: prevState.certifications.slice(0, -1),
        }));
      } else if (section === 'languages') {
        setFormField(prevState => ({
          ...prevState,
          languages: prevState.languages.slice(0, -1),
        }));
      } else if (section === 'extracurricularActivities') {
      }
    }
  };

  const handleAddField = (section: string) => {
    const addedCount = addedFieldCounts[section] || 0;

    if (addedCount + 1 < formSections[section]) {
      setAddedFieldCounts(prevCounts => ({
        ...prevCounts,
        [section]: addedCount + 1,
      }));

      if (section === 'education') {
        setFormField(prevState => ({
          ...prevState,
          education: [
            ...prevState.education,
            {
              degree: '',
              major: '',
              institution: '',
              location: '',
              graduationDate: '',
              additionalDetails: '',
            },
          ],
        }));
      } else if (section === 'experience') {
        setFormField(prevState => ({
          ...prevState,
          experience: [
            ...prevState.experience,
            {
              position: '',
              company: '',
              location: '',
              startDate: '',
              endDate: '',
              responsibilities: '',
              achievements: '',
            },
          ],
        }));
      } else if (section === 'skills') {

      } else if (section === 'projects') {
        setFormField(prevState => ({
          ...prevState,
          projects: [
            ...prevState.projects,
            {
              title: '',
              description: '',
              technologiesUsed: [],
              url: '',
            },
          ],
        }));
      } else if (section === 'certifications') {
        setFormField(prevState => ({
          ...prevState,
          certifications: [
            ...prevState.certifications,
            {
              name: '',
              authority: '',
              date: '',
              description: '',
            },
          ],
        }));
      } else if (section === 'languages') {
        setFormField(prevState => ({
          ...prevState,
          languages: [
            ...prevState.languages,
            {
              language: '',
              proficiency: '',
            },
          ],
        }));
      } else if (section === 'extracurricularActivities') {
        setFormField(prevState => ({
          ...prevState,
          extracurricularActivities: data.extracurricularActivities
            ? data.extracurricularActivities
              .split(',')
              .map((activity: string) => activity.trim())
            : [],
        }));
      }
    } else {
      ToastAndroid.showWithGravityAndOffset(
        'Maximmum Limit Reached',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
    }
  };

  const handleInputChange = (field: any, value: any) => {
    setData({
      ...data,
      [field]: value,
    });
  };


  const json_data = {};
  if (sections.personalInformation !== 0) {
    json_data.personalInformation = {
      firstName: '',
      lastName: '',
      phone: data.phone || '',
      email: data.email || '',
      address: data.address || '',
    };
    json_data.image = '';
  }
  if (sections.summary !== 0) {
    json_data.summary = data.summary || '';
  }
  if (sections.education !== 0) {
    json_data.education = [
      {
        degree: data.degree || '',
        major: data.degreeMajor || '',
        institution: data.universityOrCollege || '',
        location: data.degreeLocation || '',
        graduationDate: data.graduationYear || '',
        additionalDetails: data.gpa || '',
      },
    ];
  }
  if (sections.experience !== 0) {
    json_data.experience = [
      {
        position: data.jobTitle || '',
        company: data.company || '',
        location: data.companyLocation || '',
        startDate: data.startDate || '',
        endDate: data.endDate || '',
        responsibilities: data.responsibilities || '',
        achievements: data.achievements || '',
      },
    ];
  }
  if (sections.skills !== 0) {
    json_data.skills = [
      {
        category: 'Programming Languages',
        items: data.skill1
          ? data.skill1.split(',').map((skill: string) => skill.trim())
          : [],
      },
      {
        category: 'Frameworks',
        items: data.skill2
          ? data.skill2.split(',').map((skill: string) => skill.trim())
          : [],
      },
      {
        category: 'Tools',
        items: data.skill3
          ? data.skill3.split(',').map((skill: string) => skill.trim())
          : [],
      },
      {
        category: 'Team Work',
        items: data.skill4
          ? data.skill4.split(',').map((skill: string) => skill.trim())
          : [],
      },
    ];
  }
  if (sections.projects !== 0) {
    json_data.projects = [
      {
        title: data.projectTitle || '',
        description: data.projectDescription || '',
        technologiesUsed: data.technologiesUsed
          ? data.technologiesUsed.split(',').map((tech: string) => tech.trim())
          : [],
        url: data.projectURL || '',
      },
    ];
  }
  if (sections.certifications !== 0) {
    json_data.certifications = [
      {
        name: data.certificateName || '',
        authority: data.issuingOrganization || '',
        date: data.dateOfCertification || '',
        description: data.certificateDesc || '',
      },
    ];
  }
  if (sections.languages !== 0) {
    json_data.languages = [
      {
        language: '',
        proficiency: '',
      },
    ];
  }
  if (sections.exxtracurricularActivities !== 0) {
    json_data.extracurricularActivities = data.extracurricularActivities
      ? data.extracurricularActivities
        .split(',')
        .map((activity: string) => activity.trim())
      : [];
  }
  if (sections.socialWorks !== 0) {
    json_data.socialWorks = [
      {
        organization: data.organization || '',
        role: data.volunteeringRole || '',
        startDate: data.volunteeringStartDate || '',
        endDate: data.volunteeringEndDate || '',
        description: data.volunteeringDesc || '',
      },
    ];
  }

  if (sections.interests !== 0) {
    json_data.interests = data.hobbiesAndInterests
      ? data.hobbiesAndInterests.split(',').map((interest: string) => interest.trim())
      : [];
  }

  if (sections.references !== 0) {
    json_data.references = [
      {
        name: data.referenceName || '',
        position: data.referencePosition || '',
        company: data.referenceCompany || '',
        contact: data.referenceContact || '',
      },
    ];
  }







  const transformData1 = {
    personalInformation: {
      firstName: '',
      lastName: '',
      phone: data.phone || '',
      email: data.email || '',
      address: data.address || '',
    },
    summary: data.summary || '',
    // objective: data.objective || '',(need to check)
    image: '',
    // image_url: true,
    education: [
      {
        degree: data.degree || '',
        major: data.degreeMajor || '',
        institution: data.universityOrCollege || '',
        location: data.degreeLocation || '',
        graduationDate: data.graduationYear || '',
        additionalDetails: data.gpa || '',
      },
    ],
    experience: [
      {
        position: data.jobTitle || '',
        company: data.company || '',
        location: data.companyLocation || '',
        startDate: data.startDate || '',
        endDate: data.endDate || '',
        responsibilities: data.responsibilities || '',
        achievements: data.achievements || '',
      },
    ],
    skills: [

    ],
    projects: [
      {
        title: data.projectTitle || '',
        description: data.projectDescription || '',
        technologiesUsed: data.technologiesUsed
          ? data.technologiesUsed.split(',').map((tech: string) => tech.trim())
          : [],
        url: data.projectURL || '',
      },
    ],
    certifications: [
      {
        name: data.certificateName || '',
        authority: data.issuingOrganization || '',
        date: data.dateOfCertification || '',
        description: data.certificateDesc || '',
      },
    ],
    languages: [
      {
        language: '',
        proficiency: '',
      },
    ],
    // languages: data.languages
    //   ? data.languages.split(',').map(language => language.trim())
    //   : [],
    extracurricularActivities: data.extracurricularActivities
      ? data.extracurricularActivities
        .split(',')
        .map((activity: string) => activity.trim())
      : [],
    socialWorks: [
      {
        organization: data.organization || '',
        role: data.volunteeringRole || '',
        startDate: data.volunteeringStartDate || '',
        endDate: data.volunteeringEndDate || '',
        description: data.volunteeringDesc || '',
      },
    ],
    interests: data.hobbiesAndInterests
      ? data.hobbiesAndInterests.split(',').map((interest: string) => interest.trim())
      : [],
    references: [
      {
        name: data.referenceName || '',
        position: data.referencePosition || '',
        company: data.referenceCompany || '',
        contact: data.referenceContact || '',
      },
    ],
  };
  const [formField, setFormField] = useState(transformData1);

  const handleFormSubmit = () => {
    if (
      formField.personalInformation.firstName === '' ||
      formField.personalInformation.lastName === '' ||
      formField.personalInformation.phone === '' ||
      formField.personalInformation.email === '' ||
      formField.personalInformation.address === ''
    ) {
      Alert.alert('Please fill your complete Personal Information');
      return;
    }
    navigation.navigate('ResumeReview', {
      tempInfo: tempInfo,
      formData: formField,
      sections: formSections,
      docsId: null,
    });

    setUploadFileBtnText('Upload your resume');
  };

  return (
    <View
      style={
        darkMode == false
          ? ResumeFormStyle.container
          : ResumeFormStyle.containerDark
      }>
      {/* HEADING */}
      <View
        style={
          darkMode == false
            ? ResumeFormStyle.heading
            : ResumeFormStyle.headingDark
        }>
        <HeaderTwo
          iconColor="#ffffff"
          customStyle={{
            heading: ResumeFormStyle.headingText,
          }}
          heading="Resume Form"
        />
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('AllFiles', { toolName: 'Resume Builder' })
          }
          style={ResumeFormStyle.viewAllBtn}>
          <Text style={darkMode == false ? ResumeFormStyle.viewAllBtnText : ResumeFormStyle.viewAllBtnTextDark}>View Files</Text>
        </TouchableOpacity>
      </View>

      {/* CATEGORY CONTAINER */}
      <ScrollView style={ResumeFormStyle.resumeContainer}>
        <View
          style={
            darkMode == false
              ? ResumeFormStyle.categoryContainer
              : ResumeFormStyle.categoryContainerDark
          }>
          <ScrollView
            style={ResumeFormStyle.categoryBtnBox}
            horizontal
            showsHorizontalScrollIndicator={false}>
            {[
              'General',
              'Fresher',
              'IT Professional',
              'Sales Professional',
              'Marketing Professional',
            ].map(option => (
              <CategoryButton
                key={option}
                text={option}
                isActive={formType === option}
                onPress={() => {
                  setFormType(option);
                  setFormField(transformData1);
                }}
                customStyle={{
                  button: ResumeFormStyle.catButton,
                }}
              />
            ))}
          </ScrollView>
        </View>

        {/* FORM CONTAINER */}
        <View
          style={
            darkMode == false
              ? ResumeFormStyle.formContainer
              : ResumeFormStyle.formContainerDark
          }>
          {/* ULOAD FILE AND PHOTO */}
          <View
            style={
              darkMode == false
                ? ResumeFormStyle.uploadFileContainer
                : ResumeFormStyle.uploadFileContainerDark
            }>
            <Button
              customStyle={
                darkMode == false
                  ? {
                    primaryButton: ResumeFormStyle.firstBtn,
                    buttonText: ResumeFormStyle.firstBtnText,
                  }
                  : {
                    primaryButtonDark: ResumeFormStyle.firstBtnDark,
                    buttonTextDark: ResumeFormStyle.firstBtnTextDark,
                  }
              }
              onPress={uploadOldResumeFunc}
              text={uploadFileBtnText}
            />
          </View>

          <Text
            style={
              darkMode == false
                ? ResumeFormStyle.uploadFileType
                : ResumeFormStyle.uploadFileTypeDark
            }>
            Select the document from Document PDF
          </Text>

          <Text
            style={
              darkMode == false
                ? ResumeFormStyle.uploadOr
                : ResumeFormStyle.uploadOrDark
            }
            ellipsizeMode="tail"
            numberOfLines={1}>
            - - - - - - - - - - - - - - - OR - - - - - - - - - - - - - - -
          </Text>
          <KeyboardAwareScrollView
            resetScrollToCoords={{ x: 0, y: 0 }}
            scrollEnabled={true}
            style={{ paddingBottom: responsiveHeight(12) }}>
            {renderFormFields()}
          </KeyboardAwareScrollView>
        </View>
      </ScrollView>
      {/* BUTTON CONTAINER */}
      <View style={darkMode == false ? ResumeFormStyle.submitBtnContainer : ResumeFormStyle.submitBtnContainerDark}>
        <Button text="Submit & Review" onPress={handleFormSubmit} />
        <DisclaimerText color="#1e1e1e" />
      </View>
      {/* Spinner Container */}
      {loading && <SpinnerCompo isVisible={loading} />}
    </View>
  );
}
