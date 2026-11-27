import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Easing,
  Linking,
  Clipboard,
  ToastAndroid,
  ScrollView,
} from 'react-native';

// third party libraries
import { Image } from 'react-native-elements';
import { RNCamera } from 'react-native-camera';
import QRCodeScanner from 'react-native-qrcode-scanner';
import { ClipPath, Defs, G, Path, Rect, Svg } from 'react-native-svg';

// internal imports
import { ScannerStyle } from './Scanner.style';
import Icons from '../../../components/icons/Icons';
import { Button } from '../../../components/atoms/button/Button';
const success = require('../../../../assets/images/success.webp');
import { HeaderTwo } from '../../../components/atoms/headerTwo/HeaderTwo';

export default function Scanner() {
  const [apiResponse, setApiResponse] = useState(null);
  const [scanned, setScanned] = useState(false);
  const [animation] = useState(new Animated.Value(0));
  const [isLink, setIsLink] = useState(false);

  useEffect(() => {
    const urlPattern = /(https?:\/\/[^\s]+)/;

    if (urlPattern.test(apiResponse)) {
      setIsLink(true);
    } else {
      setIsLink(false);
    }
  }, [apiResponse]);

  const openLink = () => {
    if (isLink) {
      Linking.openURL(apiResponse);
    }
  };

  const handleCopyResponse = () => {
    if (apiResponse) {
      Clipboard.setString(apiResponse);
      isLink
        ? ToastAndroid.showWithGravityAndOffset(
          'Link Copied Successfully',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        )
        : ToastAndroid.showWithGravityAndOffset(
          'Response Copied Successfully',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
    }
  };

  useEffect(() => {
    if (!scanned) {
      animateScanLine();
    }
  }, [scanned]);

  const animateScanLine = () => {
    Animated.loop(
      Animated.timing(animation, {
        toValue: 1,
        duration: 1500,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
  };

  const scanLineInterpolate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 200],
  });

  const scanLineAnimatedStyle = {
    transform: [{ translateY: scanLineInterpolate }],
  };

  const onSuccess = async e => {
    setApiResponse(e.data);
    setScanned(true);
  };

  const animatedValue = useRef(new Animated.Value(0)).current;
  const [isTop, setIsTop] = useState(true);

  const startAnimation = toValue => {
    Animated.timing(animatedValue, {
      toValue,
      duration: 1000,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start(() => {
      setIsTop(!isTop);
    });
  };

  useEffect(() => {
    startAnimation(isTop ? 1 : 0);
  }, [isTop]);

  return (
    <View style={ScannerStyle.container}>
      <View style={ScannerStyle.heading}>
        <HeaderTwo heading="" />
      </View>
      <View style={ScannerStyle.cameraContainer}>
        <QRCodeScanner
          onRead={onSuccess}
          flashMode={RNCamera.Constants.FlashMode.auto}
        />
      </View>
      <View style={ScannerStyle.scannerAnimationContainer}>
        {scanned == false ? (
          <View style={ScannerStyle.scannerAnimationBox}>
            {!scanned && (
              <Animated.View
                style={[ScannerStyle.scanLine, scanLineAnimatedStyle]}
              />
            )}
          </View>
        ) : (
          <View style={ScannerStyle.scannerAnimationBoxSuccess}>
            <Image style={ScannerStyle.successImage} source={success} />
          </View>
        )}
      </View>
      <Text style={ScannerStyle.heading2}>Scan QR/Barcode</Text>

      {scanned && (
        <View style={ScannerStyle.slideUp}>
          <View style={ScannerStyle.resBox}>
            <Svg width="37" height="37" viewBox="0 0 37 37" fill="none">
              <G clip-path="url(#clip0_479_57)">
                <Path
                  d="M13.875 0H0V13.875H13.875V0ZM11.5625 11.5625H2.3125V2.3125H11.5625V11.5625Z"
                  fill="black"
                />
                <Path
                  d="M4.625 4.625H9.25V9.25H4.625V4.625ZM0 37H13.875V23.125H0V37ZM2.3125 25.4375H11.5625V34.6875H2.3125V25.4375Z"
                  fill="black"
                />
                <Path
                  d="M4.625 27.75H9.25V32.375H4.625V27.75ZM23.125 0V13.875H37V0H23.125ZM34.6875 11.5625H25.4375V2.3125H34.6875V11.5625Z"
                  fill="black"
                />
                <Path
                  d="M27.75 4.625H32.375V9.25H27.75V4.625ZM4.625 16.1875H0V20.8125H6.9375V18.5H4.625V16.1875ZM16.1875 20.8125H20.8125V25.4375H16.1875V20.8125ZM6.9375 16.1875H11.5625V18.5H6.9375V16.1875ZM20.8125 27.75H16.1875V30.0625H18.5V32.375H20.8125V30.0625V27.75ZM13.875 16.1875V18.5H11.5625V20.8125H16.1875V16.1875H13.875ZM18.5 9.25H20.8125V13.875H18.5V9.25ZM20.8125 18.5V20.8125H25.4375V16.1875H18.5V18.5H20.8125ZM16.1875 13.875H18.5V16.1875H16.1875V13.875ZM20.8125 32.375H25.4375V37H20.8125V32.375ZM16.1875 32.375H18.5V37H16.1875V32.375ZM20.8125 25.4375H23.125V27.75H20.8125V25.4375ZM20.8125 6.9375V2.3125H18.5V0H16.1875V9.25H18.5V6.9375H20.8125ZM27.75 32.375H30.0625V37H27.75V32.375ZM27.75 27.75H32.375V30.0625H27.75V27.75ZM25.4375 30.0625H27.75V32.375H25.4375V30.0625ZM23.125 27.75H25.4375V30.0625H23.125V27.75ZM32.375 23.125V25.4375H34.6875V27.75H37V23.125H34.6875H32.375ZM34.6875 30.0625H32.375V37H37V32.375H34.6875V30.0625ZM23.125 23.125V25.4375H30.0625V20.8125H25.4375V23.125H23.125ZM27.75 16.1875V18.5H32.375V20.8125H37V16.1875H32.375H27.75Z"
                  fill="black"
                />
              </G>
              <Defs>
                <ClipPath id="clip0_479_57">
                  <Rect width="37" height="37" fill="white" />
                </ClipPath>
              </Defs>
            </Svg>
            <ScrollView style={ScannerStyle.resContentBox}>
              <Text style={ScannerStyle.resContentHeading}>Open Link</Text>
              <TouchableOpacity onPress={openLink}>
                <Text style={ScannerStyle.resContent}>
                  {isLink ? apiResponse : 'No Link Available'}
                </Text>
              </TouchableOpacity>
            </ScrollView>
            <Icons name="arrow-right" color="#1e1e1e" />
          </View>

          <View style={ScannerStyle.resBox}>
            <Svg width="38" height="38" viewBox="0 0 38 38" fill="none">
              <Path
                d="M4.41667 0.25H33.5833C34.6884 0.25 35.7482 0.688987 36.5296 1.47039C37.311 2.25179 37.75 3.3116 37.75 4.41667V33.5833C37.75 34.6875 37.3125 35.75 36.5208 36.5208C35.75 37.3125 34.6875 37.75 33.5833 37.75H4.41667C3.3125 37.75 2.25 37.3125 1.47917 36.5208C0.6875 35.75 0.25 34.6875 0.25 33.5833V4.41667C0.25 2.10417 2.10417 0.25 4.41667 0.25ZM21.0833 12.75V8.58333H16.9167V12.75H21.0833ZM21.0833 29.4167V16.9167H16.9167V29.4167H21.0833Z"
                fill="black"
              />
            </Svg>

            <ScrollView style={ScannerStyle.resContentBox}>
              <Text style={ScannerStyle.resContentHeading}>
                QR/Barcode Info
              </Text>
              <Text style={ScannerStyle.resContent}>
                {!isLink ? apiResponse : 'No Text Data Available'}
              </Text>
            </ScrollView>
          </View>
          <Button
            onPress={handleCopyResponse}
            icon="copy"
            text="Copy Response"
          />
        </View>
      )}
    </View>
  );
}
