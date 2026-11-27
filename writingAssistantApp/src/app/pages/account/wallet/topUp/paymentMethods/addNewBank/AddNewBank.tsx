import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { HeaderTwo } from '../../../../../../components/atoms/headerTwo/HeaderTwo';
import { AddNewBankStyle } from './AddNewBank.style';

export default function AddNewBank() {

  return (
    <View style={AddNewBankStyle.container}>
      <View style={AddNewBankStyle.heading}>
        <HeaderTwo heading="Add New Card" />
      </View>
      <View>
       
      </View>

  
    </View>
  );
}
