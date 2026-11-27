import {combineReducers, applyMiddleware, createStore} from 'redux';
import {thunk} from 'redux-thunk';
import {persistStore, persistReducer} from 'redux-persist';
import {reducer as AppReducer} from './appReducer/reducer';
import {reducer as AuthReducer} from './authReducer/reducer';
import {reducer as FileReducer} from './fileReducer/reducer';
import {reducer as ToolReducer} from './toolReducer/reducer';
import {reducer as DiscoverReducer} from './discoverReducer/reducer';


import AsyncStorage from '@react-native-async-storage/async-storage';

const rootReducer = combineReducers({
  AppReducer,
  AuthReducer,
  FileReducer,
  ToolReducer,
  DiscoverReducer
});

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = createStore(persistedReducer, applyMiddleware(thunk));

const persistor = persistStore(store);

export {store, persistor};
