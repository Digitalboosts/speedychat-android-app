// -------------------------------------------------------------------------------------------------------------------------------------
// Author: Sourav Kumar
// Date: 11-12-2023
// -------------------------------------------------------------------------------------------------------------------------------------

import axios from "axios";
import * as types from "./actionTypes";
import config from '../../../../config/index';
const API_KEY = config.REACT_APP_API_BASE_URL;


export const toggleDarkMode = (state: any) => {
  return {
    type: types.TOGGLE_DARKMODE,
    payload: state,
  };
};

//   GET AD DETAILS
export const serverStatusCheck = () => dispatch => {
  dispatch({ type: types.SERVER_UP_REQUEST });

  return axios
    .get(`${API_KEY}app/`)
    .then(res => {
      dispatch({
        type: types.SERVER_UP_SUCCESS,
        payload: res.data,
      }); // Assuming the balance is present in the response
      return res.data;
    })
    .catch(err => {
      dispatch({ type: types.SERVER_UP_FAILURE });
      throw err;
    });
};


//   GET PRIVACY POLICY CONTENT DETAILS
export const gtPrivacyPolicyContent = () => dispatch => {
  dispatch({ type: types.PRIVACY_CONTENT_REQUEST });

  return axios
    .get(`${API_KEY}get/pagecontent/?page_name=privacyPolicy`)
    .then(res => {
      console.log("gtPrivacyPolicyContent:",res)
      dispatch({
        type: types.PRIVACY_CONTENT_SUCCESS,
        payload: res,
      });
      return res;
    })
    .catch(err => {
      dispatch({ type: types.PRIVACY_CONTENT_FAILURE });
      throw err;
    });
};

//   GET PRIVACY POLICY CONTENT DETAILS
export const gtAboutUsContent = (token) => dispatch => {
  dispatch({ type: types.ABOUT_CONTENT_REQUEST });

  return axios
    .get(`${API_KEY}get/pagecontent/?page_name=aboutus`, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then(res => {
      console.log("gtAboutUsContent:", res);
      dispatch({
        type: types.ABOUT_CONTENT_SUCCESS,
        payload: res.data,
      });
      return res;
    })
    .catch(err => {
      dispatch({ type: types.ABOUT_CONTENT_FAILURE });
      throw err;
    });
};
