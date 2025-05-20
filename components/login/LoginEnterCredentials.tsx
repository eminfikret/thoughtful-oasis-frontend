import React, {useState} from "react";
import { View } from "react-native";
import AppTextInput from "./LoginTextInput";
import AppButton from "../Button";
import {useLogin} from "@/hooks/auth/useLogin";
import PopUpNotification from "@/components/PopUpNotification";
import {
   loginCredentialsCheckErrorHandler,
} from "@/utility/loginCredentialsErrorHandler";

const LoginCredentials = () => {
   const [username, setUsername] = useState("");
   const [password, setPassword] = useState("");

   const { handleLogin } = useLogin();
   const [customError, setCustomError] = useState<string | null>(null);

   const handleSubmit = async () => {
      setCustomError(null);
      await new Promise(resolve => setTimeout(resolve, 0));
      const credentialsCheck = loginCredentialsCheckErrorHandler(username, password);
      if (credentialsCheck) {
         setCustomError(credentialsCheck);
      } else {
         await handleLogin({username, password}).catch(err => {
            setCustomError(err.data.error);
         });
      }
   };

   return (
      <View className="w-full">
         <View className="w-full max-w-sm mx-auto flex flex-col items-center">
            <View className="mt-4 w-full flex flex-col items-stretch">
               <AppTextInput
                  label="Username"
                  placeholder="Enter your username"
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={username}
                  onChangeText={setUsername}
               />
               <AppTextInput
                  label="Password"
                  placeholder="Enter your password"
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
               />
               {customError && (
                  <PopUpNotification text={customError} type={"error"} />
               )}
               <AppButton
                  title="Log In"
                  onPress={async () => {
                     await handleSubmit();
                  }}
                  className="rounded-full bg-secondary-300 text-white px-8 py-3 text-lg
                  font-vegur-bold items-center shadow-md"
               />
            </View>
         </View>
      </View>
   );
};

export default LoginCredentials;
