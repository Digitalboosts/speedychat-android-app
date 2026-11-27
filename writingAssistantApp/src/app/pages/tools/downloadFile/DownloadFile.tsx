import {
  View,
  Text,
  Linking,
  ToastAndroid,
} from 'react-native';
import React, { useEffect, useState } from 'react';

// internal imports
import { DownloadFileStyle } from './DownloadFile.style';
import { adDetails } from '../../../redux/authReducer/action';
import { Button } from '../../../components/atoms/button/Button';
import { HeaderTwo } from '../../../components/atoms/headerTwo/HeaderTwo';
import { Carousel } from '../../../components/molecules/Carousel/Carousel';
import { SpinnerCompo } from '../../../components/molecules/spinnerCompo/SpinnerCompo';
import { LoadingPercent } from '../../../components/atoms/loadingPercent/LoadingPercent';

// third party libraries
import Pdf from 'react-native-pdf';
import Share from 'react-native-share';
import RNFetchBlob from 'rn-fetch-blob';
import { useDispatch, useSelector } from 'react-redux';
import Geolocation from 'react-native-geolocation-service';

import useRefreshToken from '../../../components/atoms/handleRefreshToken/useRefreshToken';
import { textToPdf } from '../../../redux/toolReducer/action';
import Icons from '../../../components/icons/Icons';
import { responsiveFontSize, responsiveHeight } from 'react-native-responsive-dimensions';

