import { configureStore } from '@reduxjs/toolkit';
import { dashboardReducer } from '../slices/dashboardSlice';
import { uiReducer } from '../slices/uiSlice';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    dashboard: dashboardReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
