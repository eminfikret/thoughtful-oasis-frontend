import React, {useState} from "react";
import { View } from "react-native";
import LoginBackground from "@/components/login/LoginBackground";
import LoginCredentials from "@/components/login/LoginEnterCredentials";
import WhiteContainer from "@/components/login/LoginWhiteContainer";
import LoginRegisterSwitch from "@/components/login/LoginRegistrationSwitch";
import RegistrationCredentials from "@/components/login/RegistrationEnterCredentials";

const LoginScreen = () => {

   const [currentScreen, setCurrentScreen] = useState<"login" | "register">("login");

   const handleSwitchSelect = (state: "login" | "register") => {
      setCurrentScreen(state);
   };

   return (
      <View className="flex-1 relative">
         <LoginBackground />
         <View className="absolute inset-0 z-10 flex justify-center items-center">
            <WhiteContainer className="w-11/12 max-w-md p-5 sm:p-8">
               {currentScreen === "login" ? (
                  <LoginCredentials />
               ) : (
                  <RegistrationCredentials />
               )}
               <LoginRegisterSwitch onSelect={handleSwitchSelect} />
            </WhiteContainer>
         </View>
      </View>
   );
};

export default LoginScreen;