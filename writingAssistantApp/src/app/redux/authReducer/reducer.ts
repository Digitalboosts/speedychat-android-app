// -------------------------------------------------------------------------------------------------------------------------------------
// Author: Sourav Kumar
// Date: 21-12-2023
// -------------------------------------------------------------------------------------------------------------------------------------

import * as types from './actionTypes';

const initialState = {
  isAuth: false,
  token: {},
  freeToken : "",
  isLoading: false,
  isError: false,
  user: {},
  freeCredit: '',
  homeAd: [],
  downloadAd: [],
  topupAd: [],
  scratchCards: [],
  allMessage: [],
  transactionHistory: []
};

type Action = {
  type: string;
  payload?: any;
};

const reducer = (state: any = initialState, action: Action) => {
  const { type, payload } = action;
  switch (type) {

    case types.GOOGLE_LOGIN_REQUEST:
      return { ...state, isLoading: true };
    case types.GOOGLE_LOGIN_SUCCESS:
      return { ...state, isLoading: false, isAuth: true, token: payload };
    case types.GOOGLE_LOGIN_FAILURE:
      return {...state, isLoading: false, isError: true, isAuth: false, token: ''};


    case types.GET_FREE_TOKEN_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_FREE_TOKEN_SUCCESS:
      return { ...state, isLoading: false, freeToken:payload.tt + payload.msg + payload.tool_name + payload.status + payload.ct + payload.wd };
    case types.GET_FREE_TOKEN_FAILURE:
      return {
        ...state,
        isLoading: false,
        isError: true,
      };

    case types.EMAIL_VERIFICATION_REQUEST:
      return { ...state, isLoading: true };
    case types.EMAIL_VERIFICATION_SUCCESS:
      return { ...state, isLoading: false };
    case types.EMAIL_VERIFICATION_FAILURE:
      return {
        ...state,
        isLoading: false,
        isError: true,
      };



    case types.EMAIL_VERIFICATION_OTP_REQUEST:
      return { ...state, isLoading: true };
    case types.EMAIL_VERIFICATION_OTP_SUCCESS:
      console.log('PayloadInReducer:', payload); 
      return {
        ...state,
        isLoading: false,
        isAuth: payload?.token ? true : false, 
        token: payload?.token
      };
    case types.EMAIL_VERIFICATION_FAILURE:
      return {
        ...state,
        isLoading: false,
        isError: true,
      };





    case types.REGISTER_REQUEST:
      return { ...state, isLoading: true };
    case types.REGISTER_SUCCESS:
      return {
        ...state,
        user: payload,
        isLoading: false,
        isAuth: true,
        token: payload,
      };
    case types.REGISTER_FAILURE:
      return { ...state, error: payload, isError: true, isLoading: false };

    case types.LOGIN_REQUEST:
      return { ...state, isLoading: true };
    case types.LOGIN_SUCCESS:
      return { ...state, isLoading: false, isAuth: true, token: payload };
    case types.LOGIN_FAILURE:
      return {
        ...state,
        isLoading: false,
        isError: true,
        isAuth: false,
        token: '',
      };

    case types.GET_ACCESS_TOKEN_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_ACCESS_TOKEN_SUCCESS:
      return { ...state, isLoading: false, token: payload };
    case types.GET_ACCESS_TOKEN_FAILURE:
      return {
        ...state,
        isLoading: false,
        isError: true,
      };

    case types.GET_PROFILE_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_PROFILE_SUCCESS:
      return { ...state, isLoading: false, user: payload };
    case types.GET_PROFILE_FAILURE:
      return { ...state, isLoading: false, isError: true };

    case types.UPDATE_PROFILE_REQUEST:
      return { ...state, isLoading: true };
    case types.UPDATE_PROFILE_SUCCESS:
      return { ...state, isLoading: false };
    case types.UPDATE_PROFILE_FAILURE:
      return { ...state, isLoading: false, isError: true };

    case types.CHANGE_PASSWORD_REQUEST:
      return { ...state, isLoading: true };
    case types.CHANGE_PASSWORD_SUCCESS:
      return { ...state, isLoading: false };
    case types.CHANGE_PASSWORD_FAILURE:
      return { ...state, isLoading: false, isError: true };

    case types.TOP_UP_WALLET_REQUEST:
      return { ...state, isLoading: true };
    case types.TOP_UP_WALLET_SUCCESS:
      return { ...state, isLoading: false };
    case types.TOP_UP_WALLET_FAILURE:
      return { ...state, isLoading: false, isError: true };

    case types.GET_WALLET_BALANCE_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_WALLET_BALANCE_SUCCESS:
      return { ...state, isLoading: false, account: payload };
    case types.GET_WALLET_BALANCE_FAILURE:
      return { ...state, isLoading: false, isError: true };

    case types.GET_FREE_WALLET_BALANCE_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_FREE_WALLET_BALANCE_SUCCESS:
      return { ...state, isLoading: false, freeCredit: payload };
    case types.GET_FREE_WALLET_BALANCE_FAILURE:
      return { ...state, isLoading: false, isError: true };

    case types.GET_TOP_UP_TRANSACTIONS_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_TOP_UP_TRANSACTIONS_SUCCESS:
      return { ...state, isLoading: false, transactionHistory: payload };
    case types.GET_TOP_UP_TRANSACTIONS_FAILURE:
      return { ...state, isLoading: false, isError: true };

    case types.RESET_PASSWORD_REQUEST:
      return { ...state, isLoading: true };
    case types.RESET_PASSWORD_SUCCESS:
      return { ...state, isLoading: false };
    case types.RESET_PASSWORD_FAILURE:
      return { ...state, isLoading: false, isError: true };

    case types.OTP_VERIFICATION_REQUEST:
      return { ...state, isLoading: true };
    case types.OTP_VERIFICATION_SUCCESS:
      return { ...state, isLoading: false };
    case types.OTP_VERIFICATION_FAILURE:
      return { ...state, isLoading: false, isError: true };

    case types.CREATE_NEW_PASSWORD_REQUEST:
      return { ...state, isLoading: true };
    case types.CREATE_NEW_PASSWORD_SUCCESS:
      return { ...state, isLoading: false };
    case types.CREATE_NEW_PASSWORD_FAILURE:
      return { ...state, isLoading: false, isError: true };

    case types.GET_AD_DETAILS_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_AD_DETAILS_SUCCESS:
      let final_payload = null;
      if (payload.key === 'home_slider') {
        final_payload = { ...state, isLoading: false, homeAd: payload.data };
      } else if (payload.key === 'download_slider') {
        final_payload = { ...state, isLoading: false, downloadAd: payload.data };
      } else if (payload.key === 'topup_slider') {
        final_payload = { ...state, isLoading: false, topupAd: payload.data };
      }
      return final_payload
    case types.GET_AD_DETAILS_FAILURE:
      return { ...state, isLoading: false, isError: true };

    // ------------------- GET SCRATCH CARD --------------------------

    case types.GET_SCRATCH_CARD_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_SCRATCH_CARD_SUCCESS:
      return { ...state, isLoading: false, scratchCards: payload };
    case types.GET_SCRATCH_CARD_FAILURE:
      return { ...state, isLoading: false, isError: true };

    // ------------------- POST SCRATCH CARD SCRATCHED --------------------------

    case types.POST_SCRATCH_CARD_SCRATCHED_REQUEST:
      return { ...state, isLoading: true };
    case types.POST_SCRATCH_CARD_SCRATCHED_SUCCESS:
      return { ...state, isLoading: false };
    case types.POST_SCRATCH_CARD_SCRATCHED_FAILURE:
      return { ...state, isLoading: false, isError: true };

    // ------------------- POST SCRATCH CARD REDEEM --------------------------

    case types.POST_SCRATCH_CARD_REDEEM_REQUEST:
      return { ...state, isLoading: true };
    case types.POST_SCRATCH_CARD_REDEEM_SUCCESS:
      return { ...state, isLoading: false };
    case types.POST_SCRATCH_CARD_REDEEM_FAILURE:
      return { ...state, isLoading: false, isError: true };

    // ------------------- GET ALL MESSAGE --------------------------

    case types.GET_ALL_MESSAGE_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_ALL_MESSAGE_SUCCESS:
      return { ...state, isLoading: false, allMessage: payload };
    case types.GET_ALL_MESSAGE_FAILURE:
      return { ...state, isLoading: false, isError: true };

    // ------------------- Handle LOGOUT ------------------------------
    case types.LOGOUT:
      return { ...state, isAuth: false, user:{} };

    default:
      return state;
  }
};

export { reducer };
