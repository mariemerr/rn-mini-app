import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../slices/authSlice';
import productsReducer from '../slices/productsSlice';
import modalReducer from '../slices/modalSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    modal: modalReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
