import { RootState } from "@/redux/store";

export const selectUser = (state: RootState) => {
   return state.auth.session?.user;
};
