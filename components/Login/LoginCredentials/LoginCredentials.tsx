import React, { useState } from "react";
import { View, Text } from "react-native";
import AppTextInput from "@/components/Login/LoginTextInput/LoginTextInput";
import { Button } from "@/components/Button/Button";
import { useLogin } from "@/hooks/auth/useLogin";
import PopUpNotification from "@/components/PopUpNotification";
import {
   loginCredentialsCheckErrorHandler,
   loginCredentialsStatusErrorHandler,
} from "@/utility/loginCredentialsErrorHandler";
import tw from "@/utility/tw";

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
         await handleLogin({ username, password }).catch(err => {
            const status: number = err.status;
            setCustomError(loginCredentialsStatusErrorHandler(status));
         });
      }
   };

   return (
      <View style={tw`w-full`}>
         <View style={tw`w-full max-w-sm mx-auto flex flex-col items-center`}>
            <View style={tw`mt-4 w-full flex flex-col items-stretch`}>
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
               <View style={tw`items-center`}>
                  <Button variant={"primary"} size={"large"} style={tw`w-82 h-14`} onPress={
                     async () => { await handleSubmit(); }}>
                     <Text style={tw`text-xl text-primary-100 font-vegur-bold`}>Log In</Text>
                  </Button>
               </View>
            </View>
         </View>
      </View>
   );
};

export default LoginCredentials;
