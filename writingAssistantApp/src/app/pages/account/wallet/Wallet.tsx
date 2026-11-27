import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  Modal,
} from 'react-native';

// third party libraries
import {useDispatch, useSelector} from 'react-redux';
import {
  useNavigation,
  useNavigationState,
  useRoute,
} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

// internal imports
import {WalletStyle} from './Wallet.Style';
import Icons from '../../../components/icons/Icons';
import {HeaderTwo} from '../../../components/atoms/headerTwo/HeaderTwo';
import {
  getScratchCard,
  walletBalance,
  walletTransactionHistory,
} from '../../../redux/authReducer/action';
import useRefreshToken from '../../../components/atoms/handleRefreshToken/useRefreshToken';
import {RootStackParamList} from '../../../interface/RootStackParamList.interface';
import {Dispatch} from 'redux';
import useLogout from '../../../hooks/useLogout';
import usePhonePe from '../../../hooks/usePhonePe';
import dynamicLinks from '@react-native-firebase/dynamic-links';
// import { Button } from 'react-native-elements';
import {ButtonStyle} from '../../../components/atoms/button/Button.style';
import {Button} from '../../../components/atoms/button/Button';

// interface
interface ITabPage {
  title: string;
  isSelected: boolean;
  onPress: () => void;
}
const TabPage = ({title, isSelected, onPress}: ITabPage) => {
  const {darkMode} = useSelector((store: any) => store.AppReducer);

  return (
    <TouchableOpacity
      style={
        isSelected
          ? darkMode === false
            ? WalletStyle.tabPageSelected
            : WalletStyle.tabPageSelectedDark
          : darkMode === false
          ? WalletStyle.tabPage
          : WalletStyle.tabPageDark
      }
      onPress={onPress}>
      <Text
        style={
          darkMode === false
            ? {color: isSelected ? '#42ccb4' : '#1e1e1e'}
            : {color: isSelected ? '#42ccb4' : '#fff'}
        }>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export const Wallet = () => {
  const route = useRoute();
  const navigationState = useNavigationState(state => state);
  // const { paymentSuccess, creditsAdded, cashbackCredits, couponReceived } = route.params || {};
  const [paymentModal, setPaymentModal] = useState(false);
  const previousScreen = route?.params?.previousScreen;
  const paymentResponse = route?.params?.response;

  const dispatch: Dispatch<any> = useDispatch();
  const refreshToken = useRefreshToken();
  const {handleLogout} = useLogout();

  const [selectedTab, setSelectedTab] = useState('CreditAdded');
  const [refreshing, setRefreshing] = useState(false);

  const {account, token, transactionHistory, scratchCards} = useSelector(
    (store: any) => store.AuthReducer,
  );

  useEffect(() => {
    console.log('Previous Screen:', previousScreen);
    console.log('paymentResponse:', paymentResponse);

    if (previousScreen === 'topup') {
      console.log('Navigated from TopUp screen');
      setPaymentModal(true);
    }
  }, [route]);

  // console.log('route:', route?.params?.previousScreen);
  console.log('paymentModal:', paymentModal);
  console.log('navigationState:', navigationState);
  const {darkMode} = useSelector((store: any) => store.AppReducer);
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  // const generateLink = async (screenName = 'Wallet') => {
  //   try {
  //     const link = await dynamicLinks().buildShortLink({
  //       link: `https://speedychat.page.link/N8fh?screenName=${screenName}`,
  //       domainUriPrefix: 'https://speedychat.page.link',
  //       android: {
  //         packageName: 'com.writingassistantapp',
  //       },
  //       dynamicLinks.ShortLinkType.DEFAULT,
  //     );
  //     console.log('Generated link:', link);
  //     // setRefreal(link)
  //     return link;
  //   } catch (error) {
  //     console.log('Generating Link Error:', error);
  //     throw error;
  //   }
  // };

  useEffect(() => {
    // const link = generateLink()
    // console.log("link:",link)
    dispatch(getScratchCard(token));
    const fetchData = async () => {
      try {
        await Promise.all([
          dispatch(getScratchCard(token)),
          dispatch(walletBalance(token)),
          dispatch(walletTransactionHistory(token)),
        ]);
      } catch (error: any) {
        if (error.response.status == 401) {
          try {
            const newToken = await refreshToken();
            dispatch(walletBalance(newToken));
            dispatch(walletTransactionHistory(newToken));
            dispatch(getScratchCard(newToken));
          } catch (error) {
            handleLogout();
          }
        } else {
        }
      }
    };

    fetchData();
  }, []);

  const onRefresh = async () => {
    try {
      setRefreshing(true);
      dispatch(walletBalance(token)),
        dispatch(walletTransactionHistory(token)),
        setRefreshing(false);
    } catch (error: any) {
      if (error.response.status == 401) {
        try {
          const newToken = await refreshToken();
          dispatch(walletBalance(newToken));
          dispatch(walletTransactionHistory(newToken));
          dispatch(getScratchCard(newToken));
        } catch (error) {
          handleLogout();
        }
      }
      setRefreshing(false);
    }
  };

  const handleAddCredit = () => {
    // usePhonePe()
    navigation.navigate('TopUp', {previousScreen: 'Wallet'});
  };

  return (
    <View
      style={
        darkMode === false ? WalletStyle.container : WalletStyle.containerDark
      }>
      {/* ------------- HEADER -------------------------------- */}
      <View style={WalletStyle.heading}>
        <HeaderTwo heading="Wallet" />
      </View>

      {/* ------------- WALLET -------------------------------- */}
      <View style={WalletStyle.mainContainer}>
        <LinearGradient
          colors={
            darkMode === false ? ['#42ccb4', '#40dec1'] : ['#365450', '#365440']
          }
          style={WalletStyle.walletContainer}>
          <View style={WalletStyle.walletBalanceShow}>
            <View style={{alignItems: 'center'}}>
              <Text style={WalletStyle.walletHeading}>Your Credits</Text>
              <Text style={WalletStyle.credit}>{account}</Text>
            </View>
          </View>
          <TouchableOpacity
            onPress={handleAddCredit}
            style={WalletStyle.walletAction}>
            <Text style={WalletStyle.addMoney}>Add Credits</Text>
            <Icons name="arrow-right" color="#ffffff" />
          </TouchableOpacity>
        </LinearGradient>

        <LinearGradient
          colors={
            darkMode === false ? ['#0068B1', '#0195FF'] : ['#0195FF', '#0195FF']
          }
          style={WalletStyle.rewardContainer}>
          <View style={WalletStyle.walletBalanceShow}>
            <View style={{alignItems: 'center'}}>
              <Text style={WalletStyle.walletHeading}>Total Rewards</Text>
              <Text style={WalletStyle.credit}>
                {scratchCards !== 'No cards found for the specified criteria'
                  ? scratchCards
                      .reduce((totalValue, card) => {
                        if (card.status === 'Redeemed') {
                          return totalValue + parseFloat(card.value);
                        } else {
                          return totalValue;
                        }
                      }, 0)
                      .toFixed(2) // Assuming you want to fix the decimal places to 2
                  : '0'}{' '}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('Rewards')}
            style={WalletStyle.walletAction}>
            <Text style={WalletStyle.addMoney}>Check Rewards</Text>
            <Icons name="arrow-right" color="#ffffff" />
          </TouchableOpacity>
        </LinearGradient>
      </View>

      {/* Tab Bar */}
      <View style={WalletStyle.tabContainer}>
        <TabPage
          title="Credits Added"
          isSelected={selectedTab === 'CreditAdded'}
          onPress={() => setSelectedTab('CreditAdded')}
        />
        <TabPage
          title="Credits Spent"
          isSelected={selectedTab === 'CreditSpent'}
          onPress={() => setSelectedTab('CreditSpent')}
        />
      </View>
      {/* ------------- TRANSACTION TAB -------------------------------- */}

      <View>
        {selectedTab === 'CreditAdded' ? (
          <ScrollView
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            style={WalletStyle.transcationContainer}>
            {transactionHistory
              ?.filter(
                transaction =>
                  transaction.transaction_type == 'add balace' ||
                  transaction.transaction_type == 'credited to' ||
                  transaction.transaction_type == 'credited',
              )
              ?.map((transaction, index) => (
                <View
                  key={index}
                  style={
                    darkMode === false
                      ? WalletStyle.transactionCard
                      : WalletStyle.transactionCardDark
                  }>
                  <View style={WalletStyle.transactionCardLeft}>
                    <Text
                      style={
                        darkMode === false
                          ? WalletStyle.transactionCardLeftParticular
                          : WalletStyle.transactionCardLeftParticularDark
                      }>
                      {transaction.reason}
                    </Text>
                    <Text
                      style={
                        darkMode === false
                          ? WalletStyle.timeStamp
                          : WalletStyle.timeStampDark
                      }>
                      {transaction.timestamp}
                    </Text>
                  </View>
                  <View style={WalletStyle.transactionCardRight}>
                    <View>
                      <Text
                        style={{
                          color:
                            transaction.transaction_type == 'Debited from'
                              ? 'red'
                              : '#42ccb4',
                          width: responsiveWidth(20),
                          textAlign: 'right',
                          fontSize: responsiveFontSize(1.5),
                        }}>
                        {'+'} {transaction?.amount}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
          </ScrollView>
        ) : (
          <ScrollView
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            style={WalletStyle.transcationContainer}>
            {transactionHistory
              ?.filter(
                transaction => transaction.transaction_type == 'Debited from',
              )
              ?.map((transaction, index) => (
                <View
                  key={index}
                  style={
                    darkMode === false
                      ? WalletStyle.transactionCard
                      : WalletStyle.transactionCardDark
                  }>
                  <View style={WalletStyle.transactionCardLeft}>
                    <Text
                      style={
                        darkMode === false
                          ? WalletStyle.transactionCardLeftParticular
                          : WalletStyle.transactionCardLeftParticularDark
                      }>
                      {transaction.reason}
                    </Text>
                    <Text
                      style={
                        darkMode === false
                          ? WalletStyle.timeStamp
                          : WalletStyle.timeStampDark
                      }>
                      {transaction.timestamp}
                    </Text>
                  </View>
                  <View style={WalletStyle.transactionCardRight}>
                    <View>
                      <Text
                        style={{
                          color:
                            transaction.transaction_type == 'Debited from'
                              ? 'red'
                              : '#42ccb4',
                          width: responsiveWidth(20),
                          textAlign: 'right',
                          fontSize: responsiveFontSize(1.5),
                        }}>
                        {transaction?.amount}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
          </ScrollView>
        )}
      </View>
      <Modal
        visible={paymentModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setPaymentModal(false)}>
        <View style={WalletStyle.modalContainer}>
          <View style={WalletStyle.modalContent}>
            <View
              style={{
                alignItems: 'center',
                backgroundColor: '#42ccb4',
                padding: 10,
                borderRadius: 50,
                width: 50,
                height: 50,
                alignSelf: 'center',
                justifyContent: 'center',
                marginBottom: 10,
              }}>
              <Text style={{color: 'white', fontSize: responsiveFontSize(2.4)}}>
                ✔
              </Text>
            </View>
            <Text style={WalletStyle.modalTitle}>Payment Successful!</Text>

            {/* Display recharge amount */}
            <Text style={WalletStyle.modalText}>
              Recharge Amount: ₹
              {paymentResponse?.data?.reacharge_amount || 'N/A'}
            </Text>

            {/* Display credits added */}
            <Text style={WalletStyle.modalText}>
              Credits Added: {paymentResponse?.data?.credit_topup || 'N/A'}
            </Text>

            {/* Display cashback/credit earned */}
            <Text style={WalletStyle.modalText}>
              Cashback Credits: {paymentResponse?.data?.credit_earned || 'N/A'}
            </Text>

            {/* Display transaction ID */}
            <Text style={WalletStyle.modalText}>
              Transaction ID: {paymentResponse?.data?.transaction_id || 'N/A'}
            </Text>

            {/* Display scratch card status */}
            {paymentResponse?.data?.scratch_card && (
              <Text
                style={[
                  WalletStyle.modalText,
                  {color: '#42ccb4', textAlign: 'center'},
                ]}>
                {paymentResponse?.data?.scratch_card
                  ? 'Congratulations! You received one scratch card.'
                  : ''}
              </Text>
            )}

            <Button
              text="Close"
              onPress={() => setPaymentModal(false)}
              customStyle={{
                primaryButton: darkMode
                  ? WalletStyle.firstBtnDark
                  : WalletStyle.firstBtn,
                primaryButtonDark: WalletStyle.firstBtnDark,

                buttonText: darkMode
                  ? WalletStyle.firstBtnTextDark
                  : WalletStyle.firstBtnText,
              }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};
