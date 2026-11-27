import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import CheckBox from '@react-native-community/checkbox';
import PhonePePaymentSDK from 'react-native-phonepe-pg';
import { Alert, Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import CookieManager from '@react-native-cookies/cookies';
import WebView from "react-native-webview";
import queryString from 'query-string';

import { PaymentInformationStyle } from "./PaymentInformation.style";
import Icons from "../../../../components/icons/Icons";
import { HeaderTwo } from "../../../../components/atoms/headerTwo/HeaderTwo";
import { Button } from "../../../../components/atoms/button/Button";
import { useNavigation, useRoute } from "@react-navigation/native";
import { SpinnerCompo } from "../../../../components/molecules/spinnerCompo/SpinnerCompo";
import { getScratchCard, walletBalance, walletTransactionHistory } from "../../../../redux/authReducer/action";
import config from '../../../../../../config/index';
import { RootStackParamList } from "../../../../interface/RootStackParamList.interface";
import paypalApi from "./paypalApi";
import axios from "axios";
import { Dispatch } from "redux";
import RazorpayCheckout from 'react-native-razorpay';
import { responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
const logo = require('../../../../../assets/images/logo_Icon.webp');

const API_KEY = config.REACT_APP_API_BASE_URL;

export const PaymentInformation = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const dispatch: Dispatch<any> = useDispatch();
    const route = useRoute();
    const [currencyCode, setCurrencyCode] = useState('INR');
    const { amount, indian } = route?.params;
    const { token, user } = useSelector((store: any) => store.AuthReducer);
    const { darkMode } = useSelector((store: any) => store.AppReducer);
    const [loading, setLoading] = useState(false);
    const [isGSTChecked, setIsGSTChecked] = useState(false);
    const [gstin, setGstin] = useState("");
    const [business_name, setBusinessName] = useState("");
    const [modalVisible, setModalVisible] = useState(false);
    const [packageName, setPackageName] = useState<string>('com.writingassistantapp');
    const [callbackURL, setCallbackURL] = useState<string>('');
    const [paypalUrl, setPaypalUrl] = useState(null);
    const [accessToken, setAccessToken] = useState(null);
    const [buttonDisabled, setButtonDisabled] = useState(false); // New state for disabling the button

    const [coupon, setCoupon] = useState('');
    const [isCouponApplied, setIsCouponApplied] = useState(false);
    const [discountAmount, setDiscountAmount] = useState(0);
    const [couponResponse, setCouponResponse] = useState("");
    const [couponError, setCouponError] = useState("")
    const [paymentLoader, setPaymentLoader] = useState(false)
    const cuponDiscount = coupon.substring(7)
    let numericDiscount = parseInt(cuponDiscount.replace(/[^\d]/g, ''));
    const tax = indian ? amount * 0.18 : 0;
    const totalAmount = indian ? amount + tax : amount;
    const currencySymbol = indian ? '₹' : '$';
    // const totalAmount = 1;

    console.log("indian:", indian)
    console.log("amount:", amount)


    const handleCouponApply = async () => {
        setLoading(true);
        const payload = {
            "coupon_code": coupon,
            "amount": amount
        };
        console.log("Payload being sent:", payload);
        console.log("Payload being sent:", API_KEY);

        try {
            const response = await axios.post(
                `${API_KEY}verify/coupon/`,
                payload,
                {
                    headers: {
                        'Authorization': `Bearer ${token.access}`,
                        // 'Content-Type': 'application/json'
                    }
                }
            );

            console.log("Coupon response:", response);

            if (response) {
                setDiscountAmount(response.data.discountAmount);
                setIsCouponApplied(true);
                setCouponResponse(response?.data?.msg)
                console.log('Coupon applied successfully');
            }
        } catch (error: any) {
            setCouponError(error.response?.data?.error)
        } finally {
            setLoading(false); // Hide loading spinner
        }
    };




    // const clearCookiesAndLoadPayPal = async (url: string) => {
    //     try {
    //         await CookieManager.clearAll(true);
    //         setPaypalUrl(url);
    //     } catch (error) {
    //         console.error('Error clearing cookies:', error);
    //     }
    // };

    // const paypalPayment = async () => {
    //     setLoading(true);
    //     try {
    //         const paypalToken = await paypalApi.generateToken();
    //         console.log("paypalToken:", paypalToken);
    //         const res = await paypalApi.createOrder(paypalToken, amount);
    //         setAccessToken(paypalToken);
    //         if (res.links) {
    //             const findUrl = res.links.find((data: any) => data.rel === "approve");
    //             clearCookiesAndLoadPayPal(findUrl.href);
    //         }
    //         setLoading(false);
    //         setButtonDisabled(false)
    //     } catch (error) {
    //         console.error('Error:', error);
    //         setLoading(false);
    //         setButtonDisabled(false)
    //     }
    // };

    // const onUrlChange = (webviewState: any) => {
    //     console.log("webviewState:", webviewState)
    //     if (webviewState.url.includes('https://example.com/cancel')) {
    //         clearPaypalState();
    //         return;
    //     }
    //     // if (webviewState.url.includes('https://expedichat.page.link/aR7cxQmm7T6rPyCUA')) {
    //     if (webviewState.url.includes('https://www.paypal.com/')) {
    //         const urlValues = queryString.parseUrl(webviewState.url);
    //         const { token } = urlValues.query;
    //         if (token) {
    //             paymentSuccess(token);
    //         }
    //     }
    // };

    const afterPayment = async (paymentId) => {
        try {

            // Create FormData instance
            const formData = new FormData();
            // Append JSON string to FormData
            formData.append("payment_data", JSON.stringify(paymentId));
            if (couponResponse !== '') {
                formData.append('coupon', coupon);
            }

            // Perform the POST request using Axios
            const response = await axios.post(
                `${API_KEY}paypal/create/`,
                formData, // Send FormData instance
                {
                    headers: {
                        Authorization: `Bearer ${token.access}`,
                        'Content-Type': 'multipart/form-data' // Set Content-Type to multipart/form-data
                    }
                }
            );

            console.log("Response:", response.data); // Access response data
        } catch (error) {
            console.error('Error making POST request:', error);
        }
    };






    const paymentSuccess = async (id) => {
        try {
            const res = await paypalApi.capturePayment(id, accessToken);
            if (res?.status === "COMPLETED") {
                console.log("rabi:", res)
                afterPayment(res)
                Alert.alert("Payment successful...!!!");
                dispatch(walletBalance(token));
                dispatch(walletTransactionHistory(token));
                dispatch(getScratchCard(token));
                setModalVisible(true);
                navigation.navigate('Wallet');
                clearPaypalState();
            }
        } catch (error) {
            console.error('Error in payment capture:', error);
        }
    };

    const clearPaypalState = () => {
        setPaypalUrl(null);
        setAccessToken(null);
    };

    const handleTopUp = async () => {
        const topUpData = {
            reason: 'topup',
            gstin: gstin.replace(/ /g, '_'),
            business_name: business_name.replace(/ /g, '_'),
            amount: (amount + (amount * 0.18)),
        };

        setLoading(true);
        try {
            const res = await fetch(`${API_KEY}payments/online/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token.access}`,
                },
                body: JSON.stringify(topUpData),
            });
            setLoading(false);

            const data = await res.json();
            perFormTopup(data.base64String, data.checkSum);
        } catch (error) {
            setLoading(false);
            console.error('Error:', error);
        }
    };

    const perFormTopup = (requestBody, checksum) => {
        PhonePePaymentSDK.startTransaction(requestBody, checksum, packageName, callbackURL)
            .then(() => {
                dispatch(walletBalance(token));
                dispatch(walletTransactionHistory(token));
                dispatch(getScratchCard(token));
                setModalVisible(true);
                navigation.navigate('Wallet');
            })
            .catch(error => {
                console.error('Error:', error.message);
            });
    };




    // Razorpay payment Gateway-------------------------------------------
    const handleTopUpWithRazorPay = async (currency) => {
        const orderID = await generateOrderID(currency, totalAmount);
        console.log('Order ID:', orderID.id);

        const payload = {
            description: 'Credits towards TopUp',
            image: logo,
            currency: currency, // 'INR' or 'USD'
            key: 'rzp_live_qZJewwi0gGUy4Y', // Replace with your live key
            amount: totalAmount * 100, // Smallest unit
            name: 'SpeedyChat',
            order_id: orderID?.id,
            prefill: {
                email: user.email,
                contact: user.phone,
                name: user.name,
            },
            theme: { color: '#42ccb4' },
            method: {
                netbanking: false,
                card: true,
                wallet: true,
                upi: currency === 'INR', // UPI only for INR
                paypal: currency === 'USD', // PayPal for USD
            },
        };

        try {
            RazorpayCheckout.open(payload)
                .then(async (data) => {
                    setPaymentLoader(true)
                    const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = data;
                    const response = await afterRazorPayPaymentSuccess(
                        razorpay_payment_id,
                        razorpay_order_id,
                        razorpay_signature
                    );
                    console.log('Payment success response:', response);
                    setPaymentLoader(false)
                    navigation.navigate('Wallet', { previousScreen: 'topup', response });

                    dispatch(walletBalance(token));
                    dispatch(walletTransactionHistory(token));
                    dispatch(getScratchCard(token));

                    setButtonDisabled(false);
                })
                .catch((error) => {
                    setButtonDisabled(false);
                    console.log('Error during payment:', error);
                });
        } catch (error) {
            console.error('Error initializing Razorpay:', error);
        }
    };

    const generateOrderID = async (currency: string, amount: number) => {
        const url = `${API_KEY}create/razorpay/orderid/`;

        const payload = {
            currency: currency,
            amount: amount
        };
        console.log("payload:", payload);

        const headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token.access}`,
        };

        try {
            const response = await axios.post(url, payload, { headers: headers });
            console.log('Order ID generated:', response);
            return response.data?.data;
        } catch (error) {
            console.error('There was a problem with the Axios request:', error);
        }
    };

    const afterRazorPayPaymentSuccess = async (razorpay_payment_id: string, razorpay_order_id: string, razorpay_signature: string) => {
        const url = `${API_KEY}add/razorpay/payment/`;

        const payload = {
            business_name: business_name,
            razorpay_payment_id: razorpay_payment_id,
            razorpay_order_id: razorpay_order_id,
            razorpay_signature: razorpay_signature,
            gstin: gstin,
            amount: amount,
            gst_amount: tax,
        };
        if (couponResponse !== '') {
            payload.coupon = coupon;
        }

        const headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token.access}`,
        };

        try {
            const response = await axios.post(url, payload, { headers: headers });
            console.log('w:', response);
            return response;
        } catch (error) {
            console.error('There was a problem with the Axios request:', error);
        }
    };
    // -----------------------------------------------------------------------


    const payment = () => {
        setButtonDisabled(true)
        if (indian) {
            // handleTopUp();
            handleTopUpWithRazorPay('INR')
        } else {
            handleTopUpWithRazorPay('USD')
            // paypalPayment();
        }
    };

    const finalCredit = () => {
        if (indian) {
            if (isCouponApplied) {
                return (amount + (amount * numericDiscount) / 100)
            } else {
                return amount
            }
        } else {
            if (isCouponApplied) {
                console.log("final credit:", ((amount * 50) + ((amount * 50) * numericDiscount) / 100))
                return ((amount * 50) + ((amount * 50) * numericDiscount) / 100)
            } else {
                return (amount * 50)
            }
        }
    }
    const finalCouponCredit = () => {
        if (indian) {
            return ((amount * numericDiscount) / 100);
        } else {
            return (((amount * 50) * numericDiscount) / 100);
        }
    };


    return (
        <View style={[PaymentInformationStyle.container, darkMode && { backgroundColor: '#1e1e1e' }]}>
            <View style={PaymentInformationStyle.heading}>
                <HeaderTwo heading="Payment Information" />
            </View>
            <ScrollView style={PaymentInformationStyle.containerBox}>
                <View style={[PaymentInformationStyle.textPaymentBox, darkMode && { backgroundColor: '#363636' }]}>
                    <Text style={[PaymentInformationStyle.textPayment, darkMode && { color: '#42ccb4' }]}>Payment Details</Text>
                    <View style={PaymentInformationStyle.amountBox}>
                        <Text style={[PaymentInformationStyle.text, darkMode && PaymentInformationStyle.darkText]}>Total Amount</Text>
                        <Text style={[PaymentInformationStyle.text, darkMode && PaymentInformationStyle.darkText]}>
                            {currencySymbol} {amount.toFixed(2)}
                        </Text>
                    </View>
                    {indian && (
                        <View style={PaymentInformationStyle.amountBox}>
                            <Text style={[PaymentInformationStyle.text, darkMode && PaymentInformationStyle.darkText]}>GST(18%)</Text>
                            <Text style={[PaymentInformationStyle.text, darkMode && PaymentInformationStyle.darkText]}>{currencySymbol} {tax.toFixed(2)}</Text>
                        </View>
                    )}
                    <View style={PaymentInformationStyle.amountBox}>
                        <Text style={[PaymentInformationStyle.text, PaymentInformationStyle.textBold, darkMode && PaymentInformationStyle.darkText]}>Total Payable Amount</Text>
                        <Text style={[PaymentInformationStyle.text, PaymentInformationStyle.textBold, darkMode && PaymentInformationStyle.darkText]}>{currencySymbol} {totalAmount.toFixed(2)}</Text>
                    </View>
                    {indian && (
                        <View style={PaymentInformationStyle.checkBox}>
                            <CheckBox value={isGSTChecked} onValueChange={setIsGSTChecked} />
                            <Text style={darkMode && PaymentInformationStyle.darkText}>Use GST Invoice</Text>
                        </View>
                    )}
                </View>
                {/* Coupon Section */}
                {couponResponse && (
                    <Text style={{
                        fontSize: 14, // You can adjust the font size as needed
                        paddingLeft: 15,
                        paddingTop: 15,
                    }}><Icons name="info-circle" color={darkMode ? "#fff" : "#1e1e1e"} /> You will get {coupon.substring(7)}% extra credits</Text>
                )}
                <View>
                    <View style={darkMode ? PaymentInformationStyle.couponSectionDark : PaymentInformationStyle.couponSection}>
                        <TextInput
                            style={PaymentInformationStyle.couponInput}
                            placeholder="Enter Coupon Code"
                            placeholderTextColor={darkMode ? "#fff" : "#808080"}
                            value={coupon}
                            onChangeText={(text) => {
                                setCouponResponse('');
                                setCouponError('');
                                setIsCouponApplied(false)
                                setCoupon(text);  // Directly use the input text
                            }}
                        />

                        <TouchableOpacity onPress={handleCouponApply} disabled={isCouponApplied || loading}>
                            <Text style={PaymentInformationStyle.applyButton}>
                                {isCouponApplied ? 'Coupon Applied' : 'Apply'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                    {!isCouponApplied && (
                        <Text style={{
                            fontSize: 13, // Slightly smaller font size for the note
                            paddingLeft: 15,
                            paddingTop: 10,
                            color: 'grey', // Use a distinct color for the note
                        }}>
                            <Icons name="info-circle" color={darkMode ? "#fff" : "grey"} /> Applying a coupon will override the bonus credits provided earlier.
                        </Text>
                    )}
                </View>


                {(couponResponse || couponError) && (
                    <Text
                        style={{
                            color: couponResponse ? '#42ccb4' : 'red',
                            fontWeight: 'bold',
                            fontSize: 14,
                            paddingLeft: 15,
                            paddingBottom: 15,
                        }}
                    >
                        {couponResponse || couponError}
                    </Text>
                )}
                <View style={{ backgroundColor: darkMode ? '#363636' : "#fff", paddingHorizontal: responsiveWidth(3.5), paddingBottom: responsiveWidth(2.5), borderRadius: 10, marginTop:responsiveHeight(1.5) }}>
                    <View style={PaymentInformationStyle.amountBox}>
                        <Text style={[PaymentInformationStyle.text, darkMode && PaymentInformationStyle.darkText]}>
                            Total Credit:
                        </Text>
                        <Text style={[PaymentInformationStyle.text, darkMode && PaymentInformationStyle.darkText]}>
                            {indian ? amount : amount * 50}
                        </Text>
                    </View>
                    {isCouponApplied && (
                        <View >
                            <View style={PaymentInformationStyle.amountBox}>
                                <Text style={[PaymentInformationStyle.text, darkMode && PaymentInformationStyle.darkText]}>
                                    Total Cashback on Coupon:
                                </Text>
                                <Text style={[PaymentInformationStyle.text, darkMode && PaymentInformationStyle.darkText]}>
                                    {/* {((amount * numericDiscount) / 100).toFixed(2)} */}
                                    {finalCouponCredit()}
                                </Text>
                            </View>
                        </View>
                    )}

                    <View style={PaymentInformationStyle.amountBox} borderTopWidth={1} paddingTop={5} borderColor={darkMode ? '#fff' : '#e8e8e8'}>
                        <Text style={[PaymentInformationStyle.text, darkMode && PaymentInformationStyle.darkText, { fontWeight: 'bold' }]}>
                            Final Credit:
                        </Text>
                        <Text style={[PaymentInformationStyle.text, darkMode && PaymentInformationStyle.darkText, { fontWeight: 'bold' }]}>
                            {finalCredit()}
                        </Text>
                    </View>
                </View>

                {isGSTChecked && (
                    <View style={[PaymentInformationStyle.gstContainer, darkMode && { backgroundColor: '#363636' }]}>
                        <View style={PaymentInformationStyle.input}>
                            <TextInput
                                style={PaymentInformationStyle.inputBox}
                                placeholder="GSTIN"
                                placeholderTextColor={darkMode ? "#fff" : "#1e1e1e"}
                                keyboardType="default"
                                autoCapitalize="characters"
                                value={gstin}
                                onChangeText={setGstin}
                            />
                        </View>
                        <View style={PaymentInformationStyle.input}>
                            <TextInput
                                style={PaymentInformationStyle.inputBox}
                                placeholder="Business Name"
                                placeholderTextColor={darkMode ? "#fff" : "#1e1e1e"}
                                keyboardType="default"
                                autoCapitalize="words"
                                value={business_name}
                                onChangeText={setBusinessName}
                            />
                        </View>
                        <View style={PaymentInformationStyle.info}>
                            <Icons name="info-circle" color={darkMode ? "#fff" : "#1e1e1e"} />
                            <Text style={darkMode && PaymentInformationStyle.darkText}>Incorrect GSTIN details will lead to order cancellation</Text>
                        </View>
                    </View>
                )}
            </ScrollView>
            <View style={PaymentInformationStyle.buttonContainer}>
                <Button onPress={payment} disabled={buttonDisabled} text="Press to Topup" />
            </View>
            {/* <Modal visible={!!paypalUrl}>
                <TouchableOpacity onPress={clearPaypalState} style={{ margin: 24 }}>
                    <Text>Close</Text>
                </TouchableOpacity>
                <View style={{ flex: 1 }}>
                    <WebView source={{ uri: paypalUrl }} onNavigationStateChange={onUrlChange} />
                </View>
            </Modal> */}
            {loading && <SpinnerCompo isVisible={loading} />}
            {paymentLoader && <SpinnerCompo isVisible={paymentLoader} />}
        </View>
    );
};
