import React, { FunctionComponent } from 'react';
import { Text, TouchableOpacity, ImageBackground } from 'react-native';

// internal imports
import { ICategoryBox } from './CategoryBox.interface';
import { CategoryBoxStyle } from './CategoryBoxStyle.style';
const ripple = require('../../../../assets/images/moreToolsBoxBgImg.webp');

// third party libraries
import { useSelector } from 'react-redux';
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';

export const CategoryBox: FunctionComponent<ICategoryBox> = ({
  id,
  icon,
  heading,
  desc,
  customStyle,
  onPress,
}) => {

  const { darkMode } = useSelector((store: any) => store.AppReducer);

  return (
    <TouchableOpacity
      id={id}
      onPress={onPress}
      style={CategoryBoxStyle.mainContainer}
    >
      <ImageBackground
        style={[darkMode === false ? CategoryBoxStyle.container : CategoryBoxStyle.containerDark, customStyle?.container]}
        source={ripple}
        resizeMode="cover"
        imageStyle={{
          top: responsiveHeight(-0.2),
          left: responsiveWidth(5),
          right: 0,
          bottom: 0,
          width: responsiveWidth(24.3),
          height: responsiveHeight(11.6),
          borderTopRightRadius: 10,
        }}>
        <Text style={CategoryBoxStyle.icon}>{icon}</Text>
        <Text style={darkMode === false ? CategoryBoxStyle.heading : CategoryBoxStyle.headingDark}>{heading.slice(0, 31)}</Text>
        <Text style={darkMode === false ? CategoryBoxStyle.description : CategoryBoxStyle.descriptionDark}>{desc.slice(0, 69)}</Text>
      </ImageBackground>
    </TouchableOpacity>
  );
};
