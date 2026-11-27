import {View, Text, ScrollView, Linking, ToastAndroid} from 'react-native';
import React, {useEffect, useState} from 'react';
import {HeaderTwo} from '../../../components/atoms/headerTwo/HeaderTwo';

// third party libraries
import Share from 'react-native-share';
import RNFetchBlob from 'rn-fetch-blob';
import {Image} from 'react-native-elements';
import {useDispatch, useSelector} from 'react-redux';
import Geolocation from 'react-native-geolocation-service';

// internal imports
import Icons from '../../../components/icons/Icons';
import {adDetails} from '../../../redux/authReducer/action';
import {Button} from '../../../components/atoms/button/Button';
import {DownloadMultiFileStyle} from './DownloadMultiFile.style';
import {Carousel} from '../../../components/molecules/Carousel/Carousel';
import useRefreshToken from '../../../components/atoms/handleRefreshToken/useRefreshToken';
import {SpinnerCompo} from '../../../components/molecules/spinnerCompo/SpinnerCompo';

// assets
const pdfIcon = require('../../../../assets/images/pdfIcon.webp');
const pptIcon = require('../../../../assets/images/pptFile.webp');
const imageIcon = require('../../../../assets/images/imageFile.webp');
const docIcon = require('../../../../assets/images/docFile.webp');
const txtIcon = require('../../../../assets/images/txtFile.webp');
const xlsxIcon = require('../../../../assets/images/xlsxIcon.webp');
const xlsIcon = require('../../../../assets/images/xlsIcon.webp');

