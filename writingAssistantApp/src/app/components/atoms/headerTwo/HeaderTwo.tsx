import { FunctionComponent } from 'react';
import { View } from 'react-native';
import { Text } from 'react-native-elements';
import { HeaderTwoStyle } from './HeaderTwo.style';
import { IHeaderTwo } from './HeaderTwo.interface';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import Icons from '../../icons/Icons';
import { useSelector } from 'react-redux';
import { RootStackParamList } from '../../../interface/RootStackParamList.interface';

export const HeaderTwo: FunctionComponent<IHeaderTwo> = ({
  heading,
  customStyle,
  iconColor,
  isHome,
  isTruncate,
}) => {
  const { darkMode } = useSelector((store: any) => store.AppReducer);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const handleBack = () => {
    navigation.goBack();
  };

  const handleBackToHome = () => {
    navigation.navigate('Home');
  };

  const truncateText = (text:any, charLimit:any) => {
    if (text.length > charLimit) {
      return text.slice(0, charLimit) + '...';
    }
    return text;
  };

  return (
    <View style={HeaderTwoStyle.container}>
      <View style={HeaderTwoStyle.containerLeft}>
        <Text onPress={handleBack}>
          {' '}
          <Icons
            name="arrow-left"
            color={darkMode === false ? iconColor : '#ffffff'}
          />
        </Text>
        <Text
          style={[
            darkMode === false
              ? HeaderTwoStyle.heading
              : HeaderTwoStyle.headingDark,
            customStyle?.heading,
          ]}>
          {isTruncate ? truncateText(heading, 15): heading}

          {/* {heading} */}
        </Text>
      </View>

      {isHome && (
        <Text onPress={handleBackToHome}>
          {' '}
          <Icons
            name="home"
            color={darkMode === false ? iconColor : '#ffffff'}
            size={18}
          />
        </Text>
      )}
    </View>
  );
};
