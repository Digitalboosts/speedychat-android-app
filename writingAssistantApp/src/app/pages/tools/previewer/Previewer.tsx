import {ScrollView, ToastAndroid, TouchableOpacity, View} from 'react-native';
import React, {useRef, useState} from 'react';

// third party libraries
import Pdf from 'react-native-pdf';
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';

// internal imports
import {PreviewerStyle} from './Previewer.style';
import {Button} from '../../../components/atoms/button/Button';
import {HeaderTwo} from '../../../components/atoms/headerTwo/HeaderTwo';
import {RootStackParamList} from '../../../navigations/BottomNavigation';
import {LoadingPercent} from '../../../components/atoms/loadingPercent/LoadingPercent';
import {RichEditor} from 'react-native-pell-rich-editor';
import {responsiveFontSize, responsiveHeight} from 'react-native-responsive-dimensions';
import Clipboard from '@react-native-community/clipboard';
import Icons from '../../../components/icons/Icons';
import { Text } from 'react-native-elements';

export default function Previewer({route}: any) {
  // editor
  const richText = useRef();

  const [toggle, setToggle] = useState(false);
  const {toolResponse, toolName} = route?.params;
  const {darkMode} = useSelector((store: any) => store.AppReducer);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [loadingPercent, setLoadingPercent] = useState(1);
  const [totalpageNumber, setTotalPageNumber] = useState(0);
  const [contentHtml, setContentHtml] = useState(toolResponse.text_response);

  console.log('toolName:', contentHtml);
  console.log('toolResponse:', toolResponse);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleCopy = (message: string) => {
    console.log('message:', message);
    Clipboard.setString(message);
    ToastAndroid.show(
      'Text copied to clipboard successfully',
      ToastAndroid.SHORT,
    );
  };
  return (
    <View>
      <View
        style={
          darkMode === false
            ? PreviewerStyle.container
            : PreviewerStyle.containerDark
        }>
        {/* ------------- HEADER -------------------------------- */}
        <View style={PreviewerStyle.heading}>
          <HeaderTwo heading={toolName} isTruncate={true} />
          {toolName === 'Image to Text' && (
            <TouchableOpacity
              style={PreviewerStyle.messageActions}
              onPress={() => handleCopy(contentHtml)}>
              <Icons
                name="copy"
                color={darkMode == false ? '#000' : '#ffffff'}
                size={25}
              />
            </TouchableOpacity>
          )}
          <Button
            text="Download"
            icon="download"
            customStyle={
              darkMode == false
                ? {
                    primaryButton: PreviewerStyle.downloadBtn,
                  }
                : {
                    primaryButtonDark: PreviewerStyle.downloadBtnDark,
                  }
            }
            onPress={() =>
              navigation.navigate('DownloadFile', {
                contentHtml:contentHtml,
                toolResponse: toolResponse,
                toolName: toolName,
              })
            }
          />
        </View>

        {/* ------------- PREVIEWER -------------------------------- */}
        {toggle === true ? (
          <View style={PreviewerStyle.PDFPreviewerContainer}>
            <Pdf
              trustAllCerts={false}
              source={{
                uri: toolResponse.pdf_blob_url,
              }}
              renderActivityIndicator={() => (
                <LoadingPercent
                  loadingPercent={loadingPercent}
                  fontSize="2.5"
                />
              )}
              onLoadComplete={(numberOfPages, filePath) => {
                setPdfLoading(false);
                setLoadingPercent(0);
                setTotalPageNumber(numberOfPages);
              }}
              onLoadProgress={percent => {
                setPdfLoading(true);
                setLoadingPercent(percent);
              }}
              style={PreviewerStyle.pdfViewer}
            />
          </View>
        ) : toolName === 'Image to Text' || toolName === 'Summarizer' ? (
          <ScrollView style={PreviewerStyle.playgroundContainer}>
            <RichEditor
              ref={richText}
              editorStyle={{
                backgroundColor: darkMode === false ? '#FAFAFA' : '#1e1e1e',
                color: darkMode === false ? '#1e1e1e' : '#fff',
              }}
              initialContentHTML={toolResponse.text_response}
              onChange={descriptionText => {
                setContentHtml(descriptionText);
              }}
              initialHeight={responsiveHeight(70)}
            />
          </ScrollView>
        ) : (
          <View style={PreviewerStyle.PDFPreviewerContainer}>
            <Pdf
              trustAllCerts={false}
              source={{
                uri: toolResponse.res_blob_url,
              }}
              renderActivityIndicator={() => (
                <LoadingPercent
                  loadingPercent={loadingPercent}
                  fontSize="2.5"
                />
              )}
              onLoadComplete={(numberOfPages, filePath) => {
                setPdfLoading(false);
                setLoadingPercent(0);
                setTotalPageNumber(numberOfPages);
              }}
              onLoadProgress={percent => {
                setPdfLoading(true);
                setLoadingPercent(percent);
              }}
              style={PreviewerStyle.pdfViewer}
            />
          </View>
        )}

        {/* ------------- BUTTON CONTAINER -------------------------------- */}

        <View style={PreviewerStyle.buttonContainer}>
          <Button
            text={toggle == false ? 'Show Input File' : 'Show Output File'}
            customStyle={
              darkMode == false
                ? {
                    primaryButton: PreviewerStyle.toggleBtn,
                    buttonText: PreviewerStyle.toggleBtnText,
                  }
                : {
                    primaryButtonDark: PreviewerStyle.toggleBtnDark,
                    buttonTextDark: PreviewerStyle.toggleBtnTextDark,
                  }
            }
            onPress={() => setToggle(!toggle)}
          />
          {toolName == 'PPT Generator' && !toggle && (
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
      </View>
    </View>
  );
}
