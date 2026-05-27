import { createSlice } from '@reduxjs/toolkit';
import {
  CreateNewRequestAPI,
  GetOwnerJobsAPI,
  GetOwnerNotificationsAPI,
  MarkOwnerNotificationReadAPI,
  PayWorkerAPI,
} from '../services/ownerService';

const initialState = {
  jobs: [],
  notifications: [],
  loading: false,
  error: null,
};

const ownerSlice = createSlice({
  name: 'owner',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(GetOwnerJobsAPI.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(GetOwnerJobsAPI.fulfilled, (state, action) => {
        state.loading = false;
        state.jobs = action.payload || [];
      })
      .addCase(GetOwnerJobsAPI.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetOwnerNotificationsAPI.fulfilled, (state, action) => {
        state.notifications = action.payload || [];
      })
      .addCase(CreateNewRequestAPI.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(PayWorkerAPI.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(MarkOwnerNotificationReadAPI.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default ownerSlice.reducer;
