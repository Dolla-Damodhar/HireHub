import { createAsyncThunk } from '@reduxjs/toolkit';
import { hirehubAPI } from '../commonAxios';

const getErrorPayload = (error) => {
  const errorMessage = error.response?.data?.message || error.response?.data?.error || error?.message || error?.error || 'Something went wrong';
  return error.response?.data || errorMessage;
};

export const LoginAPI = createAsyncThunk(
  'auth/LoginAPI',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await hirehubAPI.post('/auth/login', payload);
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const RegisterAPI = createAsyncThunk(
  'auth/RegisterAPI',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await hirehubAPI.post('/auth/register', payload);
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);
