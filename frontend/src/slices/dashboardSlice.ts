import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { DashboardStats, fetchDashboardStats } from '../services/dashboardService';

type DashboardState = {
  stats: DashboardStats | null;
  loading: boolean;
  error: string | null;
};

const initialState: DashboardState = {
  stats: null,
  loading: false,
  error: null,
};

export const loadDashboard = createAsyncThunk('dashboard/load', async () => {
  return fetchDashboardStats();
});

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadDashboard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadDashboard.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload;
      })
      .addCase(loadDashboard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load dashboard';
      });
  },
});

export const dashboardReducer = dashboardSlice.reducer;
