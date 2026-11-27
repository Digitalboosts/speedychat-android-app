import PhonePePaymentSDK from 'react-native-phonepe-pg';

// Define the parameters
const environmentForSDK = 'PRODUCTION'; // e.g., 'PROD' or 'STAGE'
const merchantId = 'EHATECHONLINE';
const appId = 'sourav';
const isDebuggingEnabled = true; // or false

const usePhonePe = () => {

    // Ensure that merchantId, appId, and environmentDropDownValue are defined
    if (!merchantId || !appId || !environmentForSDK) {
        console.error("One or more required values are missing:", {
            merchantId,
            appId,
            environmentForSDK
        });
        setMessage("Error: Missing required initialization values.");
        return;
    }

    console.log("Initializing SDK with values:", {
        environment: environmentForSDK,
        merchantId: merchantId,
        appId: appId
    });

    PhonePePaymentSDK.init(
        environmentForSDK,
        merchantId,
        appId,
        isDebuggingEnabled
    ).then(result => {
        console.log("SDK initialized successfully:", result);
        // setMessage("Message: SDK Initialisation ->" + JSON.stringify(result));
    }).catch(error => {
        console.error("SDK initialization error:", error);
        // setMessage("Error: " + error.message);
    });
};

export default usePhonePe;
