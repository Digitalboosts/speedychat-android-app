import { StyleSheet } from "react-native";
import { responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";

export const CarouselStyle = StyleSheet.create({
    image: {
        height: responsiveHeight(15),
        width: responsiveWidth(94),
        borderRadius: 15,
    },
    dot: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: responsiveHeight(-2)

    }
})