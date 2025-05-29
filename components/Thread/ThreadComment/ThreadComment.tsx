import {FC, useState} from "react";
import {Text, TouchableOpacity, View} from "react-native";
import tw from "@/utility/tw";
import {ThreadUpvoteAndDownvote}
   from "@/components/Thread/ThreadUpvoteAndDownvote";
import ReplyButton from "@/components/Thread/ThreadReplyButton";
import ThreadButton from "@/components/Thread/ThreadMoreButton";
import {VoteType} from "@/schemas/postSchema";


interface CommentProps {
   id: number;
   username: string;
   date: Date;
   commentText: string;
   upvotes: number;
   downvotes: number;
   onAdditionalButtonClick: (id: number) => void;
   onUpvote: (id: number) => void;
   onDownvote: (id: number) => void;
   onAuthorClick: (author: string) => void;
   isProfileScreen?: boolean;
   vote?: VoteType;
}

export const Comment: FC<CommentProps> = ({
                                             id,
                                             username,
                                             date,
                                             commentText,
                                             upvotes,
                                             downvotes,
                                             onAdditionalButtonClick,
                                             onUpvote,
                                             onDownvote,
                                             onAuthorClick,
                                             vote,
                                             isProfileScreen
                                          }) => {

   const [expanded, setExpanded] = useState(false);
   const [showMore, setShowMore] = useState(false);

   const numberOfLines = expanded ? undefined : 4;


   return (
      <View style={tw`bg-primary-100 p-2 mb-2 rounded-lg border border-gray-200`}>

         <View style={tw`flex-row justify-between items-center`}>
            <View style={tw`flex-row items-center`}>
               <TouchableOpacity onPress={() => onAuthorClick(username)}>
                  <Text style={tw`text-base text-secondary-200 font-vegur-bold`}>@{username}</Text>
               </TouchableOpacity>
               <Text style={tw`font-vegur-bold text-base text-gray-700 ml-2`}>{date.toLocaleDateString()}</Text>
            </View>
         </View>


         <TouchableOpacity onPress={
            isProfileScreen
               ? () => {
                  onAdditionalButtonClick(id)
                  setExpanded(false)
               }
               : (!expanded && showMore ?
                  () => setExpanded(true) : undefined)
         } >
            <Text
               style={tw`text-sm font-vegur text-secondary-300 leading-snug mt-1 ml-2`}
               numberOfLines={numberOfLines}
               onTextLayout={e => {
                  if (!expanded && e.nativeEvent.lines.length >= 4) {
                     setShowMore(true);
                  } else if (!expanded && e.nativeEvent.lines.length < 4) {
                     setShowMore(false);
                  }
               }}
            >
               {commentText}
            </Text>
         </TouchableOpacity>

         {!expanded && showMore && !isProfileScreen && (
            <TouchableOpacity onPress={() => setExpanded(true)}>
               <Text style={tw`text-secondary-200 font-vegur-bold mt-1`}
               > more
               </Text>
            </TouchableOpacity>
         )}

         <View style={tw`flex-row items-center justify-between`}>
            <ThreadUpvoteAndDownvote
               id={id}
               agrees={upvotes}
               disagrees={downvotes}
               onAgree={() => onUpvote(id)}
               onDisagree={() => onDownvote(id)}
               vote={vote}/>
            <View style={tw`mt-3`}>
               {isProfileScreen ? (
                  <ThreadButton onClick={() => onAdditionalButtonClick(id)}/>
               ) : (
                  <ReplyButton onClick={() => onAdditionalButtonClick(id)}/>
               )}
            </View>
         </View>
      </View>
   );
};