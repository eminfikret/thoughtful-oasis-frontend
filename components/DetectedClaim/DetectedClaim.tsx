import ArrowLeftIcon from "@/assets/icons/ArrowLeftIcon";
import React, { FC } from "react";
import { View, Text, FlatList, Pressable } from "react-native";
import * as Linking from "expo-linking";
import tw from "@/utility/tw";

type Source = {
   url: string;
   title: string,
   date: string
}

type DetectedClaimProps = {
   enumeration: number
   verdict: "supported" | "contradicted" | "not found",
   content: string,
   sources: Source[]
};

const ARROW_SIZE: number = 20;

export const DetectedClaim: FC<DetectedClaimProps> = ({
   enumeration,
   verdict,
   content,
   sources
}) => {
   return (
      <View style={tw`flex flex-col bg-primary-100 w-full p-2`}>
         <View style={tw`flex flex-row w-full items-start m-2`}>
            <Text style={tw`text-3xl font-vegur-bold text-secondary-100 mr-2`}>
               {enumeration}.
            </Text>
            <View style={tw`flex flex-col flex-1 items-start`}>
               <Text style={tw`text-secondary-300 pt-1 mb-1 pr-1`}>{content}</Text>
               <View style={tw`flex flex-row`}>
                  <Text style={tw`font-vegur-medium text-xl text-secondary-300`}>Verdict: </Text>
                  <Text style={tw.style(
                     "text-xl font-vegur-bold uppercase",
                     verdict === "supported" ? "text-truthy" : "",
                     verdict === "contradicted" ? "text-falsey" : "",
                     verdict === "not found" ? "text-grey-100" : ""
                  )}>{verdict}</Text>
               </View>
            </View>
         </View>
         <FlatList
            data={sources}
            renderItem={(payload) => (
               <Pressable
                  style={tw`flex flex-row bg-primary-200 rounded-lg p-2 mb-1 justify-between outline-none`}
                  onPress={() => Linking.openURL(payload.item.url)}
               >
                  <Text>
                     <Text style={tw`font-vegur-medium`}>{payload.item.title}</Text>
                     <Text>{" " + payload.item.date}</Text>
                  </Text>
                  <ArrowLeftIcon
                     width={ARROW_SIZE}
                     height={ARROW_SIZE}
                     fill={tw.color("bg-secondary-300")}
                     transform={"scale(-1,1)"}
                  />
               </Pressable>
            )}
         />
      </View>
   );
};