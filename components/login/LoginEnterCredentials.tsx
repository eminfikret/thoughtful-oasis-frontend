import React, {useState} from "react";
import { View } from "react-native";
import Logo from "./LoginLogo";
import AppTextInput from "./LoginTextInput";
import AppButton from "../Button";
import PopUpNotification from "@/components/PopUpNotification";
import request from "@/api/request";
import {navigate} from "expo-router/build/global-state/routing";
import {saveToken} from "@/redux/slices/tokenSlice";
import {useDispatch} from "react-redux";

const LoginCredentials = () => {

   const dispatch = useDispatch();

   const [username, setUsername] = useState("");
   const [password, setPassword] = useState("");
   const [error, setError] = useState<string | null>(null);

   const handleLogin = async () => {
      setError(null);
      try {
         const response = await request({
            endpoint: "/api/v1/users/login/",
            method: "POST",
            data: {
               username: username,
               password: password,
            },
         });
         dispatch(saveToken(response.token));
         navigate("/home-feed");
      } catch (err: any) {
         setError(err.message || "Login failed");
      }
   };

   return (
      <View className="w-full">
         <View className="w-full max-w-sm mx-auto flex flex-col items-stretch">
            <Logo />
            <View style={{ marginTop: 16 }} className="w-full flex flex-col items-stretch">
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
                  className="bg-secondary-300 text-white rounded-full px-8 py-3 mt-6"
               />
            </View>
         </View>
      </View>
   );
};

export default LoginCredentials;
