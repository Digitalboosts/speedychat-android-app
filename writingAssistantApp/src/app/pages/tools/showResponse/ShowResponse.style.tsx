import { StyleSheet } from 'react-native';
import {
    responsiveHeight,
    responsiveWidth,
} from 'react-native-responsive-dimensions';

export const ShowResponseStyle = StyleSheet.create({
    container: {
        backgroundColor: '#ffffff',
        height: responsiveHeight(100),
    },
    heading: {
        height: responsiveHeight(8),
        justifyContent: 'center',
        paddingHorizontal: responsiveWidth(3),
        backgroundColor: '#42ccb4'
    },
    tableData1: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: responsiveHeight(1),
        paddingHorizontal: responsiveWidth(3),
        backgroundColor: 'rgba(66, 204, 180, 0.5)',
        borderRadius: responsiveWidth(2),
        elevation: 3,
    },

});
