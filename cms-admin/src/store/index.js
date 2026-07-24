import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import cmsReducer from './cmsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cms: cmsReducer,
  },
});
