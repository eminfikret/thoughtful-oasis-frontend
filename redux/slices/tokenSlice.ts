import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface State {
  token: string
}

const initialState: State = {
   token: "",
};

const slice = createSlice({
   name: "token",
   initialState,
   reducers: {
      saveToken: (state, action: PayloadAction<string>) => {
         state.token = action.payload;
      }
   },
});

export const { saveToken } = slice.actions;
export default slice.reducer;
