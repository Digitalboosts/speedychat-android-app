import { Text, Pressable } from "react-native";
import React from "react";
import { PaymentPageStyle } from "../paymentPage.style";

const PPButton = (props: any) => {    
    return (
        <Pressable style={PaymentPageStyle.button} onPress={props.onPress}>
            <Text style={PaymentPageStyle.buttonText}>{props.title}</Text>
        </Pressable>
    )
}

export default PPButton;