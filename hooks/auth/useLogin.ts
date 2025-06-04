import { router } from "expo-router";

import { AppRoute } from "@/constants/routes";
import { useLoginMutation } from "@/redux/api/authApi";
import { saveSession } from "@/redux/slices/authSlice";
import {useAppDispatch} from "@/redux/hooks";
import {LoginRequest} from "@/schemas/authSchema";

export const useLogin = () => {
   const dispatch = useAppDispatch();
   const [login, state] = useLoginMutation();

   const handleLogin = async ({
      username,
      password
   }: LoginRequest) => {
      await login({
         username,
         password
      }).unwrap().then(res => {
         dispatch(saveSession(res));
         router.replace(AppRoute.Home);
      });
   };

   return {
      handleLogin,
      ...state,
   };
};
