import React from "react";
import { View, Text } from "react-native";
import tw from "@/utility/tw";
import { Button } from "@/components/Button/Button";
import DotsIcon from "@/assets/icons/DotsIcon";
import CrossIcon from "@/assets/icons/CrossIcon";
import CheckIcon from "@/assets/icons/CheckIcon";
import ChatIcon from "@/assets/icons/ChatIcon";
import {VoteType} from "@/schemas/postSchema";

interface PostCardActionsProps {
    agrees: number;
    disagrees: number;
    onAgree: () => void;
    onDisagree: () => void;
    onComment: () => void;
    onMore: () => void;
    vote?: VoteType;
}

export const PostCardActions = ({
   agrees,
   disagrees,
   onAgree,
   onDisagree,
   onComment,
   onMore,
   vote,
}: PostCardActionsProps) => {
   return (
      <View style={tw`flex-row items-center justify-between`}>
         <View style={tw`flex-row items-center justify-between gap-2`}>
            <View style={tw`flex-row items-center bg-primary-200 rounded-full h-9`}>
               <Button
                  variant="secondary"
                  size="small"
                  onPress={() => {
                     onDisagree();
                  }}
                  style={tw.style(
                     "rounded-r-none rounded-l-full",
                     vote === "disagree" ? "bg-secondary-200" : "bg-primary-200"
                  )}
               >
                  <CrossIcon
                     width={15}
                     height={15}
                     fill={tw.color(
                        vote === "disagree" ? "bg-secondary-100" : "bg-secondary-300"
                     )} />
                  <Text style={tw`font-vegur-bold text-lg text-white`}>{disagrees}</Text>
               </Button>

               <Button
                  variant="secondary"
                  size="small"
                  onPress={() => {
                     onAgree();
                  }}
                  style={tw.style(
                     "rounded-l-none rounded-r-full",
                     vote === "agree" ? "bg-secondary-200" : "bg-primary-200"
                  )}
               >
                  <CheckIcon
                     width={20}
                     height={24}
                     fill={tw.color(
                        vote === "agree" ? "bg-secondary-100" : "bg-secondary-300"
                     )} />
                  <Text style={tw`font-vegur-bold text-lg text-white`}>{agrees}</Text>
               </Button>
            </View>
          
            <Button
               variant="secondary"
               size="small"
               style={tw`items-center justify-center rounded-full bg-primary-200 w-9 h-9`}
               onPress={onComment}
            >
               <ChatIcon
                  width={20}
                  height={20}
                  fill={tw.color("bg-secondary-200")} />
            </Button>
         </View>

         <Button
            variant="secondary"
            size="small"
            style={tw`items-center justify-center rounded-full bg-primary-200 w-9 h-9`}
            onPress={onMore}
         >
            <DotsIcon
               width={35}
               height={35}
               fill={tw.color("bg-secondary-200")} />
         </Button>
      </View>
   );
};
