import React from "react";
import { View, Text, Image } from "react-native";
import tw from "@/utility/tw";

const Logo = () => {

   return (
      <View style={tw`flex flex-row items-center gap-2`}>
         <Image
            source={require("@/assets/images/logo_short.png")}
            style={tw`w-12 h-12 resize-contain`}
         />
         <View style={tw`flex flex-col`}>
            <Text style={tw`font-vegur-bold text-2xl text-black`}>Thoughtful</Text>
            <Text style={tw`font-vegur-bold text-2xl text-black`}>Oasis</Text>
         </View>
      </View>
   );
};

export default Logo;
