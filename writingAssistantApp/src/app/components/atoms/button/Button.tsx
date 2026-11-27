import {FunctionComponent} from 'react';

// third party libraries
import {useSelector} from 'react-redux';
import {ActivityIndicator, Text, TouchableOpacity, View} from 'react-native';

// internal imports
import Icons from '../../icons/Icons';
import {ButtonStyle} from './Button.style';
import {IButton} from './Button.interface';
import {responsiveHeight} from 'react-native-responsive-dimensions';

export const Button: FunctionComponent<IButton> = ({
  text,
  icon,
  iconColor = '#fff',
  onPress,
  customStyle,
  disabled,
  isLoading,
}) => {
  const {darkMode} = useSelector((store: any) => store.AppReducer);

  return (
    <View>
      <TouchableOpacity
        disabled={disabled}
        style={
          darkMode === false
            ? [ButtonStyle.primaryButton, customStyle?.primaryButton]
            : [ButtonStyle.primaryButtonDark, customStyle?.primaryButtonDark]
        }
        onPress={onPress}>
        {isLoading ? (
          <ActivityIndicator animating={isLoading} size="large" color="#fff" />
        ) : (
          <>
            <Icons name={icon} color={iconColor} size={16} />
            <Text
              style={
                darkMode === false
                  ? [ButtonStyle.buttonText, customStyle?.buttonText]
                  : [ButtonStyle.buttonTextDark, customStyle?.buttonTextDark]
              }>
              {text}
            </Text>
          </>
        )}
      </TouchableOpacity>
    </View>
  );
};
