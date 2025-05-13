import React from "react";
import { View, Text, Image } from "react-native";

const Logo = () => {

   return (
      <View className="flex flex-row items-center gap-2">
         <Image
            source={require("@/assets/images/logo_short.png")}
            className="w-12 h-12 resize-contain"
         />
         <View className="flex flex-col">
            <Text className="font-vegur-bold text-2xl text-black">Thoughtful</Text>
            <Text className="font-vegur-bold text-2xl text-black">Oasis</Text>
         </View>
      </View>
   );
};

export default Logo;
