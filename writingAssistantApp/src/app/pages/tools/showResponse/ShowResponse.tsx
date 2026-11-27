import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Clipboard } from 'react-native';

// internal imports
import { ShowResponseStyle } from './ShowResponse.style';
import { HeaderTwo } from '../../../components/atoms/headerTwo/HeaderTwo';

export default function ShowResponse({ route }: any) {
  const { toolResponse, toolName } = route?.params || {};

  const handleCopyToClipboard = () => {
    if (toolName && toolResponse) {
      if (toolName !== "Barcode Scanner") {
        Clipboard.setString(toolResponse.base64);
      } else {
        Clipboard.setString(toolResponse[0].text);
      }
    }
  };

  return (
    <View style={ShowResponseStyle.container}>
      <View style={ShowResponseStyle.heading}>
        <HeaderTwo heading="Your Response" />
      </View>

      {toolName && toolResponse ? (
        toolName !== 'Barcode Scanner' ? (
          <View style={styles.barcodeScannerContainer}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContent}>
              <Text>{toolResponse.base64}</Text>
            </ScrollView>
            <TouchableOpacity style={styles.copyButton} onPress={handleCopyToClipboard}>
              <Text style={styles.copyButtonText}>Copy to Clipboard</Text>
            </TouchableOpacity>
          </View>
        ) : (
          // JSX for other tools
          <View style={styles.tableContainer}>
            <View style={styles.tableRow}>
              <View style={styles.tableCell}>
                <Text style={styles.tableHeader}>Type:</Text>
                <Text style={styles.tableHeader}>Text:</Text>
              </View>
              <View style={styles.tableCell}>
                <Text style={styles.tableData}>{toolResponse[0].type}</Text>
                <TouchableOpacity onPress={handleCopyToClipboard}>
                  <Text style={styles.tableData}>{toolResponse[0].text}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )
      ) : (
        <Text>No response available</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  barcodeScannerContainer: {
    flex: 1,
  },
  scrollView: {
    height: '50%',
  },
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    padding: 16,
  },
  copyButton: {
    backgroundColor: '#3498db',
    padding: 10,
    alignItems: 'center',
  },
  copyButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  tableContainer: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 16,
    backgroundColor: '#f9f9f9',
  },
  tableCell: {
    flex: 1,
    paddingVertical: 12,
  },
  tableHeader: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  tableData: {
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
});
