// -------------------------------------------------------------------------------------------------------------------------------------
// Author: Sourav Kumar
// Date: 11-12-2023
// -------------------------------------------------------------------------------------------------------------------------------------

import axios from 'axios';
import * as types from './actionTypes';


import config from '../../../../config/index';
import {Dispatch} from 'redux';
const API_KEY = config.REACT_APP_API_BASE_URL;

export const setAuthToken = (token) => (dispatch) => {
  dispatch({ type: types.GOOGLE_LOGIN_REQUEST });

  return new Promise((resolve, reject) => {
    try {
      dispatch({
        type: types.GOOGLE_LOGIN_SUCCESS,
        payload: token,
      });
    } catch (error) {
      dispatch({ type: types.GOOGLE_LOGIN_FAILURE });
      reject(error);
    }
  });
};

// emailVerificationOtp
export const getFreeToken = (ENV_TYPE) => dispatch => {
  console.log("getFreeTokenENV_TYPE:", ENV_TYPE)
  
  dispatch({type: types.GET_FREE_TOKEN_REQUEST});
  return axios
    .get(`${API_KEY}word/count/?source=${ENV_TYPE}`)
    .then(res => {
      console.log('getFreeTokenResponse:', res.data.data[0]);
      dispatch({type: types.GET_FREE_TOKEN_SUCCESS, payload:res.data.data[0] });
      return res;
    })
    .catch(err => {
      console.log('getFreeTokenError:', err.response.data.error);
      dispatch({type: types.GET_FREE_TOKEN_FAILURE});
      throw err;
    });
};


// emailVerificationRequest
export const emailVerificationRequest = payload => dispatch => {
  console.log("requestOtp:", payload)
  dispatch({type: types.EMAIL_VERIFICATION_REQUEST});
  return axios
    .post(`${API_KEY}email/authentication/send/otp/`, payload)
    .then(res => {
      console.log('emailVerificationRequestResponse:', res);
      if (res.status === 202) {
        dispatch({type: types.REGISTER_SUCCESS, payload: res.data.token});
      } else {
        dispatch({type: types.EMAIL_VERIFICATION_SUCCESS});
      }
      return res;
    })
    .catch(err => {
      console.log('emailVerificationRequestError:', err.response.data.error);
      dispatch({type: types.EMAIL_VERIFICATION_FAILURE, payload: err});
      throw err.response.data.error;
    });
};

// emailVerificationOtp
export const emailVerificationOtp = payload => dispatch => {
  console.log("verifyOtp:", payload)

  dispatch({type: types.EMAIL_VERIFICATION_OTP_REQUEST});
  return axios
    .post(`${API_KEY}email/authentication/with/otp/`, payload)
    .then(res => {
      console.log('emailVerificationOtpResponse:', res.data);
      dispatch({type: types.EMAIL_VERIFICATION_OTP_SUCCESS, payload:res.data });
      return res;
    })
    .catch(err => {
      console.log('emailVerificationOtpError:', err.response.data.error);
      dispatch({type: types.EMAIL_VERIFICATION_OTP_FAILURE});
      throw err;
    });
};

