import React, {useRef, useState} from 'react';
import {
  Animated,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
} from 'react-native';
import {PaymentMethodStyle} from './PaymentMethods.style';
import {HeaderTwo} from '../../../../../components/atoms/headerTwo/HeaderTwo';
import {Text} from 'react-native-elements';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../../../interface/RootStackParamList.interface';

const cards = require('../../../../../../assets/images/cards.png');

const addedPaymentMethods = [
  {
    type: 'cards',
    details: [
      {
        id: 1,
        name: 'Kotak Visa Card',
        cardNumber: '********5134',
        photo:
          'https://purepng.com/public/uploads/large/purepng.com-visa-logologobrand-logoiconslogos-251519938794uqvcz.png',
      },
      {
        id: 2,
        name: 'Kotak Visa Card',
        cardNumber: '********5134',
        photo:
          'https://purepng.com/public/uploads/large/purepng.com-visa-logologobrand-logoiconslogos-251519938794uqvcz.png',
      },
    ],
  },
  {
    type: 'upi',
    details: [
      {
        id: 1,
        upi: 'strio@ybl',
        photo:
          'https://purepng.com/public/uploads/large/purepng.com-visa-logologobrand-logoiconslogos-251519938794uqvcz.png',
      },
    ],
  },
  // {
  //   type: 'wallet',
  //   details: [
  //     {
  //       id: 1,
  //       name: 'Paytm',
  //       balance: '₹75.00',
  //       photo:
  //         'https://purepng.com/public/uploads/large/purepng.com-visa-logologobrand-logoiconslogos-251519938794uqvcz.png',
  //     },
  //   ],
  // },
  {
    type: 'netbanking',
    details: [
      {
        id: 1,
        bank: 'State Bank of India',
        photo:
          'https://purepng.com/public/uploads/large/purepng.com-visa-logologobrand-logoiconslogos-251519938794uqvcz.png',
      },
      {
        id: 2,
        bank: 'IDFC',
        photo:
          'https://purepng.com/public/uploads/large/purepng.com-visa-logologobrand-logoiconslogos-251519938794uqvcz.png',
      },
    ],
  },
];

