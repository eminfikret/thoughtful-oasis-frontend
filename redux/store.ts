import { configureStore } from "@reduxjs/toolkit";
import sliceReducer from "./slices/slice";
import tokenReducer from "@/redux/slices/tokenSlice";

export const store = configureStore({
   reducer: {
      auth: tokenReducer,
   },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
