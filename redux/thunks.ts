import { createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "./store";

// Thunks allow for async operations to be performed alongside
// redux store manipulations. Useful when you want to fetch
// something and write it into store immediately  

// export const thunk = createAsyncThunk(
//    "name",
//    async (_, {getState }) => {
//       const _state = getState() as RootState;
//    }
// );