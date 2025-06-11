import {router} from "expo-router";

import {useAppSelector} from "@/redux/hooks";
import {selectUser} from "@/redux/selectors/authSelectors";

import {AppRoute} from "@/constants/routes";
import {User} from "@/schemas/userSchema";

export const useAuthUser = (): User => {
   const user = useAppSelector(selectUser);
   if (!user) {
      router.replace(AppRoute.Login);
      throw new Error("Redirecting to login due to missing user");
   }
   return user;
};