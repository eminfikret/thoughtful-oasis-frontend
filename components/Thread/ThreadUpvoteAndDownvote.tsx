import CrossIcon from "@/assets/icons/CrossIcon";
import CheckIcon from "@/assets/icons/CheckIcon";
import { Button } from "@/components/Button/Button";
import React from "react";
import { View, Text } from "react-native";
import tw from "@/utility/tw";
import { Votes } from "@/schemas/voteSchema";

interface PostCardActionsProps {
   id: number;
   votes: Votes;
   onAgree: (id: number) => void;
   onDisagree: (id: number) => void;
   isVoting: boolean;
}

export const ThreadUpvoteAndDownvote = ({
   id,
   votes,
   onAgree,
   onDisagree,
   isVoting = false,
}: PostCardActionsProps) => {
   return (
      <View style={tw`flex-row items-center justify-between`}>
         <View style={tw`flex-row items-center justify-between gap-2`}>
            <View style={tw`flex-row items-center bg-transparent rounded-full h-9`}>
               <Button
                  variant="secondary"
                  size="small"
                  onPress={() => onDisagree(id)}
                  style={tw.style(
                     "bg-transparent opacity-100",
                  )}
                  disabled={isVoting}
               >
                  <CrossIcon
                     width={20}
                     height={20}
                     fill={tw.color(
                        votes.isUpvote === false ? "secondary-200" : "primary-300"
                     )}
                  />
                  <Text style={tw.style("font-vegur-bold text-lg",
                     { color: tw.color(votes.isUpvote === false ? "secondary-200" : "primary-300") }
                  )}>{votes.downvotes}</Text>
               </Button>

               <Button
                  variant="secondary"
                  size="small"
                  onPress={() => {onAgree(id);}}
                  style={tw.style(
                     "bg-transparent opacity-100",
                  )}
                  disabled={isVoting}
               >
                  <CheckIcon
                     width={24}
                     height={24}
                     fill={tw.color(votes.isUpvote === true ? "secondary-200" : "primary-300")}
                  />
                  <Text style={tw.style("font-vegur-bold text-lg",
                     { color: tw.color(votes.isUpvote === true ? "secondary-200" : "primary-300") }
                  )}>{votes.upvotes}</Text>
               </Button>
            </View>
         </View>
      </View>
   );
};