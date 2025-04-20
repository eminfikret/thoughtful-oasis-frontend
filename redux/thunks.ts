import { createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "./store";

// Thunks allow for async operations to be performed alongise
// redux store maniupulations. Useful when you want to fetch 
// something and write it into store immediately  

export const thunk = createAsyncThunk(
    'name',
    async (_, { dispatch, getState }) => {
        const state = getState() as RootState;
    }
)