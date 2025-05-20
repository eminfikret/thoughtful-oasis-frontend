import {RegisterRequestDto} from "@/types/auth";
import {useRegisterMutation} from "@/redux/api/authApi";

export const useRegistration = () => {
   const [register, state] = useRegisterMutation();

   const handleRegister = async ({
      username,
      password,
      password2,
      email,
      firstName,
      lastName,
   }: RegisterRequestDto) => {
      return await register({
         username,
         password,
         password2,
         email,
         firstName,
         lastName,
      }).unwrap();
   };

   return {
      handleRegister,
      ...state,
   };
};
