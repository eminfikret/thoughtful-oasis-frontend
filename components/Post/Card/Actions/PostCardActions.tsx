import React from "react";
import { View } from "react-native";

import tw from "@/utility/tw";
import { VoteType } from "@/schemas/voteSchema";

import DotsIcon from "@/assets/icons/DotsIcon";
import ChatIcon from "@/assets/icons/ChatIcon";

import { Button } from "@/components/Button/Button";
import { VoteToggle } from "@/components/Vote/Toggle/VoteToggle";

interface PostCardActionsProps {
    upvotes: number;
    downvotes: number;
    userVote?: VoteType;
    onUpvote: () => void;
    onDownvote: () => void;
    onComment: () => void;
    onMore: () => void;
}

export const PostCardActions = ({
   upvotes = 0,
   downvotes = 0,
   userVote,
   onUpvote,
   onDownvote,
   onComment,
   onMore,
}: PostCardActionsProps) => {
   return (
      <View style={tw`flex-row items-center justify-between`}>
         <View style={tw`flex-row items-center justify-between gap-2`}>
            <VoteToggle
               upvotes={upvotes}
               downvotes={downvotes}
               userVote={userVote}
               onUpvote={onUpvote}
               onDownvote={onDownvote}
            />

            <Button
               variant="secondary"
               size="small"
               style={tw`items-center justify-center rounded-full bg-primary-200 w-9 h-9 p-0`}
               onPress={onComment}
            >
               <ChatIcon
                  style={tw`w-5.5 h-5.5`}
                  fill={tw.color("bg-secondary-200")} />
            </Button>
         </View>

         <Button
            variant="secondary"
            size="small"
            style={tw`items-center justify-center rounded-full bg-primary-200 w-9 h-9 p-0`}
            onPress={onMore}
         >
            <DotsIcon
               style={tw`w-9 h-9`}
               fill={tw.color("bg-secondary-200")} />
         </Button>
      </View>
   );
};
