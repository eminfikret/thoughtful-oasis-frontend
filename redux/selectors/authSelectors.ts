import { RootState } from "@/redux/store";
import {User} from "@/schemas/userSchema";

export const selectUser = (state: RootState): User | undefined => {
   return state.auth.session?.user;
};
