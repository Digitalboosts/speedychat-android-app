import * as types from './actionTypes';

const initialState = {
  darkMode: false,
  serverUp:true
};

type Action = {
  type: string;
  payload?: any;
  serverUp: true;
  privacyContent:[],
  aboutContent:[],
};

const reducer = (state: any = initialState, action: Action) => {
  const {type, payload} = action;
  switch (type) {
    case types.TOGGLE_DARKMODE:
      return {...state, darkMode: payload};

    case types.SERVER_UP_REQUEST:
      // Handle OTP_VERIFICATION_REQUEST action
      return {...state, isLoading: true};
    case types.SERVER_UP_SUCCESS:
      // Handle OTP_VERIFICATION_REQUEST action
      return {...state, isLoading: false, serverUp: payload};
    case types.SERVER_UP_FAILURE:
      // Handle OTP_VERIFICATION_REQUEST action
      return {...state, isLoading: false, isError: true};


    case types.PRIVACY_CONTENT_REQUEST:
      // Handle OTP_VERIFICATION_REQUEST action
      return {...state, isLoading: true};
    case types.PRIVACY_CONTENT_SUCCESS:
      // Handle OTP_VERIFICATION_REQUEST action
      return {...state, isLoading: false, privacyContent: payload};
    case types.PRIVACY_CONTENT_FAILURE:
      // Handle OTP_VERIFICATION_REQUEST action
      return {...state, isLoading: false, isError: true};


    case types.ABOUT_CONTENT_REQUEST:
      // Handle OTP_VERIFICATION_REQUEST action
      return {...state, isLoading: true};
    case types.ABOUT_CONTENT_SUCCESS:
      // Handle OTP_VERIFICATION_REQUEST action
      return {...state, isLoading: false, aboutContent: payload};
    case types.ABOUT_CONTENT_FAILURE:
      // Handle OTP_VERIFICATION_REQUEST action
      return {...state, isLoading: false, isError: true};

    default:
      return state;
  }
};

export {reducer};
