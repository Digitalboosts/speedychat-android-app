import {View, Text, ActivityIndicator, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import Pdf from 'react-native-pdf';

// internal imports
import {PdfPreviewerStyle} from './PdfPreviewer.style';
import {HeaderTwo} from '../../../components/atoms/headerTwo/HeaderTwo';
import {useSelector} from 'react-redux';

export default function PdfPreviewer({route}: any) {
  const [url, setUrl] = useState(route.params.blobUrl);
  const [buttonText, setButtonText] = useState('Your File');
  const blobUrl = route.params.blobUrl;
  const responseBlobUrl = route.params.blobUrl;
  const toolName = route.params?.toolName;

  const {darkMode} = useSelector((store: any) => store.AppReducer);

  const handleButtonClick = () => {
    if (buttonText === 'Your File') {
      setUrl(blobUrl);
      setButtonText('Response File');
    } else {
      setUrl(responseBlobUrl);
      setButtonText('Your File');
    }
  };

  return (
    <View
      style={
        darkMode === false
          ? PdfPreviewerStyle.container
          : PdfPreviewerStyle.containerDark
      }>
      {/* ------------- HEADER -------------------------------- */}
      <View style={PdfPreviewerStyle.heading}>
        <HeaderTwo heading="PDF Previewer" />
      </View>

      <View style={PdfPreviewerStyle.actionContainer}>
        {toolName == 'Summarizer' ? (
          <View style={PdfPreviewerStyle.actionButtons}>
            <TouchableOpacity
              onPress={handleButtonClick}
              style={PdfPreviewerStyle.responseBtn}>
              <Text style={PdfPreviewerStyle.responseBtnText}>
                {buttonText}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setUrl(responseBlobUrl);
                setButtonText('Your File');
              }}
              style={PdfPreviewerStyle.downloadBtn}>
              <Text style={PdfPreviewerStyle.downloadBtnText}>Download</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </View>

      <View
        style={
          darkMode === false
            ? PdfPreviewerStyle.PDFPreviewerContainer
            : PdfPreviewerStyle.PDFPreviewerContainerDark
        }>
        <Pdf
          trustAllCerts={false}
          source={{uri: url}}
          renderActivityIndicator={() => (
            <ActivityIndicator color="#42ccb4" size="large" />
          )}
          style={
            darkMode === false
              ? PdfPreviewerStyle.pdfViewer
              : PdfPreviewerStyle.pdfViewerDark
          }
        />
      </View>
    </View>
  );
}
