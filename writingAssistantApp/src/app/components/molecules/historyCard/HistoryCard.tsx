import React, {  useState } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';

// internal imports
import Icons from '../../icons/Icons';
import { HistoryBoxStyle } from './HistoryCardStyle.style';
import { IHistoryCard } from './HistoryCard.interface';


export const HistoryCard = ({ _id, heading }: IHistoryCard) => {
  const [isDeleteVisible, setDeleteVisible] = useState(false);
  const swipeAnimation = new Animated.Value(0);

  const handleSwipe = () => {
    Animated.timing(swipeAnimation, {
      toValue: isDeleteVisible ? 0 : 1,
      duration: 300,
      useNativeDriver: false,
    }).start(() => {
      setDeleteVisible(!isDeleteVisible);
    });
  };


  return (
    <View style={HistoryBoxStyle.container}>
      <View>
        <View style={HistoryBoxStyle.historyBox}>
          <View style={HistoryBoxStyle.historyBoxContainer}>
            <View style={HistoryBoxStyle.historyBoxTop}>
              <Text style={HistoryBoxStyle.historyheading}>
                {heading}
              </Text>
            </View>
            <Text style={HistoryBoxStyle.historyheading}>
              {_id}
            </Text>
          </View>
          <Icons name="arrow-right" />
        </View>
      </View>
      <TouchableOpacity style={HistoryBoxStyle.box3} onPress={handleSwipe} />
    </View>
  );
};
