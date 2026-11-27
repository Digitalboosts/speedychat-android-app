import {View, Text} from 'react-native';
import React, {FunctionComponent} from 'react';
import {useSelector} from 'react-redux';
import {DisclaimerTextStyle} from './DisclaimerTextStyle';
import {IDisclaimerText} from './DisclaimerText.interface';

export const DisclaimerText: FunctionComponent<IDisclaimerText> = ({color}) => {
  const {darkMode} = useSelector(store => store.AppReducer);

  return (
    <View>
      <Text
        style={[
          darkMode == false
            ? DisclaimerTextStyle.disclaimerText
            : DisclaimerTextStyle.disclaimerTextDark,
          {color: darkMode === false ? color : '#ffffff'},
        ]}>
        SpeedyChat can make mistakes. Consider checking important information.
      </Text>
    </View>
  );
};

export default DisclaimerText;
