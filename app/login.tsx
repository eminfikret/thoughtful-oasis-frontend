import React, { useState, useRef } from "react";
import { View, Animated } from "react-native";
import LoginBackground from "@/components/login/LoginBackground";
import LoginCredentials from "@/components/login/LoginEnterCredentials";
import WhiteContainer from "@/components/login/LoginWhiteContainer";
import LoginRegisterSwitch from "@/components/login/LoginRegistrationSwitch";
import RegistrationCredentials from "@/components/login/RegistrationEnterCredentials";

const LoginScreen = () => {
   const [currentScreen, setCurrentScreen] = useState<"login" | "register">("login");
   const opacity = useRef(new Animated.Value(1)).current;

   const handleSwitchSelect = (state: "login" | "register") => {
      Animated.timing(opacity, {
         toValue: 0,
         duration: 200,
         useNativeDriver: true,
      }).start(() => {
         setCurrentScreen(state);
         Animated.timing(opacity, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
         }).start();
      });
   };

   return (
      <View className="flex-1 relative">
         <LoginBackground />
         <Animated.View
            style={[{ opacity }, { position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }]}
            className="z-10 flex justify-center items-center"
         >
            <WhiteContainer className="w-11/12 max-w-md p-5 sm:p-8">
               {currentScreen === "login" ? <LoginCredentials /> : <RegistrationCredentials />}
               <LoginRegisterSwitch onSelect={handleSwitchSelect} />
            </WhiteContainer>
         </Animated.View>
      </View>
   );
};

export default LoginScreen;