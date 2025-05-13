import React from "react";
import { View } from "react-native";
import LoginBackground from "@/components/login/login-background";
import LoginCredentials from "@/components/login/login-enter-credentials";
import WhiteContainer from "@/components/login/login-white-container";

const LoginScreen = () => {
   return (
      <View className="flex-1 relative">
         <LoginBackground />
         <View className="absolute inset-0 z-10 flex justify-center items-center">
            <WhiteContainer className="w-11/12 max-w-md p-5 sm:p-8">
               <LoginCredentials />
            </WhiteContainer>
         </View>
      </View>
   );
};

export default LoginScreen;