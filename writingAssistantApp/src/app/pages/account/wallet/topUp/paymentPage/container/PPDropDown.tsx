import { Text, View } from "react-native";
import React from "react";
import DropDownPicker from 'react-native-dropdown-picker';
import { PaymentPageStyle } from "../paymentPage.style";

const PPDropDown = (props: any) => {    

    return (
        <View>
        <Text>{props.title}</Text>
          <DropDownPicker
            open={props.open}
            value={props.value}
            items={props.items}
            setOpen={props.setOpen}
            setValue={props.setValue}
            setItems={props.setItems}
            style={PaymentPageStyle.dropdown}
          />
        </View>
    )
}

export default PPDropDown;