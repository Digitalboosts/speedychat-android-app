import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

// third party libraries
import { useSelector } from 'react-redux';
import { Image } from 'react-native-elements';
import { useNavigation } from '@react-navigation/native';

// internal imports
import { CouponStyle } from './Coupon.style';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
const creditsBg = require('../../../../../../assets/images/credits.jpg');
import { RootStackParamList } from '../../../../../navigations/BottomNavigation';

export default function Coupon({ data }: any) {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const { darkMode } = useSelector((store: any) => store.AppReducer);

  return (
    <TouchableOpacity
      style={[
        CouponStyle.backgroundView,
        { zIndex: data?.status === 'Scratched' ? 1 : 0 },
      ]}
      onPress={
        data?.card_type == 'null'
          ? null
          : () => navigation.navigate('OfferDetails', { couponDetails: data })
      }>
      <View style={{ zIndex: -1 }}>
        <Image
          source={creditsBg}
          style={[
            CouponStyle.backgroundViewImg,
            {
              opacity: new Date(data.expiration_date) > new Date() ? null : 0.3,
            },
          ]}
        />
      </View>
      <View style={CouponStyle.textBox}>
        {data.card_type == 'sponsored' ? (
          <>
            <Image source={{ uri: data.icon }} style={CouponStyle.companyLogo} />
            <Text style={CouponStyle.text1}>{data.card_heading}</Text>
            <Text style={CouponStyle.text2}>{data.card_msg.slice(0, 51)}</Text>
          </>
        ) : data.card_type == 'cashback' ? (
          <>
            <Text style={CouponStyle.text3}>{data.value}</Text>
            <Text style={CouponStyle.text4}>Credit Cashback</Text>
          </>
        ) : (
          <>
            <Text style={CouponStyle.text3}>Better luck next time</Text>
            <Text style={CouponStyle.text4}></Text>
          </>
        )}
      </View>
    </TouchableOpacity>
  );
}
