import * as types from './actionTypes';

const initialState = {
  discoverData: [],
  discoverBookmarkData: [],
  isLoading: false, // Ensure `isLoading` is initialized
};

type Action = {
  type: string;
  payload?: any;
};

const reducer = (state = initialState, action: Action) => {
  const {type, payload} = action;
  switch (type) {
    // AI SHORTS
    case types.ALL_DISCOVER_DATA_REQUEST:
      return {...state, isLoading: true};

    case types.ALL_DISCOVER_DATA_SUCCESS:
      return {
        ...state,
        isLoading: false,
        discoverData: [...state.discoverData, ...payload],
      };

    case types.ALL_DISCOVER_DATA_FAILURE:
      return {...state, isLoading: false};

    case 'UPDATE_DISCOVER_DATA':
      return {
        ...state,
        discoverData: payload, // Update discoverData in the store
      };

    // ALL SHORTS LIKED DATA
    case types.ALL_DATA_DISCOVER_BOOKMARK_REQUEST:
      return {...state, isLoading: true};

    case types.ALL_DATA_DISCOVER_BOOKMARK_SUCCESS:
      return {...state, isLoading: false, discoverBookmarkData: payload};

    case types.ALL_DATA_DISCOVER_BOOKMARK_FAILURE:
      return {...state, isLoading: false};

    case types.RESET_DISCOVER_DATA:
      return {...state, isLoading: false, discoverData: []};

    default:
      return state;
  }
};

export {reducer};
