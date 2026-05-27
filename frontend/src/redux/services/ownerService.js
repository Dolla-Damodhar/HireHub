import { createAsyncThunk } from '@reduxjs/toolkit';
import { hirehubAPI } from '../commonAxios';

const getErrorPayload = (error) => {
  const errorMessage = error.response?.data?.message || error.response?.data?.error || error?.message || error?.error || 'Something went wrong';
  return error.response?.data || errorMessage;
};

export const GetOwnerJobsAPI = createAsyncThunk(
  'owner/GetOwnerJobsAPI',
  async (ownerId, { rejectWithValue }) => {
    try {
      const response = await hirehubAPI.get(`/owner/jobs/${ownerId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const GetOwnerNotificationsAPI = createAsyncThunk(
  'owner/GetOwnerNotificationsAPI',
  async (ownerId, { rejectWithValue }) => {
    try {
      const response = await hirehubAPI.get(`/owner/notifications/${ownerId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const CreateNewRequestAPI = createAsyncThunk(
  'owner/CreateNewRequestAPI',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await hirehubAPI.post('/jobs/create', payload);
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const PayWorkerAPI = createAsyncThunk(
  'owner/PayWorkerAPI',
  async (jobId, { rejectWithValue }) => {
    try {
      const response = await hirehubAPI.post('/jobs/pay', { job_id: jobId });
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const MarkOwnerNotificationReadAPI = createAsyncThunk(
  'owner/MarkOwnerNotificationReadAPI',
  async ({ id, ownerId }, { rejectWithValue }) => {
    try {
      const response = await hirehubAPI.post('/owner/notifications/read', { id, owner_id: ownerId });
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);
