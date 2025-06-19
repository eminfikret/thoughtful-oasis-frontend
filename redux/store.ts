import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { api } from "@/redux/api/api";
import authReducer from "@/redux/slices/authSlice";

const appReducer = combineReducers({
   auth: authReducer,
   [api.reducerPath]: api.reducer,
});

const rootReducer = (state: any, action: any) => {
   if (action.type === "RESET_STORE") {
      state = undefined;
   }
   return appReducer(state, action);
};

export const store = configureStore({
   reducer: rootReducer,
   middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
         serializableCheck: false,
      }).concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;