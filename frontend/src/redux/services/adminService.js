import { createAsyncThunk } from '@reduxjs/toolkit';
import { hirehubAPI } from '../commonAxios';

const getErrorPayload = (error) => {
  const errorMessage = error.response?.data?.message || error.response?.data?.error || error?.message || error?.error || 'Something went wrong';
  return error.response?.data || errorMessage;
};

export const GetUnverifiedUsersAPI = createAsyncThunk(
  'admin/GetUnverifiedUsersAPI',
  async (_, { rejectWithValue }) => {
    try {
      const response = await hirehubAPI.get('/admin/unverified');
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const GetAssignedWorkersAPI = createAsyncThunk(
  'admin/GetAssignedWorkersAPI',
  async (_, { rejectWithValue }) => {
    try {
      const response = await hirehubAPI.get('/admin/assigned-workers');
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const VerifyUserAPI = createAsyncThunk(
  'admin/VerifyUserAPI',
  async (id, { rejectWithValue }) => {
    try {
      const response = await hirehubAPI.post('/admin/verify', { id });
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const RejectUserAPI = createAsyncThunk(
  'admin/RejectUserAPI',
  async (id, { rejectWithValue }) => {
    try {
      const response = await hirehubAPI.post('/admin/reject', { id });
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);
