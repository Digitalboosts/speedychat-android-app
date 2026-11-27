import { FunctionComponent } from 'react';
import { Text, TextInput, View } from 'react-native';

// internal imports
import { IInputBox } from './InputBox.interface';
import { InputStyle } from './InputBox.style';
import Icons from '../../icons/Icons';

export const Input: FunctionComponent<IInputBox> = ({
  label,
  onChangeText,
  value,
  placeholder,
  keyboardType,
  secureTextEntry,
  icon,
  icon2,
}) => {
  return (
    <View style={InputStyle.container}>
      <Text style={InputStyle.labelText}>{label}</Text>

      <View style={InputStyle.input}>
        <TextInput
          onChangeText={onChangeText}
          value={value}
          placeholder={placeholder}
          keyboardType={keyboardType}
          autoCapitalize="none"
          secureTextEntry={secureTextEntry}
        />
        <Icons name={!true ? { icon } : { icon2 }} />
      </View>
    </View>
  );
};
