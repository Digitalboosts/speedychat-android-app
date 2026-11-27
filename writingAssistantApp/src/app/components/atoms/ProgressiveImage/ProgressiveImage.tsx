import React, { useState, useEffect } from 'react';
import { View, Animated } from 'react-native';

// internal imports
import { ProgressiveImageStyle } from './ProgressiveImage.style';

interface IProgressiveImage {
  defaultImageSource: any
  source: any
  style: any
}
const ProgressiveImage = ({ defaultImageSource, source, style, ...props }: IProgressiveImage) => {
  const [defaultImageAnimated] = useState(new Animated.Value(0));
  const [imageAnimated] = useState(new Animated.Value(0));

  useEffect(() => {
    handleDefaultImageLoad();
  }, []);

  const handleDefaultImageLoad = () => {
    Animated.timing(defaultImageAnimated, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const handleImageLoad = () => {
    Animated.timing(imageAnimated, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={ProgressiveImageStyle.container}>
      <Animated.Image
        {...props}
        source={defaultImageSource}
        style={[style, { opacity: defaultImageAnimated }]}
        onLoad={handleImageLoad}
        blurRadius={1}
      />
      <Animated.Image
        {...props}
        source={source}
        style={[style, { opacity: imageAnimated }, ProgressiveImageStyle.imageOverlay]}
        onLoad={handleImageLoad}
      />
    </View>
  );
};

export default ProgressiveImage;

