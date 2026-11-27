import React, { useState } from 'react';
import { View, Text, Modal } from 'react-native';

// third party libraries
import Pdf from 'react-native-pdf';
import { useSelector } from 'react-redux';
import Entypo from 'react-native-vector-icons/Entypo';
import { BlurView } from '@react-native-community/blur';

// internal imports
import { Button } from '../../atoms/button/Button';
import { PreviewModalStyle } from './PreviewModal.style';
import { LoadingPercent } from '../../atoms/loadingPercent/LoadingPercent';

// interface
interface IPreviewerModal {
  modalVisible: boolean;
  fileUrl: string;
  setModalVisible: any;
  handleProcess: any;
  selectSingleFile: any;
  handleClose: any
}
export default function PreviewerModal({
  modalVisible,
  fileUrl,
  setModalVisible,
  handleProcess,
  selectSingleFile,
  handleClose
}: IPreviewerModal) {
  const [pdfLoading, setPdfLoading] = useState(false);
  const [loadingPercent, setLoadingPercent] = useState(1);
  const { darkMode } = useSelector((store: any) => store.AppReducer);

  return (
    <Modal visible={modalVisible} animationType="slide" transparent={true}>
      <View style={PreviewModalStyle.modalContainer}>
        <BlurView
          style={PreviewModalStyle.blurView}
          blurType="dark"
          blurAmount={4}
        />
        <View style={PreviewModalStyle.modal}>
          <Text
            onPress={() => {
              handleClose()
              setModalVisible(false)
            }}
            disabled={pdfLoading}
            style={PreviewModalStyle.closeBtn}>
            <Entypo name="cross" style={PreviewModalStyle.closeIcon} />
          </Text>
          <View style={PreviewModalStyle.modalBodyContainer}>
            <Pdf
              trustAllCerts={false}
              source={{ uri: fileUrl }}
              onLoadComplete={(numberOfPages, filePath) => {
                setPdfLoading(false);
                setLoadingPercent(0)
              }}
              onLoadProgress={(percent) => {
                setPdfLoading(true);
                setLoadingPercent(percent)
              }}
              renderActivityIndicator={() => (
                <LoadingPercent loadingPercent={loadingPercent} fontSize="2.5" />
              )}
              style={PreviewModalStyle.previewPdf}
            />
          </View>

          <View style={PreviewModalStyle.downloadButtons}>
            <Button
              text="Upload another"
              customStyle={
                darkMode == false
                  ? {
                    primaryButton: PreviewModalStyle.uploadBtn,
                    buttonText: PreviewModalStyle.uploadBtnText,
                  }
                  : {
                    primaryButtonDark: PreviewModalStyle.uploadBtnDark,
                    buttonTextDark: PreviewModalStyle.uploadBtnTextDark,
                  }
              }
              onPress={() => selectSingleFile()}
            />
            <Button
              disabled={pdfLoading}
              text="Proceed"
              customStyle={
                darkMode == false
                  ? {
                    primaryButton: PreviewModalStyle.downloadBtn,
                    buttonText: PreviewModalStyle.downloadBtnText,
                  }
                  : {
                    primaryButtonDark: PreviewModalStyle.downloadBtnDark,
                    buttonTextDark: PreviewModalStyle.downloadBtnTextDark,
                  }
              }
              onPress={() => {
                setModalVisible(false);
                handleProcess();
              }}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}