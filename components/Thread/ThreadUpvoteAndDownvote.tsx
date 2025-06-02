import CrossIcon from "@/assets/icons/CrossIcon";
import CheckIcon from "@/assets/icons/CheckIcon";
import { Button } from "@/components/Button/Button";
import React from "react";
import { View, Text } from "react-native";
import tw from "@/utility/tw";
import {VoteType} from "@/schemas/voteSchema";

interface PostCardActionsProps {
   id: number;
   agrees: number;
   disagrees: number;
   onAgree: (id: number) => void;
   onDisagree: (id: number) => void;
   vote?: VoteType;
}

export const ThreadUpvoteAndDownvote = ({
   id,
   agrees,
   disagrees,
   onAgree,
   onDisagree,
   vote,
}: PostCardActionsProps) => {
   return (
      <View style={tw`flex-row items-center justify-between`}>
         <View style={tw`flex-row items-center justify-between gap-2`}>
            <View style={tw`flex-row items-center bg-transparent rounded-full h-9`}>
               <Button
                  variant="secondary"
                  size="small"
                  onPress={() =>onDisagree(id)}
                  style={tw.style(
                     "bg-transparent",
                  )}
               >
                  <CrossIcon
                     width={20}
                     height={20}
                     fill={tw.color(
                        vote === "downvote" ? "secondary-200" : "primary-300"
                     )}
                  />
                  <Text style={tw.style("font-vegur-bold text-lg",
                     { color: tw.color(vote === "downvote" ? "secondary-200" : "primary-300") }
                  )}>{disagrees}</Text>
               </Button>

               <Button
                  variant="secondary"
                  size="small"
                  onPress={() => {onAgree(id);}}
                  style={tw.style(
                     "bg-transparent",
                  )}
               >
                  <CheckIcon
                     width={24}
                     height={24}
                     fill={tw.color(vote === "upvote" ? "secondary-200" : "primary-300")}
                  />
                  <Text style={tw.style("font-vegur-bold text-lg",
                     { color: tw.color(vote === "upvote" ? "secondary-200" : "primary-300") }
                  )}>{agrees}</Text>
               </Button>
            </View>
         </View>
      </View>
   );
};