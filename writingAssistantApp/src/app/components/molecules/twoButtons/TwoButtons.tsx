// internal imports
import { Button } from '../../atoms/button/Button';
import { ITwoButtons } from './TwoButtons.interface';
import { TwoButtonsStyle } from './TwoButtons.style';

// third party libraries
import { View } from 'react-native';
import { useSelector } from 'react-redux';

export const TwoButtons = ({
  text1,
  text2,
  onPress1,
  onPress2,
}: ITwoButtons) => {
  const { darkMode } = useSelector((store: any) => store.AppReducer);

  return (
    <View style={TwoButtonsStyle.container}>
      <Button
        customStyle={
          darkMode == false
            ? {
              primaryButton: TwoButtonsStyle.firstBtn,
              buttonText: TwoButtonsStyle.firstBtnText,
            }
            : {
              primaryButtonDark: TwoButtonsStyle.firstBtnDark,
              buttonTextDark: TwoButtonsStyle.firstBtnTextDark,
            }
        }
        text={text1}
        onPress={onPress1}
      />

      <Button
        customStyle={
          darkMode == false
            ? {
              primaryButton: TwoButtonsStyle.secondBtn,
              buttonText: TwoButtonsStyle.secondBtnText,
            }
            : {
              primaryButtonDark: TwoButtonsStyle.secondBtnDark,
              buttonTextDark: TwoButtonsStyle.secondBtnTextDark,
            }
        }
        text={text2}
        onPress={onPress2}
      />
    </View>
  );
};
