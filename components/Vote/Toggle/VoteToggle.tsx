import React from "react";
import {View, Text} from "react-native";

import tw from "@/utility/tw";

import CrossIcon from "@/assets/icons/CrossIcon";
import CheckIcon from "@/assets/icons/CheckIcon";
import {Button} from "@/components/Button/Button";
import {PostId} from "@/schemas/postSchema";

interface VoteToggleProps {
   id: PostId;
   voted: boolean;
   upvotes: number;
   downvotes: number;
   isUpvote: boolean | undefined;
   isVoting: boolean;
   onUpvote: (postId: PostId) => void;
   onDownvote: (postId: PostId) => void;
}

export const VoteToggle = ({
   id,
   upvotes = 0,
   downvotes = 0,
   voted = false,
   isUpvote = undefined,
   isVoting = false,
   onUpvote,
   onDownvote,
}: VoteToggleProps) => {
   return (
      <View style={tw`flex-row items-center bg-primary-200 rounded-full`}>
         <Button
            variant="secondary"
            size="small"
            onPress={() => onDownvote(id)}
            disabled={isVoting}
            style={tw.style(
               "rounded-r-none rounded-l-full h-9 opacity-100",
               voted && !isUpvote ? "bg-secondary-200" : "bg-primary-200"
            )}
         >
            <CrossIcon
               width={15}
               height={15}
               fill={tw.color(
                  voted && !isUpvote ? "bg-secondary-100" : "bg-secondary-300"
               )}/>
            <Text style={tw`font-vegur-bold text-lg text-white`}>{downvotes}</Text>
         </Button>

         <Button
            variant="secondary"
            size="small"
            onPress={() => onUpvote(id)}
            disabled={isVoting}
            style={tw.style(
               "rounded-l-none rounded-r-full h-9 opacity-100",
               voted && isUpvote ? "bg-secondary-200" : "bg-primary-200"
            )}
         >
            <CheckIcon
               width={20}
               height={24}
               fill={tw.color(
                  voted && isUpvote ? "bg-secondary-100" : "bg-secondary-300"
               )}/>
            <Text style={tw`font-vegur-bold text-lg text-white`}>{upvotes}</Text>
         </Button>
      </View>
   );
};
