import {configureStore} from '@reduxjs/toolkit';
import commonData from './commonDataSlice';
import appSettings from './appSettingsSlice';
import authRedux from './authSlice';
import toastNotification from './toastNotificationSlice';
//åimport { authApi } from 'config/services/authAPI';

export const store = configureStore({
  reducer: {
    commonData,
    appSettings,
    authRedux,
    toastNotification,
    //rquery
    /* [authApi.reducerPath]: authApi.reducer, */
  },
  /* middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat([
      authApi.middleware,
    ]), */
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
