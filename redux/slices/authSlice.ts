import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import {User} from "@/schemas/userSchema";
import {AuthTokens} from "@/schemas/authSchema";

export interface AuthSession extends AuthTokens {
    user: User;
}

export interface AuthState {
    session?: AuthSession;
}

const authSlice = createSlice({
   name: "auth",
   initialState: {} as AuthState,
   reducers: {
      saveSession: (state, action: PayloadAction<AuthSession>) => {
         state.session = action.payload;
      },
      clearSession: (state) => {
         delete state.session;
      },
   },
});

export const { saveSession, clearSession } = authSlice.actions;
export default authSlice.reducer;