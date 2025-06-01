import React from "react";
import { View, Text } from "react-native";

import tw from "@/utility/tw";
import { VoteType, VoteSchema } from "@/schemas/voteSchema";

import CrossIcon from "@/assets/icons/CrossIcon";
import CheckIcon from "@/assets/icons/CheckIcon";

import { Button } from "@/components/Button/Button";

interface VoteToggleProps {
    upvotes: number;
    downvotes: number;
    userVote?: VoteType;
    onUpvote: () => void;
    onDownvote: () => void;
}

export const VoteToggle = ({
   upvotes = 0,
   downvotes = 0,
   userVote,
   onUpvote,
   onDownvote,
}: VoteToggleProps) => {
   return (
      <View style={tw`flex-row items-center bg-primary-200 rounded-full`}>
         <Button
            variant="secondary"
            size="small"
            onPress={() => {
               onDownvote();
            }}
            style={tw.style(
               "rounded-r-none rounded-l-full h-9",
               userVote === VoteSchema.enum.downvote ? "bg-secondary-200" : "bg-primary-200"
            )}
         >
            <CrossIcon
               width={15}
               height={15}
               fill={tw.color(
                  userVote === VoteSchema.enum.downvote ? "bg-secondary-100" : "bg-secondary-300"
               )} />
            <Text style={tw`font-vegur-bold text-lg text-white`}>{downvotes}</Text>
         </Button>

         <Button
            variant="secondary"
            size="small"
            onPress={() => {
               onUpvote();
            }}
            style={tw.style(
               "rounded-l-none rounded-r-full h-9",
               userVote === VoteSchema.enum.upvote ? "bg-secondary-200" : "bg-primary-200"
            )}
         >
            <CheckIcon
               width={20}
               height={24}
               fill={tw.color(
                  userVote === VoteSchema.enum.upvote ? "bg-secondary-100" : "bg-secondary-300"
               )} />
            <Text style={tw`font-vegur-bold text-lg text-white`}>{upvotes}</Text>
         </Button>
      </View>
   );
};
