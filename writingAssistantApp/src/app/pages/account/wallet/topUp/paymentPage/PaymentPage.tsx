import { View, Text, ScrollView, Platform } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import PPTextField from './container/PPTTextField'
import PPButton from './container/PPButton'
import { PaymentPageStyle } from './paymentPage.style'
import PhonePePaymentSDK from 'react-native-phonepe-pg';
import DropDownPicker from 'react-native-dropdown-picker'


export default function PaymentPage() {
    // const [requestBody, setRequestBody] = useState<string>('');
    const [merchantId, setMerchantId] = useState<string>('');
    const [appId, setAppId] = useState<string>('');
  
    // const [checksum, setChecksum] = useState<string>('');
  
    const [openEnvironment, setOpenEnvironment] = useState(false);
    const [environmentDropDownValue, setEnvironmentValue] = useState('PRODUCTION');
  
    const [environements, setEnvironment] = useState([
      { label: 'SANDBOX', value: 'SANDBOX' },
      { label: 'PRODUCTION', value: 'PRODUCTION' }
    ]);
  
    const [packageName, setPackageName] = useState<string>('');
    const [callbackURL, setCallbackURL] = useState<string>('reactDemoAppScheme');




    const handleStartTransaction = () => {
        const requestBody="eyJtZXJjaGFudElkIjogIlBHVEVTVFBBWVVBVDg2IiwgIm1lcmNoYW50VHJhbnNhY3Rpb25JZCI6ICI2Rm1RaXBlcEh6dnFHY011RXlnNGVmIiwgIm1lcmNoYW50VXNlcklkIjogIk1VSUQxMjMiLCAiYW1vdW50IjogMTAsICJyZWRpcmVjdFVybCI6ICJodHRwczovL2V4cGVkaWNoYXQuY29tLyIsICJyZWRpcmVjdE1vZGUiOiAiUE9TVCIsICJjYWxsYmFja1VybCI6ICJodHRwczovLzU4OTYtMjQwOS00MGMyLTIzLTRiN2MtNmM5NS04MGY3LTZmZGMtODdjNC5uZ3Jvay1mcmVlLmFwcC9leHBlZGljaGF0L3YwL3VybHBheW1lbnQvP2RiX25hbWU9dmlzaGFsZ2hvbHZlNjBfOW1obiZhbW91bnQ9MTAmZW1haWw9dmlzaGFsZ2hvbHZlNjBAZ21haWwuY29tJnJlYXNvbj1jcmVkaXRlZCIsICJtb2JpbGVOdW1iZXIiOiAiOTk5OTk5OTk5OSIsICJwYXltZW50SW5zdHJ1bWVudCI6IHsidHlwZSI6ICJQQVlfUEFHRSJ9fQ=="
    const checksum="c6092c3c5d2cbaecb214a4296abc207185aa13df8d5730f05ecbd4a1da075b63###1"
        console.log("CLicked:", requestBody,checksum,packageName)
        PhonePePaymentSDK.startTransaction(
          requestBody,
          checksum,
          packageName,
          callbackURL
        ).then(a => {
          setMessage(JSON.stringify(a));
        }).catch(error => {
          setMessage("error:" + error.message);
        })
    };
   
    
    const [, setPhonePeAppInstalled] = useState<boolean>();
    const [, setGPayAppInstalled] = useState<boolean>();
    const [, setPaytmAppInstalled] = useState<boolean>();
    const [message, setMessage] = useState<string>('Message: ');
  
    const handleIsPhonePeAppInstalled = () => {
      PhonePePaymentSDK.isPhonePeInstalled().then(a => {
        setPhonePeAppInstalled(a);
        if (a) {
          setMessage("Message: PhonePe App Installed")
        } else {
          setMessage("Message: PhonePe App Unavailable")
        }
      }).catch(error => {
        setMessage("error:" + error.message);
      })
    };
  
    const handleIsGPayAppInstalled = () => {
      PhonePePaymentSDK.isGPayAppInstalled().then(a => {
        setGPayAppInstalled(a);
        if (a) {
          setMessage("Message: Gpay App Installed")
        } else {
          setMessage("Message: Gpay App Unavailable")
        }
      }).catch(error => {
        setMessage("error:" + error.message);
      })
    };
  
    const handleIsPaytmInstalled = () => {
      PhonePePaymentSDK.isPaytmAppInstalled().then(a => {
        setPaytmAppInstalled(a);
        if (a) {
          setMessage("Message: Paytm App Installed")
        } else {
          setMessage("Message: Paytm App Unavailable")
        }
      }).catch(error => {
        setMessage("error:" + error.message);
      })
    };
  
    const getPackageSignatureForAndroid = () => {
      if (Platform.OS === 'android') {
        PhonePePaymentSDK.getPackageSignatureForAndroid().then(packageSignture => {
          setMessage(JSON.stringify(packageSignture));
        }).catch(error => {
          setMessage("error:" + error.message);
        })
      }
    };
  
    const getUpiAppsForAndroid = () => {
      if (Platform.OS === 'android') {
        PhonePePaymentSDK.getUpiAppsForAndroid().then(upiApps => {
          if (upiApps != null)
            setMessage(JSON.stringify(JSON.parse(upiApps)));
        }).catch(error => {
          setMessage("error:" + error.message);
        })
      }
    };

  return (
    <SafeAreaView>
    <View style={PaymentPageStyle.container}>
      <ScrollView>
        {/* <Text style={PaymentPageStyle.heading}>RN Merchant Demo App</Text>

        <PPTextField
          title="Merchant ID:"
          placeholder="Enter Merchant ID"
          setValue={setMerchantId}
        />

        <PPTextField
          title="APP ID:"
          placeholder="Enter App ID"
          setValue={setAppId}
        />

        <Text>Environment:</Text>
        <DropDownPicker
          open={openEnvironment}
          listMode="SCROLLVIEW"
          value={environmentDropDownValue}
          items={environements}
          setOpen={setOpenEnvironment}
          setValue={setEnvironmentValue}
          setItems={setEnvironment}
          style={PaymentPageStyle.dropdown}
        /> */}

        {/* <PPButton
          title="Init SDK"
          onPress={initPhonePeSDK}
        /> */}

        <PPTextField
          title="Request Body:"
          placeholder="Enter request body"
          setValue={setRequestBody}
        />

        <PPTextField
          title="Checksum:"
          placeholder="Enter CheckSum"
          setValue={setChecksum}
        />

        {Platform.OS == "android" &&
          <PPTextField
            title="Package Name: "
            placeholder="Enter package name"
            setValue={setPackageName}
          />
        }
        {Platform.OS == "ios" &&

          <PPTextField
            title="App Schema:"
            value={callbackURL}
            placeholder="Enter app schema url"
            setValue={setCallbackURL}
          />
        }

        <PPButton
          title="Start Transaction"
          onPress={handleStartTransaction}
        />

        <View style={PaymentPageStyle.bckView}>
          <PPButton
            title="Check PhonePe"
            onPress={handleIsPhonePeAppInstalled}
          />
          <PPButton
            title="Check PayTm"
            onPress={handleIsPaytmInstalled}
          />
          <PPButton
            title="Check  GPay"
            onPress={handleIsGPayAppInstalled}
          />
        </View>

        {
          Platform.OS == "android" &&
          <View style={PaymentPageStyle.bckView}>
            <PPButton
              title="Get Package Signature"
              onPress={getPackageSignatureForAndroid}
            />
            <PPButton
              title="Get UPI Apps"
              onPress={getUpiAppsForAndroid}
            />
          </View>
        }
        <Text style={{ marginVertical: 4 }}>{message}</Text>
        <View>
        </View>
      </ScrollView>
    </View>
  </SafeAreaView>
  )
}



