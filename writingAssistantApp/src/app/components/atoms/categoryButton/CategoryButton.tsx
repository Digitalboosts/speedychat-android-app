import React, { useState } from 'react';
import { FunctionComponent } from 'react';
import { Pressable, Text } from 'react-native';

// internal imports 
import { CategoryButtonStyle } from './CategoryButtonStyle.style';
import { ICategoryButton } from './CategoryButton.interface';

// third party libraries
import { useSelector } from 'react-redux';

export const CategoryButton: FunctionComponent<ICategoryButton> = ({
  text,
  isActive,
  onPress,
  customStyle
}) => {
  const [buttonWidth, setButtonWidth] = useState(0);

  const { darkMode } = useSelector((store: any) => store.AppReducer);

  const handleLayout = (event: { nativeEvent: { layout: { width: any; }; }; }) => {
    const { width } = event.nativeEvent.layout;
    setButtonWidth(width);
  };
  return (
    <Pressable
      style={[
        CategoryButtonStyle.button,
        { backgroundColor: isActive ? darkMode === false ? '#42ccb4' : "#42ccb4" : darkMode === false ? 'white' : "#181A20" },
        customStyle?.button,
      ]}
      onPress={onPress}
      onLayout={handleLayout}>
      <Text
        style={[
          CategoryButtonStyle.text,
          { color: isActive ? darkMode === false ? 'white' : "#181A20" : '#42ccb4' },
        ]}>
        {text}
      </Text>
    </Pressable>
  );
};
