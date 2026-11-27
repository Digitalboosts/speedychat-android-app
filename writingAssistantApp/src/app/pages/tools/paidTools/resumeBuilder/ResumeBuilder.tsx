import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Alert,
  FlatList,
} from 'react-native';
import { HeaderTwo } from '../../../../components/atoms/headerTwo/HeaderTwo';
import { ResumeBulilderStyle } from './ResumeBulilder.style';
import { Image } from 'react-native-elements';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../../navigations/BottomNavigation';
import { useDispatch, useSelector } from 'react-redux';
import { getAllTemp } from '../../../../redux/toolReducer/action';
import { BlurView } from '@react-native-community/blur';
import { Button } from '../../../../components/atoms/button/Button';
import CheckBox from '@react-native-community/checkbox';
import Entypo from 'react-native-vector-icons/Entypo';
import ProgressiveImage from '../../../../components/atoms/ProgressiveImage/ProgressiveImage';

const proImg = require('../../../../../assets/images/pro.webp');

export default function ResumeBuilder() {
  const { token } = useSelector((store: any) => store.AuthReducer);
  const { resumeTemp } = useSelector((store:any) => store.ToolReducer);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [toggleCheckBox, setToggleCheckBox] = useState(false);
  const [modalStep, setModalStep] = useState(1); // Managing modal steps
  const { darkMode } = useSelector((store: any) => store.AppReducer);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const isCheckboxChecked = () => {
    return toggleCheckBox;
  };

  const handleNextStep = () => {
    setModalStep(2);
  };
  const renderTemplateItem = ({ item }: any) => (
    <TouchableOpacity
      key={item._id}
      onPress={() => {
        setSelectedTemplate(item);
        setModalVisible(true);
      }}>
      <ProgressiveImage
        defaultImageSource={require('../../../../../assets/images/default-img.jpg')}
        source={{ uri: item.image }}
        style={ResumeBulilderStyle.template}
        resizeMode="cover"
      />
      <View style={ResumeBulilderStyle.proContainer}>
        {item.charge !== 0 && (
          <Image style={ResumeBulilderStyle.proImg} source={proImg} />
        )}
        <Text style={ResumeBulilderStyle.proText}>
          {item.charge === 0 ? 'Free' : item.charge}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View
      style={
        darkMode === false
          ? ResumeBulilderStyle.container
          : ResumeBulilderStyle.containerDark
      }>
      <View style={ResumeBulilderStyle.heading}>
        <HeaderTwo heading="Resume Builder" />
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('AllFiles', { toolName: 'Resume Builder' })
          }
          style={ResumeBulilderStyle.viewAllBtn}>
          <Text style={ResumeBulilderStyle.viewAllBtnText}>View Files</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={resumeTemp}
        renderItem={renderTemplateItem}
        keyExtractor={item => item._id}
        contentContainerStyle={ResumeBulilderStyle.templateContainer}
        removeClippedSubviews={true}
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={10}
        onEndReachedThreshold={0.5}
      />

      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={ResumeBulilderStyle.modalContainer}>
          <BlurView
            style={ResumeBulilderStyle.blurView}
            blurType="dark"
            blurAmount={4}
          />
          <TouchableOpacity
            onPress={() => {
              setModalStep(1);
              setModalVisible(false)
            }}
            style={
              darkMode == false
                ? ResumeBulilderStyle.closeBtn
                : ResumeBulilderStyle.closeBtnDark
            }>
            <Entypo
              name="cross"
              style={
                darkMode == false
                  ? ResumeBulilderStyle.closeIcon
                  : ResumeBulilderStyle.closeIconDark
              }
            />
          </TouchableOpacity>
          {selectedTemplate && (
            <View
              style={
                darkMode == false
                  ? ResumeBulilderStyle.modal
                  : ResumeBulilderStyle.modalDark
              }>
              {modalStep === 1 ? ( 
                <View style={ResumeBulilderStyle.modalBodyContainer}>
                  <Image
                    key={selectedTemplate._id}
                    style={ResumeBulilderStyle.modalTemplate}
                    source={{ uri: selectedTemplate.image }}
                    resizeMode="cover"
                  />
                  <View style={ResumeBulilderStyle.previewButtons}>

                    <Button
                      text="Upload another"
                      customStyle={
                        darkMode == false
                          ? {
                            primaryButton: ResumeBulilderStyle.uploadBtn,
                            buttonText: ResumeBulilderStyle.uploadBtnText,
                          }
                          : {
                            primaryButtonDark: ResumeBulilderStyle.uploadBtnDark,
                            buttonTextDark: ResumeBulilderStyle.uploadBtnTextDark,
                          }
                      }
                      onPress={() => setModalVisible(false)}
                    />
                    <Button
                      text="Next"
                      customStyle={
                        darkMode == false
                          ? {
                            primaryButton: ResumeBulilderStyle.downloadBtn,
                            buttonText: ResumeBulilderStyle.downloadBtnText,
                          }
                          : {
                            primaryButtonDark:
                              ResumeBulilderStyle.downloadBtnDark,
                            buttonTextDark:
                              ResumeBulilderStyle.downloadBtnTextDark,
                          }
                      }
                      onPress={handleNextStep}
                    />
                  </View>
                </View>
              ) : (
                // Second step content
                <View style={ResumeBulilderStyle.modalBodyContainer2}>
                  <View style={ResumeBulilderStyle.sectionContainer}>
                    <Text style={darkMode ? [ResumeBulilderStyle.whiteFontDark, ResumeBulilderStyle.sectionInfo] : ResumeBulilderStyle.sectionInfo}>
                      Please take note of the essential guidelines presented on this page. We urge you to carefully examine the specified structure outlined below:
                    </Text>
                    <Text style={darkMode ? [ResumeBulilderStyle.whiteFontDark, ResumeBulilderStyle.sectionInfo] : ResumeBulilderStyle.sectionInfo}>
                      Maximum these numbers of sections are allowed
                    </Text>
                    <View>
                      <Text style={darkMode ? [ResumeBulilderStyle.whiteFontDark, ResumeBulilderStyle.sectionInfo] : ResumeBulilderStyle.sectionInfo}>- {selectedTemplate.sections.personalInformation} Personal Information section</Text>
                      <Text style={darkMode ? [ResumeBulilderStyle.whiteFontDark, ResumeBulilderStyle.sectionInfo] : ResumeBulilderStyle.sectionInfo}>- {selectedTemplate.sections.summary} Summary section</Text>
                      <Text style={darkMode ? [ResumeBulilderStyle.whiteFontDark, ResumeBulilderStyle.sectionInfo] : ResumeBulilderStyle.sectionInfo}>- {selectedTemplate.sections.education} Education sections</Text>
                      <Text style={darkMode ? [ResumeBulilderStyle.whiteFontDark, ResumeBulilderStyle.sectionInfo] : ResumeBulilderStyle.sectionInfo}>- {selectedTemplate.sections.experience} Experience sections</Text>
                      <Text style={darkMode ? [ResumeBulilderStyle.whiteFontDark, ResumeBulilderStyle.sectionInfo] : ResumeBulilderStyle.sectionInfo}>- {selectedTemplate.sections.skills} Skills sections</Text>
                      <Text style={darkMode ? [ResumeBulilderStyle.whiteFontDark, ResumeBulilderStyle.sectionInfo] : ResumeBulilderStyle.sectionInfo}>- {selectedTemplate.sections.projects} Projects sections</Text>
                      <Text style={darkMode ? [ResumeBulilderStyle.whiteFontDark, ResumeBulilderStyle.sectionInfo] : ResumeBulilderStyle.sectionInfo}>- {selectedTemplate.sections.certifications} Certifications sections</Text>
                      <Text style={darkMode ? [ResumeBulilderStyle.whiteFontDark, ResumeBulilderStyle.sectionInfo] : ResumeBulilderStyle.sectionInfo}>- {selectedTemplate.sections.languages} Languages sections</Text>
                      <Text style={darkMode ? [ResumeBulilderStyle.whiteFontDark, ResumeBulilderStyle.sectionInfo] : ResumeBulilderStyle.sectionInfo}>- {selectedTemplate.sections.exxtracurricularActivities} Extracurricular Activities sections</Text>
                      <Text style={darkMode ? [ResumeBulilderStyle.whiteFontDark, ResumeBulilderStyle.sectionInfo] : ResumeBulilderStyle.sectionInfo}>- {selectedTemplate.sections.socialWorks} Social Works sections</Text>
                      <Text style={darkMode ? [ResumeBulilderStyle.whiteFontDark, ResumeBulilderStyle.sectionInfo] : ResumeBulilderStyle.sectionInfo}>- {selectedTemplate.sections.interests} Interests sections</Text>
                      <Text style={darkMode ? [ResumeBulilderStyle.whiteFontDark, ResumeBulilderStyle.sectionInfo] : ResumeBulilderStyle.sectionInfo}>- {selectedTemplate.sections.references} References sections</Text>
                    </View>
                    <Text style={darkMode ? [ResumeBulilderStyle.whiteFontDark, ResumeBulilderStyle.sectionInfo] : ResumeBulilderStyle.sectionInfo}>
                      Note:  All sections are formatted in advance to match your input precisely. If you provide insufficient information, gaps will be easily noticeable. Please fill in all required details accordingly.
                    </Text>
                  </View>

                  <View>
                    <View style={ResumeBulilderStyle.proceedTermsCotainer}>
                      <CheckBox
                        disabled={false}
                        value={toggleCheckBox}
                        onValueChange={newValue => setToggleCheckBox(newValue)}
                        style={{ marginLeft: 20, borderColor: 'red' }}
                        tintColors={darkMode ? { true: '#fff', false: '#fff' } : { true: '#42ccb4', false: '#42ccb4' }}

                      />
                      <TouchableOpacity>
                        <Text style={darkMode ? [ResumeBulilderStyle.whiteFontDark, ResumeBulilderStyle.linkText] : ResumeBulilderStyle.linkText}>
                          I confirm my template choice.
                        </Text>
                      </TouchableOpacity>
                    </View>
                    <View style={ResumeBulilderStyle.proceedButtons}>
                      <Button
                        text="Back"
                        customStyle={
                          darkMode == false
                            ? {
                              primaryButton: ResumeBulilderStyle.uploadBtn,
                              buttonText: ResumeBulilderStyle.uploadBtnText,
                            }
                            : {
                              primaryButtonDark: ResumeBulilderStyle.uploadBtnDark,
                              buttonTextDark:
                                ResumeBulilderStyle.uploadBtnTextDark,
                            }
                        }
                        onPress={() => { setModalStep(1) }}
                      />
                      <Button
                        text="Proceed"
                        customStyle={
                          darkMode == false
                            ? {
                              primaryButton: ResumeBulilderStyle.downloadBtn,
                              buttonText: ResumeBulilderStyle.downloadBtnText,
                            }
                            : {
                              primaryButtonDark:
                                ResumeBulilderStyle.downloadBtnDark,
                              buttonTextDark:
                                ResumeBulilderStyle.downloadBtnTextDark,
                            }
                        }
                        onPress={() => {
                          if (isCheckboxChecked()) {
                            navigation.navigate('ResumeForm', {
                              tempInfo: selectedTemplate,
                            });
                            setModalVisible(false);
                            setToggleCheckBox(false);
                            setModalStep(1); // Reset step to 1
                          }
                          else {
                            Alert.alert(
                              '',
                              'Please confirm your template choice.'
                            );
                          }
                        }}
                      />
                    </View>
                  </View>
                </View>
              )}
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}
