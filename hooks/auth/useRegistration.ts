import {useRegisterMutation} from "@/redux/api/authApi";
import {RegisterRequest} from "@/schemas/authSchema";

export const useRegistration = () => {
   const [register, state] = useRegisterMutation();

   const handleRegister = async ({
      username,
      password,
      password2,
      email,
      firstName,
      lastName,
   }: RegisterRequest) => {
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
