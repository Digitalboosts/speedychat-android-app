downloadFile/* eslint-disable radix */
import React, { useEffect, useState } from 'react';
import {
  View,
  Modal,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  ToastAndroid,
} from 'react-native';

// third party libraries
import axios from 'axios';
import Pdf from 'react-native-pdf';
import { useDispatch, useSelector } from 'react-redux';
import { Text } from 'react-native-elements';
import RNFS, { downloadFile } from 'react-native-fs';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// internal imports
import { SplitPdfStyle } from './SplitPdf.style';
import config from '../../../../../config/index';
import Icons from '../../../components/icons/Icons';
import { Button } from '../../../components/atoms/button/Button';
import { HeaderTwo } from '../../../components/atoms/headerTwo/HeaderTwo';
import { RootStackParamList } from '../../../navigations/BottomNavigation';
import { SpinnerCompo } from '../../../components/molecules/spinnerCompo/SpinnerCompo';
import useRefreshToken from '../../../components/atoms/handleRefreshToken/useRefreshToken';
import useLogout from '../../../hooks/useLogout';
import { Dispatch } from 'redux';
const API_KEY = config.REACT_APP_API_BASE_URL;

export default function SplitPdf({ route }: any) {
  const refreshToken = useRefreshToken();
  const { handleLogout } = useLogout();
  const dispatch: Dispatch<any> = useDispatch();

  const { isAuth, freeToken, user, token } = useSelector((store: any) => store.AuthReducer);
  const { darkMode } = useSelector((store: any) => store.AppReducer);


  console.log("splitAPI:", API_KEY)
  const [modalVisible, setModalVisible] = useState(false);
  const mainPdf = route.params;
  const finalPdf = mainPdf.pdf[0];
  const pdf = route.params.pdf;
  const [pdfUrl, setPdfUrl] = useState('');
  const [isSplittingPDF, setIsSplittingPDF] = useState(false);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(0);

  const [sections, setSections] = useState([
    { fromPage: 1, toPage: 1 },
  ]);
  const formattedSections = sections.map(({ fromPage, toPage }) => [
    parseInt(fromPage),
    parseInt(toPage),
  ]);

  const addRange = () => {
    const lastSection = sections[sections.length - 1];
    console.log("lastSection:", lastSection)
    const nextFromPage = parseInt(lastSection.toPage, 10) + 1;
    console.log("nextFromPage:", nextFromPage)

    if (nextFromPage > totalPages) {
      setSections([...sections, { fromPage: totalPages, toPage: totalPages }]);
    } else {
      const nextToPage = nextFromPage <= totalPages ? totalPages : nextFromPage;
      setSections([...sections, { fromPage: nextFromPage, toPage: nextToPage }]);
    }
  }

  const handleRangeChange = (index: any, field: any, value: any) => {
    let newValue = value;
    if (isNaN(newValue)) {
      newValue = ""; // or you can set it to a default value like 1
    }
    if (field === "fromPage" || field === "toPage") {
      if (newValue > totalPages) {
        newValue = totalPages;
      } else if (newValue < 1 && newValue !== "") {
        newValue = 1;
      }
    }

    const newRanges = [...sections];
    newRanges[index][field] = newValue;
    setSections(newRanges);
  }

  const openModal = () => {
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  const convertPdfUriToFileUrl = async url => {
    try {
      const documentDirectory = RNFS.DocumentDirectoryPath;
      const pdfFileName = `myPdf.pdf`;
      const pdfFilePath = `${documentDirectory}/${pdfFileName}`;

      await RNFS.copyFile(url, pdfFilePath);

      const fileUrl = `file://${pdfFilePath}`;
      setPdfUrl(fileUrl);

      return fileUrl;
    } catch (error) {
      return null;
    }
  };

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    convertPdfUriToFileUrl(pdf[0].uri).then(() => {
      setSections([{ fromPage: 1, toPage: totalPages }]);
    });
  }, [pdf[0].uri, totalPages]);

  const handleSplitPDFs = async () => {
    const invalidSection = sections.find(
      section => parseInt(section.fromPage) > parseInt(section.toPage),
    );

    // if (invalidSection) {
    //   Alert.alert(
    //     'Invalid page range. The starting page cannot be greater than the ending page.',
    //   );
    //   return;
    // }

    setIsSplittingPDF(true);
    setLoading(true);
    const formData = new FormData();
    formData.append('files', finalPdf);
    formData.append('list_of_pageno', JSON.stringify(formattedSections));
    formData.append('list_of_skip_page_no', JSON.stringify([[]]));

    const options = {
      method: 'POST',
      url: `${API_KEY}split/pdf/`,
      data: formData,
      headers: {
        Authorization: `Bearer ${isAuth ? token.access : freeToken}`,
        'Content-Type': 'multipart/form-data',
      },
    };
    try {
      const res = await axios(options);
      console.log("splitPdfResponse:", res);
      setSections([{ fromPage: 1, toPage: totalPages }]);
      if(res?.data?.final_result?.length !== 0) {
        navigation.navigate('DownloadMultiFiles', {
          toolResponse: res.data,
          toolName: 'PDF Splitter',
        });
      }else{
        ToastAndroid.showWithGravityAndOffset(
          'Please provide a valid configuration',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50
        );
      }
      setLoading(false);
    } catch (err: any) {
      if (err.response && err.response.status === 401) {
        try {
          const newToken = await refreshToken();
          const options = {
            method: 'POST',
            url: `${API_KEY}split/pdf/`,
            data: formData,
            headers: {
              Authorization: `Bearer ${newToken.access}`,
              'Content-Type': 'multipart/form-data',
            },
          };
          const res = await axios(options);
          console.log("splitPdfResponse:", res);
          setSections([{ fromPage: 1, toPage: totalPages }]);
          if (res?.data?.final_result?.length !== 0) {
            console.log("splitPdfResponse2:", res?.data?.final_result?.length);
            navigation.navigate('DownloadMultiFiles', {
              toolResponse: res.data,
              toolName: 'PDF Splitter',
            });
          }
        } catch (err) {
          handleLogout();
        }
      } else if (err.response && err.response.status === 502) {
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
        ToastAndroid.showWithGravityAndOffset(
          'Something went wrong! Please try again',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50
        );
      }
    } finally {
      setIsSplittingPDF(false);
      setLoading(false);
    }
  };

  const handleSubmit = () => {
    const invalidSection = sections.find(section => parseInt(section?.fromPage) === parseInt(section.toPage));
    closeModal(); // Close the modal if all sections are valid
  };

  const handleRemoveSection = indexToRemove => {
    setSections(prevSections =>
      prevSections.filter((_, index) => index !== indexToRemove),
    );
  };

  return (
    <View
      style={
        darkMode === false
          ? SplitPdfStyle.container
          : SplitPdfStyle.containerDark
      }>
      <View style={SplitPdfStyle.heading}>
        <HeaderTwo heading="Split PDF" />
      </View>
      <ScrollView style={SplitPdfStyle.pdf}>
        <View style={SplitPdfStyle.pdfContainer}>
          {formattedSections.map((section, index) => (
            <React.Fragment key={`section-${index}`}>
              <View style={SplitPdfStyle.rangeTextContainer}>
                <Text
                  style={
                    darkMode === false
                      ? SplitPdfStyle.rangeText
                      : SplitPdfStyle.rangeTextDark
                  }>
                  Range {index + 1}
                </Text>
              </View>
              <View
                style={
                  darkMode === false
                    ? totalPages > 1
                      ? SplitPdfStyle.pdfContainerBox
                      : SplitPdfStyle.pdfContainerBoxes
                    : totalPages > 1
                      ? SplitPdfStyle.pdfContainerBoxDark
                      : SplitPdfStyle.pdfContainerBoxesDark
                }
                key={`pdf-container-${index}`}>
                {/* Left PDF View */}
                <View
                  style={
                    totalPages > 1
                      ? SplitPdfStyle.pdfRow
                      : SplitPdfStyle.pdfRows
                  }
                  key={`left-pdf-${index}`}>
                  <Pdf
                    source={{ uri: pdfUrl }}
                    onLoadComplete={(numberOfPages, filePath) => {
                      setTotalPages(numberOfPages);
                    }}
                    onPageChanged={(page, numberOfPages) => { }}
                    onError={error => { }}
                    style={SplitPdfStyle.singlePdf}
                    page={parseInt(section[0]) || 1}
                  />
                  <Text style={SplitPdfStyle.pageNumber}>{`${parseInt(
                    section[0],
                  )}`}</Text>
                </View>

                {/* Right PDF View */}
                {totalPages > 1 && (
                  <View style={SplitPdfStyle.pdfRow} key={`right-pdf-${index}`}>
                    <Pdf
                      source={{ uri: pdfUrl }}
                      onLoadComplete={(numberOfPages, filePath) => { }}
                      onPageChanged={(page, numberOfPages) => { }}
                      onError={error => { }}
                      style={SplitPdfStyle.singlePdf}
                      singlePage={true}
                      page={parseInt(section[1]) || 1}
                    />
                    <Text style={SplitPdfStyle.pageNumber}>{`${parseInt(
                      section[1],
                    )}`}</Text>
                  </View>
                )}
              </View>
            </React.Fragment>
          ))}

        </View>
      </ScrollView>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModal}>
        <View
          style={
            darkMode == false
              ? SplitPdfStyle.modalContainer
              : SplitPdfStyle.modalContainerDark
          }>
          <View style={SplitPdfStyle.modalHeader}>
            <Icons
              name="arrow-left"
              color={darkMode == false ? '#1e1e1e' : '#fff'}
              onPress={() => setModalVisible(false)}
            />
            <Text
              style={
                darkMode == false
                  ? SplitPdfStyle.headingText
                  : SplitPdfStyle.headingTextDark
              }>
              Split By Range
            </Text>
          </View>
          <ScrollView
            style={
              darkMode == false
                ? SplitPdfStyle.modalContent
                : SplitPdfStyle.modalContentDark
            }>
            {/* Page range input section */}
            {sections.map((section, index) => (
              <View
                style={SplitPdfStyle.rengePdfContainer}
                key={`section-${index}`} // Unique key for each mapped item
              >
                <TouchableOpacity
                  onPress={() => handleRemoveSection(index)}
                  style={SplitPdfStyle.removeButton}>
                  <Text
                    style={
                      darkMode == false
                        ? SplitPdfStyle.headingText
                        : SplitPdfStyle.headingTextDark
                    }>
                    x
                  </Text>
                </TouchableOpacity>
                <View style={SplitPdfStyle.titleTop}>
                  <Text
                    style={
                      darkMode == false
                        ? SplitPdfStyle.rangeTitle
                        : SplitPdfStyle.rangeTitleDark
                    }>
                    Range {index + 1}
                  </Text>
                </View>
                <View
                  style={
                    darkMode == false
                      ? SplitPdfStyle.pageRangeContainer
                      : SplitPdfStyle.pageRangeContainerDark
                  }
                  key={index}>
                  <Text
                    style={
                      darkMode == false
                        ? SplitPdfStyle.fromPage
                        : SplitPdfStyle.fromPageDark
                    }>
                    from page
                  </Text>
                  <TextInput
                    style={
                      darkMode == false
                        ? SplitPdfStyle.pageInput
                        : SplitPdfStyle.pageInputDark
                    }
                    keyboardType="numeric"
                    value={section.fromPage.toString()}
                    onChangeText={text =>
                      handleRangeChange(index, 'fromPage', text)
                      // handlePageChange(index, 'fromPage', text)
                    }
                  />
                </View>
                <View
                  style={
                    darkMode == false
                      ? SplitPdfStyle.pageRangeContainerTo
                      : SplitPdfStyle.pageRangeContainerToDark
                  }
                  key={index}>
                  <Text
                    style={
                      darkMode == false
                        ? SplitPdfStyle.fromPage
                        : SplitPdfStyle.fromPageDark
                    }>
                    to
                  </Text>
                  <TextInput
                    style={
                      darkMode == false
                        ? SplitPdfStyle.pageInput
                        : SplitPdfStyle.pageInputDark
                    }
                    keyboardType="numeric"
                    value={section.toPage.toString()}
                    onChangeText={(text) =>
                      // handlePageChange(index, 'toPage', text)
                      handleRangeChange(index, 'toPage', text)
                    }
                  />

                </View>
              </View>
            ))}
            {/* Add Section button */}
            <TouchableOpacity
              onPress={addRange}
              style={
                darkMode == false
                  ? SplitPdfStyle.addButton
                  : SplitPdfStyle.addButtonDark
              }>
              <Text
                style={
                  darkMode == false
                    ? SplitPdfStyle.addButtonText
                    : SplitPdfStyle.addButtonTextDark
                }>
                {'+'} Add Range
              </Text>
            </TouchableOpacity>
          </ScrollView>

          <TouchableOpacity
            onPress={handleSubmit}
            style={SplitPdfStyle.submitButton}>
            <Text
              style={
                darkMode == false
                  ? SplitPdfStyle.submitButtonText
                  : SplitPdfStyle.submitButtonTextDark
              }>
              Done
            </Text>
          </TouchableOpacity>
        </View>
      </Modal>
      <View style={SplitPdfStyle.buttonContainer}>
        <Button
          text="Configurations"
          customStyle={
            darkMode == false
              ? {
                primaryButton: SplitPdfStyle.configBtn,
                buttonText: SplitPdfStyle.configBtnText,
              }
              : {
                primaryButtonDark: SplitPdfStyle.configBtnDark,
                buttonTextDark: SplitPdfStyle.configBtnTextDark,
              }
          }
          onPress={openModal}
          icon="settings"
          iconColor={'#42ccb4'}
        />
        <Button
          text="Split PDF"
          customStyle={
            darkMode == false
              ? {
                primaryButton: SplitPdfStyle.splitBtn,
                buttonText: SplitPdfStyle.splitBtnText,
              }
              : {
                primaryButtonDark: SplitPdfStyle.splitBtnDark,
                buttonTextDark: SplitPdfStyle.downloadBtnTextDark,
              }
          }
          onPress={handleSplitPDFs}
          icon="arrow-split-vertical"
        />
      </View>
      {loading && <SpinnerCompo isVisible={loading} />}
    </View>
  );
}
