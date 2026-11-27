import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const DownloadLoader = ({ progress }) => {
  return (
    <View style={styles.loaderContainer}>
      <Text style={styles.loaderText}>Downloading... {progress}%</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  loaderContainer: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    backgroundColor: '#000',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loaderText: {
    color: '#fff',
  },
});

export default DownloadLoader;
