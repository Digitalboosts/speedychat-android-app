import { View } from 'react-native';
import React, { useState } from 'react';

// third party libraries
import Spinner from 'react-native-spinkit';

// internal imports
import { SpinnerCompoStyle } from './SpinnerCompo.style';

export const SpinnerCompo = ({ isVisible }: any) => {
  const [close, setClose] = useState(isVisible);

  return (
    <View
      style={
        close == false ? { display: 'none' } : SpinnerCompoStyle.spinnerContainer
      }>
      <Spinner isVisible={close} size={50} type="Bounce" color="#42CCB4" />
    </View>
  );
};
