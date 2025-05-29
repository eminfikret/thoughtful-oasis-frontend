import {FC, useState} from "react";
import {Text, View} from "react-native";
import tw from "@/utility/tw";
import {ThreadUpvoteAndDownvote} from "@/components/Thread/ThreadUpvoteAndDownvote";
import ReplyButton from "@/components/Thread/ThreadReplyButton";
import ThreadButton from "@/components/Thread/ThreadMoreButton";
import {VoteType} from "@/schemas/postSchema";


interface CommentItemProps {
   username: string;
   date: string;
   commentText: string;
   agrees: number;
   disagrees: number;
   onAdditionalButtonClick: () => void;
   onAgree: () => void;
   onDisagree: () => void;
   isProfileScreen?: boolean;
   vote?: VoteType;
}

export const CommentItem: FC<CommentItemProps> = ({
                                                     username,
                                                     date,
                                                     commentText,
                                                     agrees,
                                                     disagrees,
                                                     onAdditionalButtonClick,
                                                     onAgree,
                                                     onDisagree,
                                                     vote,
                                                     isProfileScreen
                                                  }) => {

   const [expanded, setExpanded] = useState(false);
   const [showMore, setShowMore] = useState(false);

   const numberOfLines = expanded ? undefined : 4;


   return (
      <View style={tw`bg-primary-100 p-2 mb-2 rounded-lg border border-gray-200`}>

         <View style={tw`flex-row justify-between items-center`}>
            <Text style={tw`font-vegur-bold text-base text-gray-700`}>
               <Text style={tw`font-vegur-bold text-blue-800`}>@{username}</Text> ..... {date}
            </Text>
         </View>

         <Text
            style={tw`text-sm font-vegur text-gray-800 leading-snug mt-1`}
            numberOfLines={numberOfLines}
            suppressHighlighting={true}
            onTextLayout={e => {
               if (!expanded && e.nativeEvent.lines.length >= 4) {
                  setShowMore(true);
               } else if (!expanded && e.nativeEvent.lines.length < 4) {
                  setShowMore(false);
               }
            }}
            onPress={
               isProfileScreen
                  ? onAdditionalButtonClick
                  : (!expanded && showMore ? () => setExpanded(true) : undefined)
            }
         >
            {commentText}
         </Text>
         {!expanded && showMore && !isProfileScreen && (
            <Text
               style={tw`text-secondary-200 font-vegur-bold mt-1`}
               suppressHighlighting={true}
               onPress={() => setExpanded(true)}
            > more
            </Text>
         )}

         <View style={tw`flex-row items-center justify-between`}>
            <ThreadUpvoteAndDownvote agrees={agrees} disagrees={disagrees} onAgree={onAgree}
                                     onDisagree={onDisagree} vote={vote}/>
            {isProfileScreen ? (
               <ThreadButton onClick={onAdditionalButtonClick}/>
            ) : (
               <ReplyButton onClick={onAdditionalButtonClick}/>
            )}
         </View>
      </View>
   );
};