import React, { useState, useRef } from "react";
import { View, Animated } from "react-native";
import LoginBackground from "@/components/Login/LoginBackground";
import LoginCredentials from "@/components/Login/LoginCredentials/LoginCredentials";
import WhiteContainer from "@/components/Login/LoginWhiteCard";
import LoginRegisterSwitch from "@/components/Login/LoginRegistrationSwitch/LoginRegisterSwitch";
import RegistrationCredentials from "@/components/Login/RegistrationCredentials/RegistrationCredentials";
import tw from "@/utility/tw";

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
      <View style={tw`flex-1 relative`}>
         <LoginBackground />
         <Animated.View
            style={[tw`absolute inset-0 z-10 flex justify-center items-center`, { opacity }]}
         >
            <WhiteContainer style={tw`w-11/12 max-w-md p-5 sm:p-8`}>
               {currentScreen === "login" ? <LoginCredentials /> : <RegistrationCredentials />}
               <LoginRegisterSwitch onSelect={handleSwitchSelect} />
            </WhiteContainer>
         </Animated.View>
      </View>
   );
};

export default LoginScreen;