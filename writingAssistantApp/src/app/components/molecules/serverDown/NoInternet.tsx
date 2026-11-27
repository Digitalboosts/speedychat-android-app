import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

// third party libraries
import { useSelector } from 'react-redux';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

// internal imports
const noInternetImage = require('../../../../assets/images/noInternet.webp'); // Import your own image or use a placeholder

export default function NoInternet() {

  const { darkMode } = useSelector((store: any) => store.AppReducer);

  return (
    <View style={darkMode == false ? styles.container : styles.containerDark}>
      <Image
        source={noInternetImage}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={darkMode == false ? styles.text : styles.textDark}>
        No Internet Connection
      </Text>
      <Text style={darkMode == false ? styles.subText : styles.subTextDark}>
        Please check your network settings and try again.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  image: {
    width: responsiveWidth(94),
    height: responsiveHeight(40),
    marginBottom: 20,
  },
  text: {
    fontSize: responsiveFontSize(3),
    fontWeight: 'bold',
    marginBottom: responsiveHeight(2),
  },
  subText: {
    fontSize: responsiveFontSize(2),
    textAlign: 'center',
    paddingHorizontal: responsiveWidth(3),
  },

  // ------------------ DARK MODE -------------------
  containerDark: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1e1e1e',
  },
  textDark: {
    fontSize: responsiveFontSize(3),
    fontWeight: 'bold',
    marginBottom: responsiveHeight(2),
    color: '#fff',
  },
  subTextDark: {
    fontSize: responsiveFontSize(2),
    textAlign: 'center',
    paddingHorizontal: responsiveWidth(3),
    color: '#fff',
  },
});
