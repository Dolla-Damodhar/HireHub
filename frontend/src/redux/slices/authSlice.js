import { createSlice } from '@reduxjs/toolkit';
import { LoginAPI, RegisterAPI } from '../services/authService';

const initialState = {
  user: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.error = null;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(LoginAPI.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(LoginAPI.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
      })
      .addCase(LoginAPI.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(RegisterAPI.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(RegisterAPI.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(RegisterAPI.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
