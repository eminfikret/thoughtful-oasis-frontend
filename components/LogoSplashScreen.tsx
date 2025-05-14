import React from "react";
import { View, Image } from "react-native";

const LogoSplashScreen = () => {
   return (
      <View className="flex-1 bg-primary-100 justify-center items-center">
         <Image
            source={require("@/assets/images/logo_short.png")}
            className="w-40 h-40"
            resizeMode="contain"
         />
      </View>
   );
};

export default LogoSplashScreen;