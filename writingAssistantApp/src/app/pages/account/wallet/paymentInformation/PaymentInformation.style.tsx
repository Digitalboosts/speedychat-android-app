import { color } from "react-native-elements/dist/helpers";
import { responsiveFontSize, responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";

export const PaymentInformationStyle = {
    heading: {
        height: responsiveHeight(8),
        justifyContent: 'center',
    },
    container: {
        paddingHorizontal: responsiveWidth(3),
        flex: 1

    },
    containerBox: {
    },
    textPaymentBox: {
        elevation: 2,
        borderRadius: 10,
        backgroundColor: '#fff',
        paddingHorizontal: responsiveWidth(3),
        paddingVertical: responsiveWidth(3),
    },
    textPayment: {
        fontSize: responsiveFontSize(1.8),
        fontWeight: 'bold',
    },
    amountBox: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: responsiveHeight(1.5),
    },
    text: {
        color: '#1e1e1e',
    },
    textBold: {
        fontWeight: 'bold',
    },
    checkBox: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: responsiveHeight(1.5),
    },
    gstContainer: {
        marginTop: responsiveHeight(2),
        backgroundColor: '#fff',
        elevation: 2,
        borderRadius: 10,
        padding: responsiveWidth(3),
    },
    buttonContainer: {
        justifyContent: 'center',
        paddingVertical: responsiveHeight(2),
    },
    inputBox: {
        width: responsiveWidth(85),
    },
    input: {
        borderBottomColor: '#42ccb4',
        fontSize: 17,
        fontWeight: '600',
        borderBottomWidth: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    couponSection: {
        backgroundColor: '#fff',
        padding: responsiveWidth(1),
        paddingRight: responsiveWidth(5),
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 10,
        borderRadius: 10,
    },
    couponInput: {
        flex: 1,
        borderWidth: 0, // No border
        padding: 10,
        borderRadius: 5,
        marginRight: 10,
    },
    
    applyButton: {
        color: '#42ccb4',
        fontWeight: 'bold',
    },
    discountText: {
        color: 'green',
        marginTop: 5,
        fontWeight: 'bold',
    },
    couponText:{
        paddingLeft: responsiveWidth(5),
        color:"#42ccb4"
    },
    
    info: {
        marginTop: responsiveHeight(1.5),
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5
    },
    darkText:{
        color: '#fff'
    },
    inputContainer: {
        height: responsiveHeight(9.5),
        justifyContent: 'space-between',
        marginBottom: responsiveHeight(2.8),
      },
      labelText: {
        fontWeight: 'bold',
        color: '#212121',
        marginLeft: 4,
        marginBottom: 5,
      },
      phoneInput: {},
      phoneInputText: {
        fontSize: 16,
      },
      phoneInputTextDark: {
        fontSize: 16,
        color: '#fff',
      },

      couponSectionDark: {
        backgroundColor: '#363636',
        padding: responsiveWidth(1),
        paddingRight: responsiveWidth(5),
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 10,
        borderRadius: 10,
    },

      labelTextDark: {
        fontWeight: 'bold',
        color: '#ffffff',
        marginLeft: 4,
        marginBottom: 5,
      },
};