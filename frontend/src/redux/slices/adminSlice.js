import { createSlice } from '@reduxjs/toolkit';
import {
  GetAssignedWorkersAPI,
  GetUnverifiedUsersAPI,
  RejectUserAPI,
  VerifyUserAPI,
} from '../services/adminService';

const initialState = {
  unverifiedOwners: [],
  unverifiedWorkers: [],
  assignedWorkers: [],
  loading: false,
  error: null,
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(GetUnverifiedUsersAPI.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(GetUnverifiedUsersAPI.fulfilled, (state, action) => {
        state.loading = false;
        state.unverifiedOwners = action.payload?.owners || [];
        state.unverifiedWorkers = action.payload?.workers || [];
      })
      .addCase(GetUnverifiedUsersAPI.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetAssignedWorkersAPI.fulfilled, (state, action) => {
        state.assignedWorkers = action.payload || [];
      })
      .addCase(VerifyUserAPI.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(RejectUserAPI.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default adminSlice.reducer;
