// -------------------------------------------------------------------------------------------------------------------------------------
// Author: Sourav Kumar
// Date: 11-12-2023
// -------------------------------------------------------------------------------------------------------------------------------------

import axios from 'axios';
import * as types from './actionTypes';

import config from '../../../../config/index';
const API_KEY = config.REACT_APP_API_BASE_URL;

export const getDiscoverData =
  (token: any, limit: any, newLimit: any) => dispatch => {
    console.log('tokenget:', token);
    dispatch({type: types.ALL_DISCOVER_DATA_REQUEST});
    return (
      axios
        // .get(`${API_KEY}get/aishorts/news/?limit=${limit}`, {
        .get(
          `${API_KEY}get/aishorts/news/?limit=${limit}&finallimit=${newLimit}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        )
        .then(res => {
          console.log('getDiscoverDataResponse:', res);
          dispatch({
            type: types.ALL_DISCOVER_DATA_SUCCESS,
            payload: res?.data?.data,
          });
          return res;
        })
        .catch(err => {
          console.log('getDiscoverDataError:', err);
          dispatch({type: types.ALL_DISCOVER_DATA_FAILURE});
          throw err;
        })
    );
  };

export const getDiscoverBookmarkData = (token: any) => dispatch => {
  dispatch({type: types.ALL_DATA_DISCOVER_BOOKMARK_REQUEST});
  return axios
    .get(`${API_KEY}get/likes/favourate/data/?version=16`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('getDiscoverBookmarkDataResponse:', res);
      dispatch({
        type: types.ALL_DATA_DISCOVER_BOOKMARK_SUCCESS,
        payload: res?.data?.data,
      });
      return res;
    })
    .catch(err => {
      console.log('getDiscoverBookmarkDataError:', err);
      dispatch({type: types.ALL_DATA_DISCOVER_BOOKMARK_FAILURE});
      throw err;
    });
};

// Action Creator
export const resetDiscoverData = () => dispatch => {
  dispatch({type: types.RESET_DISCOVER_DATA});
};
