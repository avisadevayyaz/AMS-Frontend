// import { configureStore } from "@reduxjs/toolkit";
// import reducer from "./reducer";
// import thunk from "redux-thunk";

// const middleware = [thunk];

// const store = configureStore({
//   reducer: reducer,
//   middleware: middleware,
// });

// export default store;

import { persistStore, persistReducer } from 'redux-persist';
import { configureStore } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage';
import rootReducer from './reducer';
// import thunk from "redux-thunk";
// const middleware = [thunk];

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['deviceAttendance'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  // middleware: middleware,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // serializableCheck: {
      //   ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      // },
      serializableCheck: false,
      immutableCheck: false,
    })

});

export const persistor = persistStore(store);
export default store;