export default function DownloadMultiFiles({route}: any) {
  const [loading, setLoading] = useState(false);
  const {toolResponse, toolName} = route?.params;
  const {darkMode} = useSelector((store: any) => store.AppReducer);
  const {token, downloadAd, isAuth, freeToken} = useSelector((store: any) => store.AuthReducer);
  const dispatch = useDispatch();
  const refreshToken = useRefreshToken();

  useEffect(() => {
    //   Geolocation.getCurrentPosition(
    //     position => {
    //       const { latitude, longitude } = position.coords;

    dispatch(adDetails(isAuth ? token.access : freeToken, 'india', 'download_slider')).catch(
      async error => {
        if (error.response && error.response.status === 401) {
          // Attempt to refresh the token
          try {
            await refreshToken(); // Assuming refreshToken is a function that handles token refreshing
            // Retry fetching ad details after token refresh
            await dispatch(adDetails(isAuth ? token.access : freeToken, 'india', 'download_slider'));
          } catch (refreshError) {
            console.error('Token refresh failed:', refreshError);
            // Handle token refresh failure
          }
        } else {
          console.error('Error fetching ad details:', error);
          // Handle other errors
        }
      },
    );
    // },
    //   error => {
    //   },
    //   { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
    // );
  }, []);

  const downloadPdf = async (url: string, filename: any) => {
    setLoading(true);

    try {
      const {config, fs} = RNFetchBlob;
      const downloads = fs.dirs?.DownloadDir;

      const response = await config({
        fileCache: true,
        addAndroidDownloads: {
          useDownloadManager: true,
          notification: true,
          path: downloads + `/SpeedyChat/Utility Tools/${filename}`,
        },
      }).fetch('GET', url);

      if (response) {
        ToastAndroid.showWithGravityAndOffset(
          'File downloaded successfully',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      } else {
        ToastAndroid.showWithGravityAndOffset(
          'Error downloading file. Please try again',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

      ToastAndroid.showWithGravityAndOffset(
        'Error downloading file. Please try again',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
    }
  };

  const shareFile = async (url: any, filename: any) => {
    const message = `You can click the below link to download the file`;

    const shareOptions = {
      message: message,
      url: url,
    };

    try {
      const result = await Share.open(shareOptions);
    } catch (error) {}
  };
  const handleCTA = (target_url: any) => {
    const cta_url = `${target_url}`;
    Linking.openURL(cta_url);
  };

  return (
    <View
      style={
        darkMode === false
          ? DownloadMultiFileStyle.container
          : DownloadMultiFileStyle.containerDark
      }>
      {/* ------------- HEADER -------------------------------- */}
      <View style={DownloadMultiFileStyle.heading}>
        <HeaderTwo heading="Download" isHome={true} />
      </View>

      {/* ------------- ADS CONTAINER -------------------------------- */}
      <View style={DownloadMultiFileStyle.adContainer}>
        <Carousel adSlider={downloadAd} handleCTA={handleCTA} />
      </View>

      {/* ------------- PREVIEWER -------------------------------- */}
      <View>
        <ScrollView
          style={
            toolName === 'ZIP Extractor'
              ? DownloadMultiFileStyle.PDFPreviewerContainerZip
              : DownloadMultiFileStyle.PDFPreviewerContainer
          }>
          {toolResponse?.final_result?.map(
            (item: {
              file_name: React.Key | null | undefined;
              res_blob_url: any;
              zip_name: any;
            }) => {
              return (
                <View
                  style={DownloadMultiFileStyle.downloadCard}
                  key={item.file_name}>
                  <View style={DownloadMultiFileStyle.downloadCardLeft}>
                    <Image
                      style={DownloadMultiFileStyle.fileIconImg}
                      source={
                        item.file_name.split('.').pop() == 'pdf'
                          ? pdfIcon
                          : item.file_name.split('.').pop() == 'ppt'
                          ? pptIcon
                          : item.file_name.split('.').pop() == 'pptx'
                          ? pptIcon
                          : item.file_name.split('.').pop() == 'doc'
                          ? docIcon
                          : item.file_name.split('.').pop() == 'docx'
                          ? docIcon
                          : item.file_name.split('.').pop() == 'txt'
                          ? txtIcon
                          : item.file_name.split('.').pop() == 'xlsx'
                          ? xlsxIcon
                          : item.file_name.split('.').pop() == 'xls'
                          ? xlsIcon
                          : item.file_name.split('.').pop() == 'png' ||
                            'jpg' ||
                            'jpeg'
                          ? imageIcon
                          : null
                      }
                    />
                    <Text
                      style={
                        darkMode === false
                          ? DownloadMultiFileStyle.fileName
                          : DownloadMultiFileStyle.fileNameDark
                      }>
                      {item.file_name.slice(0, 25)}
                    </Text>
                  </View>
                  <View style={DownloadMultiFileStyle.downloadCardRight}>
                    <Icons
                      name="share"
                      color={darkMode === false ? '#1e1e1e' : '#fff'}
                      onPress={() =>
                        shareFile(item.res_blob_url, item.file_name)
                      }
                    />
                    <Icons
                      name="download"
                      color="#42ccb4"
                      onPress={() =>
                        downloadPdf(
                          item.res_blob_url,
                          item.file_name || item.zip_name,
                        )
                      }
                    />
                  </View>
                </View>
              );
            },
          )}
        </ScrollView>
      </View>

      {/* ------------- BUTTON CONTAINER -------------------------------- */}
      {toolName === 'ZIP Extractor' ? null : (
        <View style={DownloadMultiFileStyle.downloadContainerBottom}>
          <View style={DownloadMultiFileStyle.downloadButtons}>
            <Button
              text="Share Zip"
              icon="share"
              customStyle={
                darkMode == false
                  ? {
                      primaryButton: DownloadMultiFileStyle.downloadBtn,
                      buttonText: DownloadMultiFileStyle.downloadBtnText,
                    }
                  : {
                      primaryButtonDark: DownloadMultiFileStyle.downloadBtnDark,
                      buttonTextDark:
                        DownloadMultiFileStyle.downloadBtnTextDark,
                    }
              }
              onPress={() =>
                shareFile(toolResponse.zip_res, toolResponse.file_name)
              }
            />
            <Button
              text="Download Zip"
              icon="download"
              customStyle={
                darkMode == false
                  ? {
                      primaryButton: DownloadMultiFileStyle.downloadBtn,
                      buttonText: DownloadMultiFileStyle.downloadBtnText,
                    }
                  : {
                      primaryButtonDark: DownloadMultiFileStyle.downloadBtnDark,
                      buttonTextDark:
                        DownloadMultiFileStyle.downloadBtnTextDark,
                    }
              }
              onPress={() =>
                downloadPdf(toolResponse.zip_res, toolResponse.file_name)
              }
            />
          </View>
        </View>
      )}
      {loading && <SpinnerCompo isVisible={loading} />}
    </View>
  );
}
