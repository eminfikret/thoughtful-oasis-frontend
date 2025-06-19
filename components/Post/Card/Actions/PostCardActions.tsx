import React from "react";
import {Text, TouchableOpacity, View} from "react-native";

import tw from "@/utility/tw";
import {Votes} from "@/schemas/voteSchema";

import DotsIcon from "@/assets/icons/DotsIcon";
import ChatIcon from "@/assets/icons/ChatIcon";

import {Button} from "@/components/Button/Button";
import {VoteToggle} from "@/components/Vote/Toggle/VoteToggle";
import {PostId} from "@/schemas/postSchema";

interface PostCardActionsProps {
   id: PostId;
   votes: Votes;
   onView: () => void;
   onUpvote: (postId: PostId) => void;
   onDownvote: (postId: PostId) => void;
   isVoting: boolean;
   onComment: () => void;
   onMore: () => void;
}

export const PostCardActions = ({
   id,
   votes,
   onView,
   onUpvote,
   onDownvote,
   isVoting = false,
   onComment,
   onMore,
}: PostCardActionsProps) => {
   return (
      <View style={tw`flex-row items-center justify-between`}>
         <View style={tw`flex-row items-center justify-between gap-2`}>
            <VoteToggle
               id={id}
               voted ={votes.voted}
               upvotes={votes.upvotes}
               downvotes={votes.downvotes}
               isUpvote={votes.isUpvote}
               isVoting={isVoting}
               onUpvote={() => onUpvote(id)}
               onDownvote={() => onDownvote(id)}
            />

            <Button
               variant="secondary"
               size="small"
               style={tw`items-center justify-center rounded-full bg-primary-200 w-9 h-9 p-0`}
               onPress={onComment}
            >
               <ChatIcon
                  style={tw`w-5.5 h-5.5`}
                  fill={tw.color("bg-secondary-200")}/>
            </Button>
         </View>

         { /* !!!!! I feel like this view button doesn't work well with blurb !!!!!!!!! */ }
         { /* Made sense when it was a single verdict, but not its just out of place    */ }
         {/* <TouchableOpacity onPress={onView}>
            <Text style={tw`font-vegur-bold text-2xl text-secondary-200 `}>
               View
            </Text>
         </TouchableOpacity> */}

         <Button
            variant="secondary"
            size="small"
            style={tw`items-center justify-center rounded-full bg-primary-200 w-9 h-9 p-0`}
            onPress={onMore}
         >
            <DotsIcon
               style={tw`w-9 h-9`}
               fill={tw.color("bg-secondary-200")}/>
         </Button>
      </View>
   );
};
