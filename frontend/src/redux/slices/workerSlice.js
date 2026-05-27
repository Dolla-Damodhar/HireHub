import { createSlice } from '@reduxjs/toolkit';
import {
  AcceptWorkerJobAPI,
  GetWorkerActiveJobAPI,
  GetWorkerHistoryAPI,
  GetWorkerNotificationsAPI,
  RejectWorkerNotificationAPI,
  UpdateWorkerJobStatusAPI,
} from '../services/workerService';

const initialState = {
  notifications: [],
  activeJob: null,
  history: [],
  loading: false,
  error: null,
};

const workerSlice = createSlice({
  name: 'worker',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(GetWorkerNotificationsAPI.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(GetWorkerNotificationsAPI.fulfilled, (state, action) => {
        state.loading = false;
        state.notifications = action.payload || [];
      })
      .addCase(GetWorkerNotificationsAPI.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetWorkerActiveJobAPI.fulfilled, (state, action) => {
        state.activeJob = action.payload || null;
      })
      .addCase(GetWorkerHistoryAPI.fulfilled, (state, action) => {
        state.history = action.payload || [];
      })
      .addCase(AcceptWorkerJobAPI.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(RejectWorkerNotificationAPI.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(UpdateWorkerJobStatusAPI.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default workerSlice.reducer;
