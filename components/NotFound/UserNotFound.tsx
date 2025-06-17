import React, { FC } from "react";
import {Image, Text, View} from "react-native";
import tw from "@/utility/tw";

type UserNotFoundProps = { id: string | string[] }

export const UserNotFound: FC<UserNotFoundProps> = () => {
   return (
      <View style={tw`flex-1 text-center items-center justify-center bg-transparent px-6`}>
         <Image
            source={require("@/assets/images/logo_short.png")}
            style={tw`w-35 h-35 mb-4`}
            resizeMode="contain"
         />
         <Text style={tw`text-center text-base leading-relaxed`}>
              Hmm…{"\n"}we couldn’t find the user you were looking for.
         </Text>
      </View>
   );
};