export default function PaymentMethods({route}) {
  const amount = route.params.amount;
  const cardList = addedPaymentMethods.filter(list => list.type == 'cards');
  const upiList = addedPaymentMethods.filter(list => list.type == 'upi');
  const walletList = addedPaymentMethods.filter(list => list.type == 'wallet');
  const netbankingList = addedPaymentMethods.filter(
    list => list.type == 'netbanking',
  );

  const [expandedUpi, setExpandedUpi] = useState(false);
  const [expandedWallet, setExpandedWallet] = useState(false);

  const animationUpi = useRef(new Animated.Value(0)).current;
  const animationWallet = useRef(new Animated.Value(0)).current;
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const toggleExpand = (expanded, setExpanded, animation) => {
    if (expanded) {
      Animated.timing(animation, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(animation, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
    setExpanded(!expanded);
  };

  const inputHeightUpi = animationUpi.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 145],
  });

  // const inputHeightWallet = animationWallet.interpolate({
  //   inputRange: [0, 1],
  //   outputRange: [0, 145],
  // });

  const renderExpandableSection = (
    title,
    secondarytext,
    imageSource,
    expanded,
    setExpanded,
    animation,
    inputHeight,
    inputPlaceholder,
    text,
    buttonText,
    ctaBtnText,
  ) => (
    <>
      <View style={PaymentMethodStyle.paymentMethodCardBoxCompo}>
        <View style={PaymentMethodStyle.paymentMethodCardBoxLeft}>
          <View style={PaymentMethodStyle.imageBox}>
            <Image style={PaymentMethodStyle.image} source={imageSource} />
          </View>
          <View>
            <Text style={PaymentMethodStyle.primaryText}>{title}</Text>
            <Text style={PaymentMethodStyle.secondaryText}>
              {secondarytext}
            </Text>
          </View>
        </View>
        <TouchableOpacity
          style={PaymentMethodStyle.paymentMethodCardBoxRight}
          onPress={() => toggleExpand(expanded, setExpanded, animation)}>
          <Text style={PaymentMethodStyle.actionBtnText}>{ctaBtnText}</Text>
        </TouchableOpacity>
      </View>
      <Animated.View
        style={[PaymentMethodStyle.expandableBox, {height: inputHeight}]}>
        {expanded && (
          <>
            <TextInput
              style={PaymentMethodStyle.input}
              placeholder={inputPlaceholder}
            />
            <Text style={PaymentMethodStyle.expandableText}>{text}</Text>
            <TouchableOpacity style={PaymentMethodStyle.addButton}>
              <Text style={PaymentMethodStyle.addButtonText}>{buttonText}</Text>
            </TouchableOpacity>
          </>
        )}
      </Animated.View>
    </>
  );

  // NAVIGATIONS

  const handleCard = () => {
    navigation.navigate('AddNewCard');
  };

  const handleNetbanking = () => {
    navigation.navigate('AddNewCard');
  };

  return (
    <ScrollView style={PaymentMethodStyle.container}>
      <View style={PaymentMethodStyle.heading}>
        <HeaderTwo heading={`Bill total: ₹${amount}`} />
      </View>

      <View style={PaymentMethodStyle.paymentMethods}>
        {/* --------- CARDS ------------------------------------------------------------- */}
        <View>
          <Text style={PaymentMethodStyle.paymentMethodType}>CARDS</Text>
          <View style={PaymentMethodStyle.paymentMethodCardBox}>
            {cardList[0].details.map(({name, cardNumber, photo}) => (
              <View
                style={PaymentMethodStyle.paymentMethodCardBoxCompo}
                key={name}>
                <View style={PaymentMethodStyle.paymentMethodCardBoxLeft}>
                  <View style={PaymentMethodStyle.imageBox}>
                    <Image
                      style={PaymentMethodStyle.image}
                      source={{uri: photo}}
                    />
                  </View>
                  <View>
                    <Text style={PaymentMethodStyle.primaryText}>{name}</Text>
                    <Text style={PaymentMethodStyle.secondaryText}>
                      {cardNumber}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={PaymentMethodStyle.paymentMethodCardBoxRight}>
                  <Text style={PaymentMethodStyle.actionBtnText}>DELETE</Text>
                </TouchableOpacity>
              </View>
            ))}
            <View style={PaymentMethodStyle.paymentMethodCardBoxCompo}>
              <View style={PaymentMethodStyle.paymentMethodCardBoxLeft}>
                <View style={PaymentMethodStyle.imageBox}>
                  <Image style={PaymentMethodStyle.image} source={cards} />
                </View>
                <Text style={PaymentMethodStyle.primaryText}>
                  Add credit or debit cards
                </Text>
              </View>
              <TouchableOpacity
                style={PaymentMethodStyle.paymentMethodCardBoxRight}>
                <Text
                  style={PaymentMethodStyle.actionBtnText}
                  onPress={handleCard}>
                  ADD
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* --------- UPI --------------------------------------------------------- */}
        <View>
          <Text style={PaymentMethodStyle.paymentMethodType}>UPI</Text>
          <View style={PaymentMethodStyle.paymentMethodCardBox}>
            {upiList[0].details.map(({upi}) => (
              <View
                style={PaymentMethodStyle.paymentMethodCardBoxCompo}
                key={upi}>
                <View style={PaymentMethodStyle.paymentMethodCardBoxLeft}>
                  <View style={PaymentMethodStyle.imageBox}>
                    <Image
                      style={PaymentMethodStyle.image}
                      source={{
                        uri: 'https://purepng.com/public/uploads/large/purepng.com-visa-logologobrand-logoiconslogos-251519938794uqvcz.png',
                      }}
                    />
                  </View>
                  <View>
                    <Text style={PaymentMethodStyle.primaryText}>{upi}</Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={PaymentMethodStyle.paymentMethodCardBoxRight}>
                  <Text style={PaymentMethodStyle.actionBtnText}>DELETE</Text>
                </TouchableOpacity>
              </View>
            ))}
            {renderExpandableSection(
              'Add new UPI ID',
              '',
              cards,
              expandedUpi,
              setExpandedUpi,
              animationUpi,
              inputHeightUpi,
              'Enter UPI ID',
              'Your UPI ID will be encrypted and is 100% safe with us',
              'ADD UPI ID',
              'ADD',
            )}
          </View>
        </View>

        {/* --------- WALLETS --------------------------------------------------------- */}
{/* 
        {walletList[0].details.map(({balance}) => (
          <View>
            <Text style={PaymentMethodStyle.paymentMethodType}>WALLETS</Text>
            <View style={PaymentMethodStyle.paymentMethodCardBox}>
              <View style={PaymentMethodStyle.paymentMethodCardBoxCompo}>
                <View style={PaymentMethodStyle.paymentMethodCardBoxLeft}>
                  <View style={PaymentMethodStyle.imageBox}>
                    <Image style={PaymentMethodStyle.image} source={cards} />
                  </View>
                  <View>
                    <Text style={PaymentMethodStyle.primaryText}>
                      Amazon Pay Balance
                    </Text>
                    {
                      <Text style={PaymentMethodStyle.secondaryText}>
                        {walletList[0].details.some(
                          card => card.name === 'Amazon Pay Balance',
                        )
                          ? `Balance:${balance}`
                          : 'Link your Amazon Pay Balance wallet'}
                      </Text>
                    }
                  </View>
                </View>
                <TouchableOpacity
                  style={PaymentMethodStyle.paymentMethodCardBoxRight}
                  onPress={() => console.log('Clicked')}>
                  <Text style={PaymentMethodStyle.actionBtnText}>LINK</Text>
                </TouchableOpacity>
              </View>
              {renderExpandableSection(
                'Paytm',
                walletList[0].details.some(card => card.name === 'Paytm')
                  ? `Balance:${balance}`
                  : 'Link your Paytm wallet',
                cards,
                expandedWallet,
                setExpandedWallet,
                animationWallet,
                inputHeightWallet,
                'Enter Wallet Details',
                'If you dont have Paytm wallet, it will be created.',
                'Link wallet',
                'LINK',
              )}

              {renderExpandableSection(
                'Phonepe',
                walletList[0].details.some(card => card.name === '{Phonepe')
                  ? `Balance:${balance}`
                  : 'Link your PhonePe wallet',
                cards,
                expandedWallet,
                setExpandedWallet,
                animationWallet,
                inputHeightWallet,
                'Enter Wallet Details',
                'If you dont have Phonepe wallet, it will be created.',
                'Link wallet',
                'LINK',
              )}
            </View>
          </View>
        ))} */}

        {/* --------- INB --------------------------------------------------------- */}
        <View>
          <Text style={PaymentMethodStyle.paymentMethodType}>NETBANKING</Text>
          <View style={PaymentMethodStyle.paymentMethodCardBox}>
            {netbankingList[0].details.map(({bank}) => (
              <View
                style={PaymentMethodStyle.paymentMethodCardBoxCompo}
                key={bank}>
                <View style={PaymentMethodStyle.paymentMethodCardBoxLeft}>
                  <View style={PaymentMethodStyle.imageBox}>
                    <Image style={PaymentMethodStyle.image} source={cards} />
                  </View>
                  <View>
                    <Text style={PaymentMethodStyle.primaryText}>{bank}</Text>
                    <Text style={PaymentMethodStyle.secondaryText}>{bank}</Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={PaymentMethodStyle.paymentMethodCardBoxRight}>
                  <Text style={PaymentMethodStyle.actionBtnText}>DELETE</Text>
                </TouchableOpacity>
              </View>
            ))}
            <View style={PaymentMethodStyle.paymentMethodCardBoxCompo}>
              <View style={PaymentMethodStyle.paymentMethodCardBoxLeft}>
                <View style={PaymentMethodStyle.imageBox}>
                  <Image style={PaymentMethodStyle.image} source={cards} />
                </View>
                <Text style={PaymentMethodStyle.primaryText}>Netbanking</Text>
              </View>
              <TouchableOpacity
                style={PaymentMethodStyle.paymentMethodCardBoxRight}
                onPress={handleNetbanking}>
                <Text style={PaymentMethodStyle.actionBtnText}>ADD</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