// def payment_pay(request):
//     db_name = request.user.db_name
//     reason = request.data.get('reason')
//     amount = request.data.get('amount')
//     email = request.user.email
//     MAINPAYLOAD = {
//         "merchantId": "PGTESTPAYUAT86",
//         "merchantTransactionId": shortuuid.uuid(),
//         "merchantUserId": "MUID123",
//         "amount": amount,
//         "redirectUrl": "https://expedichat.com/",
//         "redirectMode": "POST",
//         "callbackUrl": f"https://5896-2409-40c2-23-4b7c-6c95-80f7-6fdc-87c4.ngrok-free.app/expedichat/v0/urlpayment/?db_name={db_name}&amount={amount}&email={email}&reason={reason}",
//         "mobileNumber": "9999999999",
//         "paymentInstrument": {
//             "type": "PAY_PAGE"
//         }
//     }
    
//     INDEX = "1"
//     ENDPOINT = "/pg/v1/pay"
//     # SALTKEY = "099eb0cd-02cf-4e2a-8aca-3e6c6aff0399"
//     SALTKEY ="96434309-7796-489d-8924-ab56988a6076"
//     base64String = base64_encode(MAINPAYLOAD)
//     mainString = base64String + ENDPOINT + SALTKEY
//     sha256Val = calculate_sha256_string(mainString)
//     checkSum = sha256Val + '###' + INDEX