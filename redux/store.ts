import { configureStore } from "@reduxjs/toolkit";
import { api } from "@/redux/api/api";

import authReducer from "@/redux/slices/authSlice";

export const store = configureStore({
   reducer: {
      auth: authReducer,
      [api.reducerPath]: api.reducer,
   },
   middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
         serializableCheck: false,
      }).concat(api.middleware)
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
