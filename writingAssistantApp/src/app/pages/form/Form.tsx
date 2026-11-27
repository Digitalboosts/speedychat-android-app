import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

// third party libraries
import { useDispatch, useSelector } from 'react-redux';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';

// internal imports
import { FormStyle } from './Form.style';
import { resetFileReducer } from '../../redux/fileReducer/action';
import { HeaderTwo } from '../../components/atoms/headerTwo/HeaderTwo';
import { RootStackParamList } from '../../interface/RootStackParamList.interface';
import FormComponent from '../../components/molecules/formComponent/FormComponent';
import { useNavigation } from '@react-navigation/native';


type FormProps = NativeStackScreenProps<RootStackParamList, 'Form'>;

export default function Form({ route }: FormProps) {
  const { category, desc } = route.params;
  console.log("category:",category);
  const dispatch = useDispatch();
  const { darkMode } = useSelector((store: any) => store.AppReducer);

  const navigation =
  useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleOnpress = () => {
    dispatch(resetFileReducer());
  };

  const handleTopup = () => {
    navigation.navigate('TopUp', { previousScreen: 'Form',category: category, desc: desc });
  };
  return (
    <View
      style={darkMode === false ? FormStyle.container : FormStyle.containerDark}
    >
      <TouchableOpacity style={FormStyle.headerContainer}>
        <HeaderTwo
          heading={`${category.slice(0, 32)}`}
          onPress={handleOnpress}
        />
      </TouchableOpacity>
      <Text
        style={
          darkMode === false ? FormStyle.formDesc : FormStyle.formDescDark
        }>
        {desc}
      </Text>
      <View style={FormStyle.formContainer}>
        <FormComponent category={category} handleTopup={handleTopup}/>
      </View>
    </View>
  );
}
