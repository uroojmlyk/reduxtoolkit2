// lib/store.ts
import { configureStore } from '@reduxjs/toolkit';
import counter from './slices/counterSlice'

export const makeStore = () => {
  return configureStore({
    reducer: {
        counter,
    },
  });
};

// Infer the type of the store for use in hooks and components
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];