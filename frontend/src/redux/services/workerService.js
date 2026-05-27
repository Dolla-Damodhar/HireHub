import { createAsyncThunk } from '@reduxjs/toolkit';
import { hirehubAPI } from '../commonAxios';

const getErrorPayload = (error) => {
  const errorMessage = error.response?.data?.message || error.response?.data?.error || error?.message || error?.error || 'Something went wrong';
  return error.response?.data || errorMessage;
};

export const GetWorkerNotificationsAPI = createAsyncThunk(
  'worker/GetWorkerNotificationsAPI',
  async (workerId, { rejectWithValue }) => {
    try {
      const response = await hirehubAPI.get(`/worker/notifications/${workerId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const GetWorkerActiveJobAPI = createAsyncThunk(
  'worker/GetWorkerActiveJobAPI',
  async (workerId, { rejectWithValue }) => {
    try {
      const response = await hirehubAPI.get(`/worker/active-job/${workerId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const GetWorkerHistoryAPI = createAsyncThunk(
  'worker/GetWorkerHistoryAPI',
  async (workerId, { rejectWithValue }) => {
    try {
      const response = await hirehubAPI.get(`/worker/history/${workerId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const AcceptWorkerJobAPI = createAsyncThunk(
  'worker/AcceptWorkerJobAPI',
  async ({ jobId, workerId }, { rejectWithValue }) => {
    try {
      const response = await hirehubAPI.post('/jobs/accept', { job_id: jobId, worker_id: workerId });
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const MarkWorkerNotificationReadAPI = createAsyncThunk(
  'worker/MarkWorkerNotificationReadAPI',
  async (id, { rejectWithValue }) => {
    try {
      const response = await hirehubAPI.post('/worker/notifications/read', { id });
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const RejectWorkerNotificationAPI = createAsyncThunk(
  'worker/RejectWorkerNotificationAPI',
  async ({ notificationId, workerId }, { rejectWithValue }) => {
    try {
      const response = await hirehubAPI.post('/worker/notifications/reject', { id: notificationId, worker_id: workerId });
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const UpdateWorkerJobStatusAPI = createAsyncThunk(
  'worker/UpdateWorkerJobStatusAPI',
  async ({ jobId, workerId, status }, { rejectWithValue }) => {
    try {
      const response = await hirehubAPI.post('/jobs/update-status', { job_id: jobId, worker_id: workerId, status });
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);
