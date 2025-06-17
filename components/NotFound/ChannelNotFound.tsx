import React, { FC } from "react";
import {Text, View, Image} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import tw from "@/utility/tw";
import {TopNavbar} from "@/components/TopNavbar/TopNavbar";

type ChannelNotFoundProps = { id: string | string[] }

export const ChannelNotFound: FC<ChannelNotFoundProps> = ({ id }) => {
   return (
      <SafeAreaView style={tw`flex flex-1 bg-primary-100`}>
         <TopNavbar
            topLeftItem={"back"}
            showSearchIcon={true}
         />

         <View style={tw`flex-1 text-center items-center justify-center bg-transparent px-6`}>
            <Image
               source={require("@/assets/images/logo_short.png")}
               style={tw`w-35 h-35 mb-4`}
               resizeMode="contain"
            />
            <Text >
               {`Channel with id "${Array.isArray(id) ? id.join(", ") : id}" does not exist...`}
            </Text>
         </View>
      </SafeAreaView>
   );
};