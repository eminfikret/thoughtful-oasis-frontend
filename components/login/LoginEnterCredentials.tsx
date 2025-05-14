import React, {useState} from "react";
import { View } from "react-native";
import Logo from "./LoginLogo";
import AppTextInput from "./LoginTextInput";
import AppButton from "../Button";
import PopUpNotification from "@/components/PopUpNotification";
import requestApiHandler from "@/utility/requestApiHandler";
import {loginCredentialsStatusErrorHandler , loginCredentialsCheckErrorHandler} from "@/utility/loginCredentialsErrorHandler";
import {saveToken} from "@/redux/slices/tokenSlice";
import {useDispatch} from "react-redux";
import {useRouter} from "expo-router";

const LoginCredentials = () => {

   const dispatch = useDispatch();

   const router = useRouter();
   const [username, setUsername] = useState("");
   const [password, setPassword] = useState("");
   const [error, setError] = useState<string | null>(null);

   const handleLogin = async () => {
      setError(null);
      await new Promise(resolve => setTimeout(resolve, 0));
      const credentialsCheck = loginCredentialsCheckErrorHandler(username, password);
      if (credentialsCheck) {
         setError(credentialsCheck);
      } else {
         try {
            const response = await requestApiHandler({
               endpoint: "/api/v1/users/login/",
               method: "POST",
               data: {
                  username: username,
                  password: password,
               },
            });
            dispatch(saveToken(response.token));
            router.push("/home-feed");
         } catch (err: any) {
            setError(loginCredentialsStatusErrorHandler(err));
         }
      }
   };

   return (
      <View className="w-full">
         <View className="w-full max-w-sm mx-auto flex flex-col items-center">
            <Logo />
            <View className="mt-6 w-full flex flex-col items-stretch">
               <AppTextInput
                  label="Username"
                  placeholder="Enter your username"
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={username}
                  onChangeText={setUsername}
               />
               <View className="mt-4" />
               <AppTextInput
                  label="Password"
                  placeholder="Enter your password"
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
               />
               {error && (
                  <PopUpNotification text={error} type={"error"} />
               )}
               <AppButton
                  title="Log In"
                  onPress={() => {
                     handleLogin();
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