export default function DownloadFile({ route }: any) {
  const { toolResponse, toolName, contentHtml } = route?.params;
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const { token, downloadAd, isAuth, freeToken } = useSelector((store: any) => store.AuthReducer);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [loadingPercent, setLoadingPercent] = useState(1);
  const [textToPdfUrl, setTextToPdfUrl] = useState('');
  const dispatch = useDispatch();
  const refreshToken = useRefreshToken();
  console.log("hello rabi:", toolResponse)

  useEffect(() => {
    const fetchData = async () => {
      if (contentHtml && (toolName === "Summarizer" || toolName === "Image to Text")) {
        const payload = { html_content: contentHtml };
        try {
          const res = await dispatch(textToPdf(payload, token.access));
          console.log("resnew:", res);
          setTextToPdfUrl(res?.data?.res_blob_url);
        } catch (error) {
          console.error("Error in textToPdf:", error);
        }
      }
    };

    fetchData();
  }, [contentHtml, dispatch]); // Added dependencies to avoid stale state issues


  // const finalDownloadUrl =
  //   toolResponse?.download_blob_url == undefined
  //     ? toolResponse?.res_blob_url
  //     : toolResponse?.download_blob_url;
  const finalDownloadUrl =
    (toolName === "Summarizer" || toolName === "Image to Text")
      ? textToPdfUrl
      : (toolResponse?.download_blob_url === undefined
        ? toolResponse?.res_blob_url
        : toolResponse?.download_blob_url);

  console.log("hello rabi:", finalDownloadUrl)

  useEffect(() => {
    // Geolocation.getCurrentPosition(
    //   position => {
    // const { latitude, longitude } = position.coords;
    const country = "india"
    const ads_placement = 'download_slider';
    dispatch(adDetails(isAuth ? token.access : freeToken, country, ads_placement))
      .catch(async error => {
        if (error.response && error.response.status === 401) {
          // Attempt to refresh the token
          try {
            await refreshToken(); // Assuming refreshToken is a function that handles token refreshing
            // Retry fetching ad details after token refresh
            await dispatch(adDetails(isAuth ? token.access : freeToken, country, ads_placement));
          } catch (refreshError) {
            console.error('Token refresh failed:', refreshError);
            // Handle token refresh failure
          }
        } else {
          console.error('Error fetching ad details:', error);
          // Handle other errors
        }
      });
    // }
    //   error => {
    //   },
    //   { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
    // )
  }, []);

  const toolNames = ['Summarizer', 'Resume Builder', 'PPT Generator', 'Image to Text', 'Scanned To Native PDF'];
  const finalDirName = toolNames.includes(toolName) ? toolName : 'Utility Tools';


  console.log("ToolsNameDebug:", toolName)
  console.log("fileDirDebug:", finalDirName)

  // Function to download the PDF file
  const downloadPdf = async () => {


    try {
      setLoading(true)
      const { config, fs } = RNFetchBlob;
      const downloads = fs.dirs?.DownloadDir;
      let path;
      const response = await config({
        fileCache: true,
        addAndroidDownloads: {
          useDownloadManager: true,
          notification: true,
          path:
            downloads + `/SpeedyChat/${finalDirName}/${toolResponse.file_name}`,
        },
      }).fetch('GET', finalDownloadUrl);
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
      setLoading(false)

    } catch (error) {
      setLoading(false)
      ToastAndroid.showWithGravityAndOffset(
        'Error downloading file. Please try again',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
    }
  };

  const shareFile = async () => {
    const message = `You can click the below link to download the file`;

    const shareOptions = {
      message: message,
      url: finalDownloadUrl,
    };

    try {
      const result = await Share.open(shareOptions);
    } catch (error) {
    }
  };
  const handleSlideChange = (index: number) => {
    setCurrentIndex(index);
  };

  const handleCTA = (target_url: any) => {
    const cta_url = `${target_url}`;
    Linking.openURL(cta_url);
  };

  return (
    <View
      style={
        darkMode === false
          ? DownloadFileStyle.container
          : DownloadFileStyle.containerDark
      }>
      {/* ------------- HEADER -------------------------------- */}
      <View style={DownloadFileStyle.heading}>
        <HeaderTwo heading="Download" isHome={true} />
      </View>

      {/* ------------- ADS CONTAINER -------------------------------- */}

      <View style={DownloadFileStyle.adContainer}>
        <Carousel adSlider={downloadAd} handleCTA={handleCTA} />
      </View>

      {/* ------------- PREVIEWER -------------------------------- */}

      <View style={DownloadFileStyle.PDFPreviewerContainer}>
        {toolName !== 'PDF to Base64' ? (
          <Pdf
            trustAllCerts={false}
            source={{
              uri: (toolName === "Summarizer" || toolName === "Image to Text")
                ? textToPdfUrl
                : toolResponse?.res_blob_url
            }}
            renderActivityIndicator={() => (
              <LoadingPercent loadingPercent={loadingPercent} fontSize="2.5" />
            )}
            onLoadComplete={(numberOfPages, filePath) => {
              setPdfLoading(false);
              setLoadingPercent(0);
            }}
            onLoadProgress={percent => {
              setPdfLoading(true);
              setLoadingPercent(percent);
            }}
            onPressLink={uri => {
              Linking.openURL(uri);
            }}
            style={DownloadFileStyle.pdfViewer}
          />
        ) : (
          <Text style={DownloadFileStyle.noPreviewAvailable}>
            No Preview Available
          </Text>
        )}
      </View>

      {/* ------------- BUTTON CONTAINER -------------------------------- */}

      <View style={DownloadFileStyle.bottomContainer}>
        <View style={DownloadFileStyle.downloadButtons}>
          <Button
            text="Share File"
            icon="share"
            customStyle={
              darkMode == false
                ? {
                  primaryButton: DownloadFileStyle.downloadBtn,
                }
                : {
                  primaryButtonDark: DownloadFileStyle.downloadBtnDark,
                }
            }
            onPress={() => shareFile()}
          />
          {/* {loading ? <SpinnerCompo isVisible={loading} /> : <Button
            text="Download File"
            icon="download"
            customStyle={
              darkMode == false
                ? {
                  primaryButton: DownloadFileStyle.downloadBtn,
                }
                : {
                  primaryButtonDark: DownloadFileStyle.downloadBtnDark,
                }
            }
            onPress={() => downloadPdf()}
          />} */}

          <Button
            icon="download"
            isLoading={loading}
            customStyle={
              darkMode == false
                ? {
                  primaryButton: DownloadFileStyle.downloadBtn, // Normal background if email is provided
                  buttonText: DownloadFileStyle.downloadBtnText,
                }
                : {
                  primaryButtonDark: DownloadFileStyle.downloadBtnDark, // Normal background if email is provided in dark mode
                  buttonTextDark:
                    DownloadFileStyle.downloadBtnTextDark,
                }
            }
            text="Download File"
            onPress={() => downloadPdf()}
          />
        </View>
        {toolName == 'PPT Generator' && (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              paddingTop: responsiveHeight(0.4),
            }}>
            <Icons name="info-circle" color={darkMode ? '#fff' : '#1e1e1e'} />
            <Text
              style={{
                fontSize: responsiveFontSize(1.4),
                fontWeight: '500',
                color: darkMode ? '#fff' : '#1e1e1e',
              }}>
              Note: PDF view may differ from the original PPT.
            </Text>
          </View>
        )}
      </View>

      {/* {loading && <SpinnerCompo isVisible={loading} />} */}
    </View>
  );
}
