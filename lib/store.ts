
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './slices/counterSlice';

export const apnaStore = () => {
  return configureStore({
    reducer: {
      counter: counterReducer,
    },
  });
};