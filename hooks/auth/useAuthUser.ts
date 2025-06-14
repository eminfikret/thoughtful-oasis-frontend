import { useEffect } from "react";
import { router } from "expo-router";
import { useAppSelector } from "@/redux/hooks";
import { selectUser } from "@/redux/selectors/authSelectors";
import { AppRoute } from "@/constants/routes";
import { User } from "@/schemas/userSchema";

export const useAuthUser = (): User | undefined => {
   const user = useAppSelector(selectUser);

   useEffect(() => {
      if (!user) {
         router.replace(AppRoute.Login);
      }
   }, [user]);

   return user;
};
