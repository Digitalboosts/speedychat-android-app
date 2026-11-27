import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Animated,
  Linking,
  ToastAndroid,
} from 'react-native';

// third party libraries
import { Image } from 'react-native-elements';
import Collapsible from 'react-native-collapsible';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

// internal imports
import { OfferDetailsStyle } from './OfferDetails.style';
import { Button } from '../../../../../components/atoms/button/Button';
import Icons from '../../../../../components/icons/Icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../../../navigations/BottomNavigation';
import {
  getScratchCard,
  postScratchCardRedeem,
  walletBalance,
  walletTransactionHistory,
} from '../../../../../redux/authReducer/action';
import useRefreshToken from '../../../../../components/atoms/handleRefreshToken/useRefreshToken';
import { SpinnerCompo } from '../../../../../components/molecules/spinnerCompo/SpinnerCompo';
const expediChatLogo = require('../../../../../../assets/images/logo_Icon.webp');
const creditsBg = require('../../../../../../assets/images/credits.jpg');

export const OfferDetails = ({ route }: any) => {
  const { couponDetails } = route.params;
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const { token } = useSelector((store: any) => store.AuthReducer);
  const [loading, setLoading] = useState(false);
  const refreshToken = useRefreshToken();
  const dispatch = useDispatch();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [accordionStates, setAccordionStates] = useState({
    details: true,
    redeem: false,
    terms: false,
  });

  const formatDate = (dateString: string | number | Date) => {
    const date = new Date(dateString);
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    return date.toLocaleDateString('en-US', options);
  };

  const toggleAccordion = (accordionKey: string) => {
    setAccordionStates(prevState => ({
      ...prevState,
      [accordionKey]: !prevState[accordionKey],
    }));
  };

  const rotateAnimations = {
    details: new Animated.Value(accordionStates.details ? 1 : 0),
    redeem: new Animated.Value(accordionStates.redeem ? 1 : 0),
    terms: new Animated.Value(accordionStates.terms ? 1 : 0),
  };

  const rotateArrow = (accordionKey: string) => {
    return rotateAnimations[accordionKey].interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '180deg'],
    });
  };

  const handelRedeem = async () => {
    try {
      const payload = {
        token: token.access,
        id: couponDetails._id,
      };

      setLoading(true);
      const res = await dispatch(postScratchCardRedeem(payload));

      ToastAndroid.showWithGravityAndOffset(
        res.data.msg,
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );

      dispatch(getScratchCard(token));
      dispatch(walletBalance(token));
      dispatch(walletTransactionHistory(token));
      setLoading(false);

      navigation.navigate('Rewards');

      if (couponDetails?.card_type !== 'cashback') {
        Linking.openURL(couponDetails.target_url);
      }
    } catch (error) {
      setLoading(false);
      if (error.response && error.response.status === 401) {
        try {
          await refreshToken();
          await handelRedeem(); // Retry the handelRedeem function after token refresh
        } catch (refreshError) {
          ToastAndroid.showWithGravityAndOffset(
            'Something went wrong! please try again',
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
        }
      }
    }
  };


  return (
    <View
      style={
        darkMode === false
          ? OfferDetailsStyle.container
          : OfferDetailsStyle.containerDark
      }>
      {couponDetails.card_type == 'cashback' ? (
        <View style={OfferDetailsStyle.modalContainer}>
          <View style={OfferDetailsStyle.modalHeading}>
            <View style={OfferDetailsStyle.modalHeadingText}>
              <Icons
                name="arrow-left"
                color= {darkMode ? '#fff' : '#1e1e1e'}
                onPress={() => navigation.goBack()}
              />
            </View>
            <Image
              source={creditsBg}
              style={[
                OfferDetailsStyle.modalBg,
                {
                  opacity:
                    new Date(couponDetails.expiration_date) > new Date()
                      ? null
                      : 0.3,
                },
              ]}
            />
          </View>
          <View style={OfferDetailsStyle.modalBody}>
            {/* -------- Publisher Details ----------- */}
            <View style={OfferDetailsStyle.publisherDetails}>
              <View style={OfferDetailsStyle.publisherLogoContainer}>
                <Image
                  style={OfferDetailsStyle.publisherLogo}
                  source={expediChatLogo}
                />
              </View>
              <Text
                style={
                  darkMode == false
                    ? OfferDetailsStyle.publisherName
                    : OfferDetailsStyle.publisherNameDark
                }>
                SpeedyChat
              </Text>
            </View>

            {/* -------- Ad Heading ----------- */}
            <View style={OfferDetailsStyle.adHeadingContainer}>
              <Text
                style={
                  darkMode == false
                    ? OfferDetailsStyle.adHeading
                    : OfferDetailsStyle.adHeadingDark
                }>
                Congrats! You got {couponDetails.value} Credits
              </Text>
              <Text
                style={
                  new Date(couponDetails.expiration_date) > new Date()
                    ? [OfferDetailsStyle.expirationStatusActive, darkMode && {color:'#1e1e1e'}]
                    : [OfferDetailsStyle.expirationStatusExpired, darkMode && {color:'#1e1e1e'}]
                }>
                {new Date(couponDetails.expiration_date) > new Date()
                  ? 'Active'
                  : 'Expired'}
              </Text>
              <Text
                style={
                  darkMode == false
                    ? OfferDetailsStyle.expiryDateHeading
                    : OfferDetailsStyle.expiryDateHeadingDark
                }>
                Expiry Date
              </Text>
              <Text
                style={
                  darkMode == false
                    ? OfferDetailsStyle.expiryDate
                    : OfferDetailsStyle.expiryDateDark
                }>
                {formatDate(couponDetails.expiration_date)}
              </Text>
            </View>

            {/* ------------------ OFFER DETAILS ------------------ */}
            <View
              style={[
                OfferDetailsStyle.adDetailsContainer,
                { borderBottomWidth: 0 },
              ]}>
              <TouchableOpacity onPress={() => toggleAccordion('details')}>
                <View
                  style={
                    darkMode == false
                      ? OfferDetailsStyle.accordionHeading
                      : OfferDetailsStyle.accordionHeadingDark
                  }>
                  <Text
                    style={
                      darkMode == false
                        ? OfferDetailsStyle.accordionHeadingText
                        : OfferDetailsStyle.accordionHeadingTextDark
                    }>
                    Details
                  </Text>
                  <Animated.Text
                    style={
                      darkMode == false
                        ? { transform: [{ rotate: rotateArrow('details') }] }
                        : {
                          transform: [{ rotate: rotateArrow('details') }],
                          color: '#fff',
                        }
                    }>
                    ▼
                  </Animated.Text>
                </View>
              </TouchableOpacity>
              <Collapsible collapsed={!accordionStates.details}>
                <View style={OfferDetailsStyle.accordionContent}>
                  <Text
                    style={
                      darkMode == false
                        ? OfferDetailsStyle.accordionContentText
                        : OfferDetailsStyle.accordionContentTextDark
                    }>
                    Rewarded for making wallet topup.
                  </Text>
                </View>
              </Collapsible>
            </View>
          </View>
        </View>
      ) : (
        <ScrollView style={OfferDetailsStyle.modalContainer}>
          <View style={OfferDetailsStyle.modalHeading}>
            <View style={OfferDetailsStyle.modalHeadingText}>
              <Icons
                name="arrow-left"
                color="#ffffff"
                onPress={() => navigation.goBack()}
              />
            </View>
            <Image source={creditsBg} style={OfferDetailsStyle.modalBg} />
          </View>
          <View style={OfferDetailsStyle.modalBody}>
            {/* -------- Publisher Details ----------- */}
            <View style={OfferDetailsStyle.publisherDetails}>
              <View style={OfferDetailsStyle.publisherLogoContainer}>
                <Image
                  style={OfferDetailsStyle.publisherLogo}
                  source={{ uri: couponDetails.icon }}
                />
              </View>
              <Text
                style={
                  darkMode == false
                    ? OfferDetailsStyle.publisherName
                    : OfferDetailsStyle.publisherNameDark
                }>
                {couponDetails.company_name}
              </Text>
            </View>

            {/* -------- Ad Heading ----------- */}
            <View style={OfferDetailsStyle.adHeadingContainer}>
              <Text
                style={
                  darkMode == false
                    ? OfferDetailsStyle.adHeading
                    : OfferDetailsStyle.adHeadingDark
                }>
                {couponDetails.card_heading}
              </Text>
              <Text
                style={
                  darkMode == false
                    ? OfferDetailsStyle.adDesc
                    : OfferDetailsStyle.adDescDark
                }>
                {couponDetails.card_msg}
              </Text>
              <Text
                style={
                  new Date(couponDetails.expiration_date) > new Date()
                    ? OfferDetailsStyle.expirationStatusActive
                    : OfferDetailsStyle.expirationStatusExpired
                }>
                {new Date(couponDetails.expiration_date) > new Date()
                  ? 'Active'
                  : 'Expired'}
              </Text>
              <Text
                style={
                  darkMode == false
                    ? OfferDetailsStyle.expiryDateHeading
                    : OfferDetailsStyle.expiryDateHeadingDark
                }>
                Expiry Date
              </Text>
              <Text
                style={
                  darkMode == false
                    ? OfferDetailsStyle.expiryDate
                    : OfferDetailsStyle.expiryDateDark
                }>
                {formatDate(couponDetails.expiration_date)}
              </Text>
            </View>

            {/* ------------------ OFFER DETAILS ------------------ */}
            <View style={OfferDetailsStyle.adDetailsContainer}>
              <TouchableOpacity onPress={() => toggleAccordion('details')}>
                <View
                  style={
                    darkMode == false
                      ? OfferDetailsStyle.accordionHeading
                      : OfferDetailsStyle.accordionHeadingDark
                  }>
                  <Text
                    style={
                      darkMode == false
                        ? OfferDetailsStyle.accordionHeadingText
                        : OfferDetailsStyle.accordionHeadingTextDark
                    }>
                    Details
                  </Text>
                  <Animated.Text
                    style={
                      darkMode == false
                        ? { transform: [{ rotate: rotateArrow('details') }] }
                        : {
                          transform: [{ rotate: rotateArrow('details') }],
                          color: '#fff',
                        }
                    }>
                    ▼
                  </Animated.Text>
                </View>
              </TouchableOpacity>
              <Collapsible collapsed={!accordionStates.details}>
                {couponDetails?.card_details.items.map((item, index) => (
                  <View key={index} style={OfferDetailsStyle.accordionContent}>
                    <Text
                      style={
                        darkMode == false
                          ? { marginRight: 5, color: '#1e1e1e' }
                          : { marginRight: 5, color: '#fff' }
                      }>
                      •
                    </Text>
                    <Text
                      style={
                        darkMode == false
                          ? OfferDetailsStyle.accordionContentText
                          : OfferDetailsStyle.accordionContentTextDark
                      }>
                      {item}
                    </Text>
                  </View>
                ))}
              </Collapsible>
            </View>

            {/* ------------------ OFFER REDEEM ------------------ */}
            <View style={OfferDetailsStyle.adDetailsContainer}>
              <TouchableOpacity onPress={() => toggleAccordion('redeem')}>
                <View style={OfferDetailsStyle.accordionHeading}>
                  {/* <Text style={OfferDetailsStyle.accordionHeadingText}> */}
                  <Text style={
                    darkMode == false
                      ? OfferDetailsStyle.accordionHeadingText
                      : OfferDetailsStyle.accordionHeadingTextDark
                  }>
                    How to redeem
                  </Text>
                  <Animated.Text
                    style={
                      darkMode == false
                        ? { transform: [{ rotate: rotateArrow('details') }] }
                        : {
                          transform: [{ rotate: rotateArrow('details') }],
                          color: '#fff',
                        }
                    }>
                    ▼
                  </Animated.Text>
                </View>
              </TouchableOpacity>
              <Collapsible collapsed={!accordionStates.redeem}>
                {couponDetails?.how_to_redeem.items.map((item, index) => (
                  <View key={index} style={OfferDetailsStyle.accordionContent}>
                    <Text style={{ marginRight: 5, color: '#1e1e1e' }}>•</Text>
                    <Text
                      style={
                        darkMode == false
                          ? OfferDetailsStyle.accordionContentText
                          : OfferDetailsStyle.accordionContentTextDark
                      }>
                      {item}
                    </Text>
                  </View>
                ))}
              </Collapsible>
            </View>

            {/* ------------------ OFFER TNC ------------------ */}
            <View style={OfferDetailsStyle.adDetailsContainer}>
              <TouchableOpacity onPress={() => toggleAccordion('terms')}>
                <View style={OfferDetailsStyle.accordionHeading}>
                <Text style={
                    darkMode == false
                      ? OfferDetailsStyle.accordionHeadingText
                      : OfferDetailsStyle.accordionHeadingTextDark
                  }>Terms and conditions
                  </Text>
                  <Animated.Text
                    style={
                      darkMode == false
                        ? { transform: [{ rotate: rotateArrow('details') }] }
                        : {
                          transform: [{ rotate: rotateArrow('details') }],
                          color: '#fff',
                        }
                    }>
                    ▼
                  </Animated.Text>
                </View>
              </TouchableOpacity>
              <Collapsible collapsed={!accordionStates.terms}>
                {couponDetails?.terms_and_conditions.items.map(
                  (item: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | null | undefined, index: React.Key | null | undefined) => (
                    <View
                      key={index}
                      style={OfferDetailsStyle.accordionContent}>
                      <Text style={{ marginRight: 5, color: '#1e1e1e' }}>•</Text>
                      <Text
                        style={
                          darkMode == false
                            ? OfferDetailsStyle.accordionContentText
                            : OfferDetailsStyle.accordionContentTextDark
                        }>
                        {item}
                      </Text>
                    </View>
                  ),
                )}
              </Collapsible>
            </View>
          </View>
        </ScrollView>
      )}

      <View style={OfferDetailsStyle.modalFooter}>
        <Button
          text={
            couponDetails?.card_type === 'cashback'
              ? couponDetails?.status !== 'Redeemed'
                ? new Date(couponDetails.expiration_date) < new Date()
                  ? 'Coupon Expired'
                  : 'Claim Cashback'
                : 'Already Redeemed'
              : 'Redeem Now'
          }
          onPress={
            couponDetails?.status === 'Redeemed' ||
              new Date(couponDetails.expiration_date) < new Date()
              ? null
              : handelRedeem
          }
          disabled={couponDetails?.status === 'Redeemed'}
        />
      </View>
      {loading && <SpinnerCompo isVisible={loading} />}
    </View>
  );
};
