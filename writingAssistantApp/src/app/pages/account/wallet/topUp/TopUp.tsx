import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  ToastAndroid,
  TextInput,
  Alert,
  ScrollView,
  RefreshControl,
  Linking,
} from 'react-native';

// third party libraries
import { Image } from 'react-native-elements';
import { useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import { BlurView } from '@react-native-community/blur';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// internal imports
import { TopUpStyle } from './TopUp.Style';
import { HeaderTwo } from '../../../../components/atoms/headerTwo/HeaderTwo';
import { Button } from '../../../../components/atoms/button/Button';
import {
  adDetails,
  walletBalance,
  walletTransactionHistory,
} from '../../../../redux/authReducer/action';
import { RootStackParamList } from '../../../../navigations/BottomNavigation';
import { SpinnerCompo } from '../../../../components/molecules/spinnerCompo/SpinnerCompo';
import useRefreshToken from '../../../../components/atoms/handleRefreshToken/useRefreshToken';
import { Dispatch } from 'redux';
import useLogout from '../../../../hooks/useLogout';
import { Carousel } from '../../../../components/molecules/Carousel/Carousel';
import config from '../../../../../../config/index';
import ReactNativePhoneInput from 'react-native-phone-input';

interface PhoneInput {
  isValidNumber: () => boolean;
}

export default function TopUp() {
  const dispatch: Dispatch<any> = useDispatch();
  const phoneRef = React.useRef<PhoneInput>(null);
  const refreshToken = useRefreshToken();
  const { handleLogout } = useLogout();
  const { token, topupAd, user, allMessage } = useSelector(
    (store: any) => store.AuthReducer,
  );
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [phone, setPhone] = useState(user?.phone);
  const [indian, setIndian] = useState(phone ? phone.startsWith('+91') : true);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedAmount, setSelectedAmount] = useState(indian ? '100' : '5');
  const [phoneModalVisible, setPhoneModalVisible] = useState(!user?.phone);
  const [editableNumber, setEditableNumber] = useState(indian ? '100' : '5');
  const TopUp_Traget = allMessage.find(
    (tool: any) =>
      tool.tool_name === 'TopUp Extra Bonus Traget' && tool.status === 'active',
  ).price;
  const Most_Popular = allMessage.find(
    (tool: any) =>
      tool.tool_name === 'Most Popular' && tool.status === 'active',
  ).price;
  const dollarToCredit = allMessage.find(
    (tool: any) =>
      tool.tool_name === 'Dollar To Credits Conversion' &&
      tool.status === 'active',
  ).price;
  const extraDollar = allMessage.find(
    (tool: any) =>
      tool.tool_name === 'Extar Target for Dollar' && tool.status === 'active',
  ).price;
  const extraAbove = allMessage.find(
    (tool: any) =>
      tool.tool_name === `TopUp Extra Bonus Above_${TopUp_Traget}` &&
      tool.status === 'active',
  )?.price;
  const extraBelow = allMessage.find(
    (tool: any) =>
      tool.tool_name === `TopUp Extra Bonus Below_${TopUp_Traget}` &&
      tool.status === 'active',
  )?.price;

  console.log('allMessage:', allMessage);
  console.log('extraAbove:', extraAbove);
  console.log('TopUp_Traget:', TopUp_Traget);

  // const targetDollar = TopUp_Traget
  useEffect(() => {
    if (selectedAmount) {
      let updatedAmount = parseInt(selectedAmount); // Create a new variable to hold the modified amount

      if (indian) {
        // For Indian users
        if (updatedAmount >= TopUp_Traget) {
          updatedAmount = updatedAmount * (1 + extraAbove / 100); // Apply extraAbove percentage for amounts greater than or equal to 200
          console.log('Updated amount for Indian (>=200):', updatedAmount);
        }else if(updatedAmount < TopUp_Traget){
          updatedAmount = updatedAmount * (1 + extraBelow / 100); // Apply extraBelow percentage for amounts less than 200
        }
      } else {
        // For non-Indian users
        if (updatedAmount >= 25) {
          updatedAmount =
            updatedAmount * (1 + extraAbove / 100) * dollarToCredit; // Apply extraAbove percentage for amounts greater than or equal to 25
        } else {
          updatedAmount = updatedAmount * dollarToCredit; // Multiply by dollarToCredit for amounts less than 25
        }
      }

      setEditableNumber(updatedAmount.toString());
    }
  }, [selectedAmount]);

  const currencySymbol = indian ? '₹' : '$';

  console.log('selectedCountry:', selectedCountry);
  console.log('extraAbove:', extraAbove);
  console.log('TopUp_Traget:', TopUp_Traget);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const showToastWithGravityAndOffset = (message: any) => {
    ToastAndroid.showWithGravityAndOffset(
      message,
      ToastAndroid.LONG,
      ToastAndroid.BOTTOM,
      25,
      50,
    );
  };
  const handleNavigate = () => {
    if (isNaN(editableNumber) || editableNumber < 50) {
      ToastAndroid.showWithGravityAndOffset(
        'Minimum allowed amount is 50',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
      return;
    } else if (!phone) {
      showToastWithGravityAndOffset('Please provide your phone number');
      return;
    } else if (!phone && !phoneRef?.current?.isValidNumber()) {
      showToastWithGravityAndOffset('Please enter a valid phone number');
    } else {
      navigation.navigate('PaymentInformation', {
        amount: parseInt(selectedAmount),
        indian: indian,

      });
    }
  };

  useEffect(() => {
    dispatch(adDetails(token.access, 'india', 'topup_slider'));
  }, []);

  const decreaseNumber = () => {
    let newNumber;
    const selectedAmountInt = parseInt(selectedAmount);
    // If newNumber is 0, show a toast notification
    if (indian && selectedAmountInt <= 50) {
      ToastAndroid.show("You can't go below 50", ToastAndroid.SHORT);
      return;
    }
    if (!indian && selectedAmountInt <= 5) {
      ToastAndroid.show("You can't go below 5", ToastAndroid.SHORT);
      return;
    }

    // Decrease the selected amount by 5
    setSelectedAmount((selectedAmountInt - 5).toString());

    if (indian && selectedAmountInt < 200) {
      newNumber = Math.max(0, parseInt(editableNumber) - 5);
    } else if (indian && selectedAmountInt >= 200) {
      newNumber = Math.max(
        0,
        parseInt(editableNumber) - 5 * (extraAbove / 100),
      );
    } else if (!indian && selectedAmountInt >= 25) {
      newNumber = Math.max(
        0,
        parseInt(editableNumber) - 1 * dollarToCredit * (extraAbove / 100),
      );
    } else if (!indian && selectedAmountInt < 25) {
      newNumber = Math.max(0, parseInt(editableNumber) - 1 * dollarToCredit);
    }

    setEditableNumber(newNumber.toString());
  };

  const increaseNumber = () => {
    const currentAmount = parseInt(selectedAmount);

    if (currentAmount >= 100000) {
      ToastAndroid.showWithGravityAndOffset(
        'Maximum allowed amount is 100,000',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
      return; // Exit early if the maximum amount is reached
    }

    setSelectedAmount((currentAmount + 5).toString());

    let newNumber;

    if (indian && currentAmount < 200) {
      newNumber = Math.min(100000, parseInt(editableNumber) + 5);
    } else if (indian && currentAmount >= 200) {
      newNumber = Math.min(
        100000,
        parseInt(editableNumber) + 5 * (extraAbove / 100),
      );
    } else if (!indian && currentAmount >= 25) {
      newNumber = Math.min(
        100000,
        parseInt(editableNumber) + 1 * dollarToCredit * (extraAbove / 100),
      );
    } else if (!indian && currentAmount < 25) {
      newNumber = Math.min(
        100000,
        parseInt(editableNumber) + 1 * dollarToCredit,
      );
    }

    setEditableNumber(newNumber.toString());
  };


  const handleTopUpAmount = (amount: number) => {
    console.log('amount:', amount);

    // Set the selected amount as a string
    setSelectedAmount(amount.toString());

    let updatedAmount = amount; // Create a new variable to hold the modified amount

    if (indian) {
      // For Indian users
      if (amount >= extraAbove) {
        updatedAmount = amount * (1 + extraAbove / 100); // Apply `extraAbove` percentage bonus for amounts greater than the threshold
        console.log(
          `Updated amount for Indian (>=${extraAbove}):`,
          updatedAmount,
        );
      }
    } else {
      // For non-Indian users
      if (amount >= extraDollar) {
        updatedAmount = amount * (1 + extraAbove / 100) * dollarToCredit; // Multiply by `dollarToCredit` and apply `extraAbove` percentage bonus
      } else {
        updatedAmount = amount * dollarToCredit; // Multiply by `dollarToCredit` for amounts less than or equal to the threshold
      }
    }

    // Update the editable number
    setEditableNumber(updatedAmount.toString());
  };


  const topUpGrid = [
    [50, 100, 200],
    [300, 400, 500],
    [1000, 1500, 2000],
    [3000, 4000, 5000],
    [10000, 25000, 50000],
  ];
  const dollarGrid = [
    [5, 10, 15],
    [20, 25, 30],
    [35, 40, 45],
    [50, 60, 70],
    [80, 90, 100],
  ];


  const onRefresh = async () => {
    try {
      setRefreshing(true);
      await dispatch(walletBalance(token));
      await dispatch(walletTransactionHistory(token));
      setRefreshing(false);
    } catch (error: any) {
      if (error.response?.status === 401) {
        try {
          const newToken = await refreshToken();
          await dispatch(walletBalance(newToken));
          await dispatch(walletTransactionHistory(newToken));
        } catch (error) {
          handleLogout();
        }
      }
      setRefreshing(false);
    }
  };

  const handleCTA = (target_url: any) => {
    const cta_url = `${target_url}`;
    Linking.openURL(cta_url);
  };

  console.log('topupAddfs:', topupAd);
  const submitPhoneNumber = () => {
    if (!phoneRef?.current?.isValidNumber()) {
      ToastAndroid.showWithGravityAndOffset(
        'Please enter a valid phone number',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50,
      );
      return;
    }
    if (!indian) {
      // Assuming you want to set editableNumber to "5000" if indian is false
      setEditableNumber((5 * dollarToCredit).toString());
      setSelectedAmount((5).toString());
    }
    setPhoneModalVisible(false); // Close the modal
  };

  return (
    <View
      style={
        darkMode === false ? TopUpStyle.container : TopUpStyle.containerDark
      }>
      <View style={TopUpStyle.heading}>
        <HeaderTwo heading="Topup" />
      </View>
      {/* ------------- ADS CONTAINER -------------------------------- */}
      <View style={TopUpStyle.adContainer}>
        <Carousel adSlider={topupAd} handleCTA={handleCTA} />
      </View>

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        style={
          darkMode === false ? TopUpStyle.topUpCard : TopUpStyle.topUpCardDark
        }>
        <View style={TopUpStyle.topUpCardTop}>
          <TouchableOpacity onPress={decreaseNumber}>
            <Text
              style={
                darkMode === false
                  ? TopUpStyle.buttonText
                  : TopUpStyle.buttonTextDark
              }>
              -
            </Text>
          </TouchableOpacity>
          <View style={TopUpStyle.creditcontainer}>
            <Text
              style={[
                darkMode === false
                  ? TopUpStyle.numberText
                  : TopUpStyle.numberTextDark,
              ]}>
              {indian ? '₹' : '$'}
            </Text>
            <TextInput
              style={[
                darkMode === false
                  ? TopUpStyle.numberText
                  : TopUpStyle.numberTextDark,
              ]}
              value={Math.ceil(Number(selectedAmount)).toString()}
              onChangeText={text => {
                let number = parseInt(text);
                if (isNaN(number)) {
                  // Set default number based on nationality
                  number = indian ? 50 : 5;
                }

                // Enforce minimum value based on nationality
                if (indian && number < 50) {
                  number = 50;
                } else if (!indian && number < 5) {
                  number = 5;
                }

                setEditableNumber(number.toString());
                setSelectedAmount(number.toString());
              }}
              keyboardType="numeric"
            />
            <Text style={darkMode ? TopUpStyle.creditsTextDark : TopUpStyle.creditsText}>
              {`(${Math.floor(Number(editableNumber)).toString()} credits)`}
            </Text>
          </View>

          <TouchableOpacity onPress={increaseNumber}>
            <Text
              style={
                darkMode === false
                  ? TopUpStyle.buttonText
                  : TopUpStyle.buttonTextDark
              }>
              +
            </Text>
          </TouchableOpacity>
        </View>

        <View style={TopUpStyle.topUpGrid}>
          {(indian ? topUpGrid : dollarGrid).map((row, rowIndex) => (
            <View key={rowIndex} style={TopUpStyle.topUpRow}>
              {row.map((amount, colIndex) => {
                const isSelected = parseInt(selectedAmount) === amount;
                return (
                  <TouchableOpacity
                    key={colIndex}
                    style={[
                      darkMode === false
                        ? TopUpStyle.topUpAmountButton
                        : TopUpStyle.topUpAmountButtonDark,
                      isSelected && TopUpStyle.selected,
                      { position: 'relative' },
                    ]}
                    onPress={() => handleTopUpAmount(amount)}>
                    {(indian
                      ? amount === Most_Popular
                      : amount === extraDollar) && (
                        <Text style={darkMode ? TopUpStyle.mostPopularBadgeDark : TopUpStyle.mostPopularBadge}>
                          ★ Most Popular
                        </Text>
                      )}

                    <Text style={darkMode ? TopUpStyle.topUpAmountTextDark : TopUpStyle.topUpAmountText}>
                      {currencySymbol} {amount}
                    </Text>
                    {(indian
                      ? amount >= TopUp_Traget
                      : amount >= extraDollar) && (
                        <Text style={TopUpStyle.bonusText}>
                          {extraAbove}{extraAbove ? "% extra" : ""}
                        </Text>
                      )}
                    {(indian
                      ? amount < TopUp_Traget
                      : amount < extraDollar) && (
                        <Text style={TopUpStyle.bonusText}>
                          {extraBelow}{extraBelow ? "% extra" : ""}
                        </Text>
                      )}
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </View>
      </ScrollView>
      <View style={TopUpStyle.addBalance}>
        <Button
          customStyle={
            darkMode === false
              ? {
                primaryButton: TopUpStyle.firstBtn,
              }
              : {
                primaryButtonDark: TopUpStyle.firstBtnDark,
              }
          }
          text="Continue"
          onPress={handleNavigate}
          disabled={parseInt(editableNumber) <= 0}
        />
      </View>
      {/* MODAL */}

      <Modal
        animationType="slide"
        transparent={true}
        visible={phoneModalVisible}
        onRequestClose={() => {
          setPhoneModalVisible(false)
          navigation.goBack()
        }
        } // Handle modal close
      >
        <BlurView style={TopUpStyle.blurView} blurType="dark" blurAmount={4} />
        <View style={TopUpStyle.modalContainer}>
          <View style={TopUpStyle.modalContent}>
            <Text style={TopUpStyle.modalTitle}>Enter Phone Number</Text>
            <View style={TopUpStyle.input}>
              <ReactNativePhoneInput
                ref={phoneRef}
                style={TopUpStyle.phoneInput}
                textStyle={
                  darkMode === false
                    ? TopUpStyle.phoneInputText
                    : TopUpStyle.phoneInputTextDark
                }
                initialValue={phone}
                placeholder="Enter phone number"
                onChange={country => setSelectedCountry(country)}
                onChangePhoneNumber={phone => {
                  setPhone(phone);
                  setIndian(phone?.startsWith('+91'));
                }}
                initialCountry={'in'}
              />
            </View>
            {/* Cancel Button */}
            <View style={TopUpStyle.submitArea}>
              <Button
                customStyle={
                  darkMode === false
                    ? {
                      primaryButton: TopUpStyle.cancelBtn,
                      buttonText: TopUpStyle.cancelBtnText,
                    }
                    : {
                      primaryButtonDark: TopUpStyle.cancelBtnDark, // Define your dark mode cancel button style
                    }
                }
                text="Cancel"
                onPress={() => {
                  navigation.goBack();
                  setPhoneModalVisible(false);
                }}
              />
              <Button
                customStyle={
                  darkMode === false
                    ? {
                      primaryButton: TopUpStyle.firstBtnSubmit,
                    }
                    : {
                      primaryButtonDark: TopUpStyle.firstBtnSubmitDark,
                    }
                }
                text="Submit"
                // disabled={!phoneRef?.current?.isValidNumber()}
                onPress={() => submitPhoneNumber()}
              />
            </View>
          </View>
        </View>
      </Modal>

      {loading && <SpinnerCompo isVisible={loading} />}
    </View>
  );
}
