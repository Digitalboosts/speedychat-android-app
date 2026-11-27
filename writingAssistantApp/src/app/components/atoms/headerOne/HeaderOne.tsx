import { FunctionComponent } from 'react';
import { Text, View } from 'react-native';

// internal imports
import Icons from '../../icons/Icons';
import { IHeaderOne } from './Header.interface';
import { HeaderOneStyle } from './HeaderOne.style';
import { RootStackParamList } from '../../../interface/RootStackParamList.interface';

// third party libraries
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export const HeaderOne: FunctionComponent<IHeaderOne> = ({
  heading,
  description,
}) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { darkMode } = useSelector((store: any) => store.AppReducer);

  const handleBack = () => {
    navigation.goBack();
  };
  return (
    <View style={HeaderOneStyle.container}>
      <Text style={HeaderOneStyle.back} onPress={handleBack}>
        <Icons name="arrow-left" color={darkMode === false ? "#1e1e1e" : '#fff'} />
      </Text>
      <Text style={
        darkMode === false
          ? HeaderOneStyle.heading
          : HeaderOneStyle.headingDark
      }>{heading}</Text>
      <Text style={
        darkMode === false
          ? HeaderOneStyle.description
          : HeaderOneStyle.descriptionDark
      }>{description}</Text>
    </View>
  );
};
