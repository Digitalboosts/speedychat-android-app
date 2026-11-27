import axios from 'axios';
import base64 from 'base-64';
import config from "../../../../../../config/index";
const baseUrl = config.PAYPAL_BASE_URL;
const clientId = config.PAYPAL_BASE_CLIENTID;
const secretKey = config.PAYPAL_BASE_SECRETKEY;

const generateToken = async () => {
  console.log("test:",baseUrl,clientId,secretKey);
  const headers = {
    'Content-Type': 'application/x-www-form-urlencoded',
    Authorization: 'Basic ' + base64.encode(`${clientId}:${secretKey}`),
  };

  const data = 'grant_type=client_credentials';

  const requestOptions = {
    method: 'POST',
    url: baseUrl + '/v1/oauth2/token',
    headers,
    data,
  };

  try {
    const response = await axios(requestOptions);
    if (response.data.access_token) {
      return response.data.access_token;
    }
    throw new Error('Failed to get access token');
  } catch (error) {
    console.error('Error generating token:', error);
    throw error;
  }
};

const createOrder = async (token = '', amount) => {
  const orderDetail = {
    intent: 'CAPTURE',
    purchase_units: [
      {
        amount: {
          currency_code: 'USD',
          value: amount.toString(),
          // value: 0.01,
        },
      },
    ],
    application_context: {
      // return_url: 'https://expedichat.page.link/aR7cxQmm7T6rPyCUA',
      return_url: 'https://www.paypal.com/',
      cancel_url: 'https://example.com/cancel',
    },
  };

  const requestOptions = {
    method: 'POST',
    url: baseUrl + '/v2/checkout/orders',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    data: orderDetail,
  };

  try {
    const response = await axios(requestOptions);
    console.log('result:', response.data);
    if (response.data && response.data.links) {
      return response.data;
    }
    throw new Error('Failed to create order');
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
};

const capturePayment = (id, token = '') => {
  const requestOptions = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  };

  return fetch(baseUrl + `/v2/checkout/orders/${id}/capture`, requestOptions)
    .then(response => response.json())
    .then(result => {
      console.log('result:', result);
      if (result?.status === 'COMPLETED') {
        return result;
      }
    })
    .catch(error => {
      console.error('Error capturing payment:', error);
      throw error;
    });
};

export default {
  generateToken,
  createOrder,
  capturePayment,
};
