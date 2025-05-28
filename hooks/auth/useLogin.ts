import { router } from "expo-router";

import { AppRoutes } from "@/constants/routes";
import { useLoginMutation } from "@/redux/api/authApi";
import { saveSession } from "@/redux/slices/authSlice";
import { LoginRequestDto } from "@/types/auth";
import { useAppDispatch } from "@/redux/hooks";

export const useLogin = () => {
   const dispatch = useAppDispatch();
   const [login, state] = useLoginMutation();

   const handleLogin = async ({
      username,
      password
   }: LoginRequestDto) => {
      await login({
         username,
         password
      }).unwrap().then(res => {
         dispatch(saveSession(res));
         router.replace(AppRoutes.Home);
      });
   };

   return {
      handleLogin,
      ...state,
   };
};