// Register function
export const register = payload => dispatch => {
  console.log("resgister:", payload)
  dispatch({type: types.REGISTER_REQUEST});
  const options = {
    method: 'POST',
    url: `${API_KEY}register/`,
    data: payload,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then(res => {
      console.log('register:', res);
      dispatch({type: types.REGISTER_SUCCESS, payload: res.data.token});
      return res;
    })
    .catch(err => {
      console.log('register error:', err);
      dispatch({type: types.REGISTER_FAILURE, payload: err});
      throw err.response.data.error;
    });
};

// Login function
export const login = payload => dispatch => {
  dispatch({type: types.LOGIN_REQUEST});
  return axios
    .post(`${API_KEY}login/`, payload)
    .then(res => {
      console.log('userLoggedin:', res);
      dispatch({type: types.LOGIN_SUCCESS, payload: res.data.token});
      return res;
    })
    .catch(err => {
      console.log('loginError:', err.response.data.error);
      dispatch({type: types.LOGIN_FAILURE, payload: err});
      throw err;
    });
};

// Access token from refresh token function
export const accessTokenFromRefresh = payload => dispatch => {
  const refreshToken = {
    refresh_token: payload,
  };
  dispatch({type: types.GET_ACCESS_TOKEN_REQUEST});
  return axios
    .post(`${API_KEY}refresh/to/access_token/`, refreshToken)
    .then(res => {
      console.log('accessFromRefreshSuccess:', res.data);
      dispatch({type: types.GET_ACCESS_TOKEN_SUCCESS, payload: res.data.token});
      return res.data.token;
    })
    .catch(err => {
      console.log('accessFromRefreshError:', err.response);
      dispatch({type: types.GET_ACCESS_TOKEN_FAILURE, payload: err});
      throw err;
    });
};

// Get User
export const getUser = payload => dispatch => {
  dispatch({type: types.GET_PROFILE_REQUEST});
  return axios
    .get(`${API_KEY}profile/`, {
      headers: {
        Authorization: `Bearer ${payload}`,
      },
    })
    .then(res => {
      console.log('userProfileDetails:', res);
      dispatch({type: types.GET_PROFILE_SUCCESS, payload: res.data});
      return res;
    })
    .catch(err => {
      console.log('getUsererror:', err);
      dispatch({type: types.GET_PROFILE_FAILURE, payload: err});
      throw err;
    });
};

// Update profile
export const updateProfile = payload => dispatch => {
  const {formData, id, token} = payload;
  dispatch({type: types.UPDATE_PROFILE_REQUEST});
  const options = {
    method: 'PUT',
    url: `${API_KEY}update/profile/${id}/`,
    data: formData,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then(res => {
      console.log('update profile response:', res);
      dispatch({type: types.UPDATE_PROFILE_SUCCESS, payload: res});
      return res;
    })
    .catch(err => {
      console.log('update profile error:', err);
      dispatch({type: types.UPDATE_PROFILE_FAILURE, payload: err});
      throw err;
    });
};

// Reset Password function
export const resetPassword = payload => dispatch => {
  dispatch({type: types.RESET_PASSWORD_REQUEST});
  return axios
    .post(`${API_KEY}send_otp_for_reset_password/`, payload)
    .then(res => {
      console.log('resetPassResponse:', res);
      dispatch({type: types.RESET_PASSWORD_SUCCESS});
      return res;
    })
    .catch(err => {
      console.log('resetPassError:', err);
      dispatch({type: types.RESET_PASSWORD_FAILURE});
      throw err;
    });
};

//Change Password
export const changePassword = (payload, token) => dispatch => {
  dispatch({type: types.CHANGE_PASSWORD_REQUEST});
  return (
    axios
      .post(`${API_KEY}changepassword/`, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      // .post(`${API_KEY}changepassword/`, payload)
      .then(res => {
        console.log('ChangePassResponse:', res);
        dispatch({type: types.CHANGE_PASSWORD_SUCCESS});
        return res;
      })
      .catch(err => {
        console.log('ChangePassError:', err);
        dispatch({type: types.CHANGE_PASSWORD_FAILURE});
        throw err;
      })
  );
};

// OTP code verification function
export const otpCodeVerification = payload => dispatch => {
  console.log("otpCodeVerification:", payload)
  dispatch({type: types.OTP_VERIFICATION_REQUEST});
  return axios
    .post(`${API_KEY}verify_otp/`, payload)
    .then(res => {
      console.log('otpCodeVerificationResponse:', res);
      dispatch({type: types.OTP_VERIFICATION_SUCCESS});
      return res;
    })
    .catch(err => {
      console.log('otpCodeVerificationError:', err);
      dispatch({type: types.OTP_VERIFICATION_FAILURE});
      throw err;
    });
};

// Create new password
export const createNewPassword = payload => dispatch => {
  dispatch({type: types.CREATE_NEW_PASSWORD_REQUEST});
  return axios
    .post(`${API_KEY}reset_password/`, payload)
    .then(res => {
      console.log('createNewPasswordResponse:', res);
      dispatch({type: types.CREATE_NEW_PASSWORD_SUCCESS});
      return res;
    })
    .catch(err => {
      console.log('createNewPasswordError:', err);
      dispatch({type: types.CREATE_NEW_PASSWORD_FAILURE});
      throw err;
    });
};

// Logout
export const logoutAction = () => {
  return dispatch => {
    dispatch({ type: types.LOGOUT });
    return 'Logout Successful';
  };
};

// export const logoutAction = (token: any) => {
//   return async dispatch => {
//     try {
//       // API call
//       const response = await axios.post(`${API_KEY}logout/`, {
//         refresh_token: token,
//       });

//       if (response.status <= 201) {
//         dispatch({type: types.LOGOUT});
//         return 'Logout Successful';
//       } else {
//         // Handle unsuccessful logout
//         console.error('Logout failed:', response.statusText);
//         return 'Logout Failed';
//       }
//     } catch (error) {
//       console.error('Logout failed:', error);
//       return 'Logout Failed';
//     }
//   };
// };

//   WALLET TOPUP
export const topUpWallet = (topUpData, token) => dispatch => {
  dispatch({type: types.TOP_UP_WALLET_REQUEST});
  return axios
    .post(`${API_KEY}wallettopup/`, topUpData, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then(res => {
      console.log('topup Wallet success:', res); // Fix payload here
      dispatch({type: types.TOP_UP_WALLET_SUCCESS}); // Fix payload here
      return res; // Fix payload here
    })
    .catch(err => {
      console.log('topup Wallet error:', err);
      dispatch({type: types.TOP_UP_WALLET_FAILURE});
      throw err;
    });
};
//   GET WALLET BALANCE
export const walletBalance = token => dispatch => {
  dispatch({type: types.GET_WALLET_BALANCE_REQUEST});

  return axios
    .get(`${API_KEY}currentbalance/`, {
      headers: {
        Authorization: `Bearer ${token?.access}`,
      },
    })
    .then(res => {
      console.log('get wallet balance success:', res.data.amount);
      dispatch({
        type: types.GET_WALLET_BALANCE_SUCCESS,
        payload: res.data.amount,
      }); // Assuming the balance is present in the response
      return res.data.balance;
    })
    .catch(err => {
      console.log('get wallet balance error:', err.response);
      dispatch({type: types.GET_WALLET_BALANCE_FAILURE});
      throw err;
    });
};
//   GET FREE CREDIT BALANCE
export const freeCreditBalance = token => dispatch => {
  dispatch({type: types.GET_FREE_WALLET_BALANCE_REQUEST});

  return axios
    .get(`${API_KEY}get/daily/credits/`, {
      headers: {
        Authorization: `Bearer ${token?.access}`,
      },
    })
    .then(res => {
      console.log('get wallet balance success:', res.data.amount);
      dispatch({
        type: types.GET_FREE_WALLET_BALANCE_SUCCESS,
        payload: res.data.amount,
      }); // Assuming the balance is present in the response
      return res.data.balance;
    })
    .catch(err => {
      console.log('get wallet balance error:', err);
      dispatch({type: types.GET_FREE_WALLET_BALANCE_FAILURE});
      throw err;
    });
};

//   GET TRANSACTION HISTORY
export const walletTransactionHistory = token => dispatch => {
  dispatch({type: types.GET_TOP_UP_TRANSACTIONS_REQUEST});

  return axios
    .get(`${API_KEY}wallet/transaction/history/`, {
      headers: {
        Authorization: `Bearer ${token?.access}`,
      },
    })
    .then(res => {
      console.log('get wallet balance transaction success:', res);
      dispatch({
        type: types.GET_TOP_UP_TRANSACTIONS_SUCCESS,
        payload: res.data.transaction_history,
      }); // Assuming the balance is present in the response
      return res.data.balance;
    })
    .catch(err => {
      console.log('get wallet balance transaction error:', err);
      dispatch({type: types.GET_TOP_UP_TRANSACTIONS_FAILURE});
      throw err;
    });
};

//   GET AD DETAILS
export const adDetails =
  (
    token: any,
    country: any,
    ads_placement: any,
    // latitude: any,
    // longitude: any,
  ) =>
  (dispatch: any) => {
    dispatch({type: types.GET_AD_DETAILS_REQUEST});

    return axios
      .get(
        `${API_KEY}get/ads/template/?country=${country}&ads_placement=${ads_placement}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then(res => {
        console.log('get ad details:', res);
        dispatch({
          type: types.GET_AD_DETAILS_SUCCESS,
          payload: {
            data: res.data.data,
            key: res.data.data[0].ads_placement,
          },
        });
        return res.data;
      })
      .catch(err => {
        console.error('get ad details error:', err);
        dispatch({type: types.GET_AD_DETAILS_FAILURE});
        throw err;
      });
  };

//  GET SCRATCH CARD
export const getScratchCard = token => dispatch => {
  dispatch({type: types.GET_SCRATCH_CARD_REQUEST});

  return axios
    .get(`${API_KEY}get/scratch/card/`, {
      headers: {
        Authorization: `Bearer ${token?.access}`,
      },
    })
    .then(res => {
      console.log('getScratchCardResponse:', res);
      console.log('getScratchCardResponse:', typeof res.data.data);
      dispatch({
        type: types.GET_SCRATCH_CARD_SUCCESS,
        payload: res?.data?.data,
      });
      return res?.data;
    })
    .catch(err => {
      console.log('getScratchCardError:', err);
      dispatch({type: types.GET_SCRATCH_CARD_FAILURE});
      throw err;
    });
};

// POST SCRATCH CARD SCRATCHED
export const postScratchCardScratched = payload => dispatch => {
  dispatch({type: types.POST_SCRATCH_CARD_SCRATCHED_REQUEST});
  const options = {
    method: 'PUT',
    url: `${API_KEY}update/scratch/card/status/?card_id=${payload.id}`,
    headers: {
      Authorization: `Bearer ${payload.token}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then(res => {
      console.log('postScratchCardScratchedResponse:', res);
      dispatch({type: types.POST_SCRATCH_CARD_SCRATCHED_SUCCESS});
      return res;
    })
    .catch(err => {
      console.log('postScratchCardScratchedError:', err);
      dispatch({type: types.POST_SCRATCH_CARD_SCRATCHED_FAILURE});
      throw err;
    });
};

// POST SCRATCH CARD REDEEM
export const postScratchCardRedeem = payload => dispatch => {
  dispatch({type: types.POST_SCRATCH_CARD_REDEEM_REQUEST});
  const options = {
    method: 'PUT',
    url: `${API_KEY}redeem/scratch/card/?card_id=${payload.id}`,
    headers: {
      Authorization: `Bearer ${payload.token}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then(res => {
      console.log('reedemResponse:', res);
      dispatch({type: types.POST_SCRATCH_CARD_REDEEM_SUCCESS});
      return res;
    })
    .catch(err => {
      console.log('redeemError :', err);
      dispatch({type: types.POST_SCRATCH_CARD_REDEEM_FAILURE});
      throw err;
    });
};

//   GET ALL MESSAGE
export const getAllMessage = (token: any) => (dispatch: Dispatch<any>) => {
  console.log("tokeni:", token)
  console.log("getAllMessage")
  dispatch({type: types.GET_ALL_MESSAGE_REQUEST});

  return axios
    .get(`${API_KEY}get/all/message/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('getAllMessage', res);
      dispatch({
        type: types.GET_ALL_MESSAGE_SUCCESS,
        payload: res.data.data,
      });
      return res;
    })
    .catch(err => {
      console.error('getAllMessage error:', err);
      dispatch({type: types.GET_ALL_MESSAGE_FAILURE});
      throw err;
    });
};
