import React, { useEffect, useState } from 'react';
import { MergePdfStyle } from './MergePdf.style';
import {
  Alert,
  ScrollView,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';

// third party libraries
import axios from 'axios';
import RNFS from 'react-native-fs';
import Pdf from 'react-native-pdf';
import { useSelector } from 'react-redux';
import { Text } from 'react-native-elements';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// internal imports
import config from '../../../../../config/index';
import Icons from '../../../components/icons/Icons';
import DocumentPicker from 'react-native-document-picker';
import { Button } from '../../../components/atoms/button/Button';
import { HeaderTwo } from '../../../components/atoms/headerTwo/HeaderTwo';
import { RootStackParamList } from '../../../navigations/BottomNavigation';
import { SpinnerCompo } from '../../../components/molecules/spinnerCompo/SpinnerCompo';
import useRefreshToken from '../../../components/atoms/handleRefreshToken/useRefreshToken';
import useLogout from '../../../hooks/useLogout';
const API_KEY = config.REACT_APP_API_BASE_URL;

export default function MergePdf({ route }: any) {
  const refreshToken = useRefreshToken();
  const { handleLogout } = useLogout();
  const [error, setError] = useState(false);
  const { isAuth, user, token, freeToken } = useSelector((store: any) => store.AuthReducer);
  const [pdf, setPdf] = useState(route.params.pdf);
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const [totalpageNumber, setTotalPageNumber] = useState(0);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [pdfUrl, setPdfUrl] = useState([]);
  const [loading, setLoading] = useState(false);

  console.log('pdfUrl:', pdfUrl);

  const convertPdfUriToFileUrl = async (url: string, index: number) => {
    try {
      const documentDirectory = RNFS.DocumentDirectoryPath;
      const pdfFileName = `myPdf_${index}.pdf`;
      const pdfFilePath = `${documentDirectory}/${pdfFileName}`;

      await RNFS.copyFile(url, pdfFilePath);

      const fileUrl = `file://${pdfFilePath}`;
      setPdfUrl(prevPdfUrl => {
        const updatedUrls = [...prevPdfUrl];
        updatedUrls[index] = fileUrl;
        return updatedUrls;
      });

      return fileUrl;
    } catch (error) {
      return null;
    }
  };

  useEffect(() => {
    for (let i = 0; i < pdf.length; i++) {
      convertPdfUriToFileUrl(pdf[i].uri, i);
    }
  }, [pdf]);

  const handleAddPDF = async () => {
    setError(false)
    if (pdfUrl.length < 5) {
      try {
        const res: any = await DocumentPicker.pick({
          type: [DocumentPicker.types.pdf],
          allowMultiSelection: true,
        });
        // Check file size (size is in bytes, 50 MB = 50 * 1024 * 1024 bytes)
        const fileSizeInMB = res[0]?.size / (1024 * 1024);
        console.log("fileSize:", fileSizeInMB)
        if (fileSizeInMB > 50) {
          Alert.alert('', 'The file size exceeds 50 MB. Please upload a smaller file.');
          return; // Stop further processing
        }

        if (res) {
          setPdf((prevPdfUrl: any) => [...prevPdfUrl, ...res]);
        }
      } catch (err) {
      }
    } else {
      ToastAndroid.showWithGravityAndOffset(
        'Maximum 5 pdf allowed to merge',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
      return;
    }
  };

  const handleMergePDFs = async () => {
    setLoading(true);
    if (pdf.length < 2) {
      setLoading(false);
      ToastAndroid.showWithGravityAndOffset(
        'Minimum 2 file need to merge pdf',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
      return;
    } else if (pdfUrl.length > 5) {
      setLoading(false);
      ToastAndroid.showWithGravityAndOffset(
        'Maximum 5 pdf allowed to merge',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
      return;
    }
    const formData = new FormData();
    for (let i = 0; i < pdf.length; i++) {
      const fileData = pdf[i];
      formData.append('files', fileData);
    }

    const options = {
      method: 'POST',
      url: `${API_KEY}merge/pdf/`,
      data: formData,
      headers: {
        Authorization: `Bearer ${isAuth ? token.access : freeToken}`,
        'Content-Type': 'multipart/form-data',
      },
    };

    try {
      const res = await axios(options);
      console.log("response:", res)
      navigation.navigate('DownloadFile', {
        toolResponse: res.data,
        toolName: 'Merge PDF',
      });
    } catch (err: any) {
      console.log("error:", err)
      if (err.response && err.response.status === 401) {
        try {
          const newToken = await refreshToken();
          const options = {
            method: 'POST',
            url: `${API_KEY}merge/pdf/`,
            data: formData,
            headers: {
              Authorization: `Bearer ${newToken.access}`,
              'Content-Type': 'multipart/form-data',
            },
          };
          const res = await axios(options);
          console.log(res)
          navigation.navigate('DownloadFile', {
            toolResponse: res.data,
            toolName: 'Merge PDF',
          });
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
      setLoading(false);
    }
  };

  const removePdf = (index: number) => {
    setPdf((prevPdf: any) => {
      const updatedPdf = [...prevPdf];
      updatedPdf.splice(index, 1);

      setPdfUrl(prevPdfUrl => {
        const updatedUrls = [...prevPdfUrl];
        updatedUrls.splice(index, 1);

        return updatedUrls;
      });

      return updatedPdf;
    });
  };

  useEffect(() => {
    if (error) {
      setError(false)
      Alert.alert(
        'Invalid Document',
        'Please Upload a valid PDF document',
        [
          {
            text: 'Cancel',
            onPress: () => {
              console.log('CLicked');
              setPdfUrl((prevArray:any) => prevArray.slice(0, -1));
              setPdf((prevArray:any) => prevArray.slice(0, -1));
              setTotalPageNumber(0);
            },
          },
          {
            text: 'Upload New',
            onPress: () => {
              setPdfUrl((prevArray:any) => prevArray.slice(0, -1));
              setPdf((prevArray:any) => prevArray.slice(0, -1));
              setTotalPageNumber(0);
              handleAddPDF();
            },
          },
        ],
        { cancelable: true },
      );
      return;
    } else if (totalpageNumber > 50) {
      Alert.alert(
        'Page Limit Exceeded',
        'It should be less than or equal to 50 pages',
        [
          {
            text: 'Cancel',
            onPress: () => {
              console.log('CLicked');
              setPdfUrl((prevArray:any) => prevArray.slice(0, -1));
              setPdf((prevArray:any) => prevArray.slice(0, -1));
              setTotalPageNumber(0);
            },
          },
          {
            text: 'Upload New',
            onPress: () => {
              setPdfUrl((prevArray:any) => prevArray.slice(0, -1));
              setPdf((prevArray:any) => prevArray.slice(0, -1));
              handleAddPDF();
            },
          },
        ],
        { cancelable: true },
      );
      return;
    }
  }, [totalpageNumber,error])

  return (
    <View
      style={
        darkMode === false
          ? MergePdfStyle.container
          : MergePdfStyle.containerDark
      }>
      <View style={MergePdfStyle.heading}>
        <HeaderTwo heading="Merge Pdf" />
      </View>
      <ScrollView style={MergePdfStyle.pdf}>
        <View style={MergePdfStyle.pdfContainer}>
          {pdfUrl.map((ele, index) => (
            <View key={index} style={MergePdfStyle.pdfRow}>
              <View style={MergePdfStyle.mergePdfContainer}>
                <Pdf
                  source={{ uri: ele }}
                  onLoadComplete={(numberOfPages, filePath) => {
                    setTotalPageNumber(numberOfPages)
                  }}
                  onPageChanged={(page, numberOfPages) => {
                  }}
                  onError={error => {
                    setError(true)
                  }}
                  style={MergePdfStyle.singlePdf}
                  page={0 || 1}
                />
                <TouchableOpacity
                  style={
                    darkMode === false
                      ? MergePdfStyle.closeBtn
                      : MergePdfStyle.closeBtnDark
                  }
                  onPress={() => removePdf(index)}>
                  <Text style={MergePdfStyle.closeText}>
                    <Icons name={'circle-with-cross'} size={18} color={darkMode == false ? "#1e1e1e" : "#ffffff"} />
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={MergePdfStyle.downloadContainerBottom}>
        <View style={MergePdfStyle.downloadButtons}>
          <Button
            text="Merge PDF"
            customStyle={
              darkMode == false
                ? {
                  primaryButton: MergePdfStyle.downloadBtn,
                  buttonText: MergePdfStyle.downloadBtnText,
                }
                : {
                  primaryButtonDark: MergePdfStyle.downloadBtnDark,
                  buttonTextDark: MergePdfStyle.downloadBtnTextDark,
                }
            }
            onPress={handleMergePDFs}
          />
          <Button
            text="Add PDF"
            customStyle={
              darkMode == false
                ? {
                  primaryButton: MergePdfStyle.downloadBtn,
                  buttonText: MergePdfStyle.downloadBtnText,
                }
                : {
                  primaryButtonDark: MergePdfStyle.downloadBtnDark,
                  buttonTextDark: MergePdfStyle.downloadBtnTextDark,
                }
            }
            onPress={handleAddPDF}
          />
        </View>
      </View>
      {loading && <SpinnerCompo isVisible={loading} />}
    </View>
  );
}
