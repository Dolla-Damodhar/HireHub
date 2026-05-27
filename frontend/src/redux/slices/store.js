import { configureStore } from '@reduxjs/toolkit';
import adminReducer from './adminSlice';
import authReducer from './authSlice';
import ownerReducer from './ownerSlice';
import workerReducer from './workerSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    admin: adminReducer,
    owner: ownerReducer,
    worker: workerReducer,
  },
});
