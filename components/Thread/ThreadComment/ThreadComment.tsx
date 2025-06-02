import React, { FC, useState, useCallback } from "react";
import { Text, TouchableOpacity, View, TouchableWithoutFeedback } from "react-native";
import tw from "@/utility/tw";
import { ThreadUpvoteAndDownvote } from "@/components/Thread/ThreadUpvoteAndDownvote";
import ReplyButton from "@/components/Thread/ThreadReplyButton";
import ThreadButton from "@/components/Thread/ThreadMoreButton";
import { FlatComment } from "@/components/Thread/ThreadCommentSection/ThreadCommentSection";

interface CommentProps {
   currentComment: FlatComment;
   allComments: FlatComment[];
   depth: number;
   onAdditionalButtonClick: (id: number) => void;
   onUpvote: (id: number) => void;
   onDownvote: (id: number) => void;
   onAuthorClick: (author: string) => void;
   isProfileScreen?: boolean;
   onReplyClick: (parentId: number) => void;
}

export const Comment: FC<CommentProps> = ({
                                             currentComment,
                                             allComments,
                                             depth,
                                             onAdditionalButtonClick,
                                             onUpvote,
                                             onDownvote,
                                             onAuthorClick,
                                             isProfileScreen,
                                             onReplyClick,
                                          }) => {
   const { id, author, date, commentText, upvotes, downvotes, vote } = currentComment;
   const [expandedText, setExpandedText] = useState(false);
   const MIN_LINES_FOR_COLLAPSE = 4;

   const toggleTextExpand = useCallback(() => {
      setExpandedText(prev => !prev);
   }, []);

   const [showAllReplies, setShowAllReplies] = useState(false);

   const immediateReplies = allComments
      .filter(c => c.parentId === id)
      .sort((a, b) => b.date.getTime() - a.date.getTime());

   const shouldShowMoreRepliesButton = !showAllReplies && immediateReplies.length > 0 && depth >= 2;

   const getReplyIndent = (currentDepth: number) => {
      return tw`pl-${(currentDepth) + 1}`;
   };

   const shouldShowTextMoreButton = commentText && commentText.length > 200;

   return (
      <View style={[
         tw`bg-primary-100 p-2 mb-2 rounded-lg border border-gray-200`,
         depth > 0 && getReplyIndent(depth),
      ]}>
         <View style={tw`flex-row justify-between items-center`}>
            <View style={tw`flex-row items-center`}>
               <TouchableOpacity onPress={() => onAuthorClick(author)}>
                  <Text style={tw`text-base text-secondary-200 font-vegur-bold`}>@{author}</Text>
               </TouchableOpacity>
               <Text style={tw`font-vegur-bold text-base text-gray-700 ml-2`}>{date.toLocaleDateString()}</Text>
            </View>
         </View>

         <TouchableOpacity
            onPress={toggleTextExpand}>
            <Text
               style={tw`text-sm font-vegur text-gray-800 leading-snug mt-1 ml-2`}
               numberOfLines={!expandedText && shouldShowTextMoreButton ? MIN_LINES_FOR_COLLAPSE : undefined}
            >
               {commentText ?? ""}
            </Text>
         </TouchableOpacity>

         {shouldShowTextMoreButton && !expandedText && (
            <TouchableOpacity onPress={toggleTextExpand}>
               <Text style={tw`text-secondary-200 font-vegur-bold mt-1`} >
                  more
               </Text>
            </TouchableOpacity>
         )}
         {shouldShowTextMoreButton && expandedText && (
            <TouchableOpacity onPress={toggleTextExpand}>
               <Text style={tw`text-secondary-200 font-vegur-bold mt-1`} >
                  less
               </Text>
            </TouchableOpacity>
         )}

         <View style={tw`flex-row items-center justify-between mt-2`}>
            <ThreadUpvoteAndDownvote
               id={id}
               agrees={upvotes}
               disagrees={downvotes}
               onAgree={() => onUpvote(id)}
               onDisagree={() => onDownvote(id)}
               vote={vote}/>
            <View style={tw`mt-0`}>
               {isProfileScreen ? (
                  <ThreadButton onClick={() => onAdditionalButtonClick(id)}/>
               ) : (
                  <ReplyButton onClick={() => onReplyClick(id)}/>
               )}
            </View>
         </View>

         {!isProfileScreen && immediateReplies.length > 0 && (depth < 2 || showAllReplies) && (
            <View style={tw`mt-2`}>
               {immediateReplies.map(reply => (
                  <Comment
                     key={reply.id}
                     currentComment={reply}
                     allComments={allComments}
                     depth={depth + 1}
                     onAdditionalButtonClick={onAdditionalButtonClick}
                     onUpvote={onUpvote}
                     onDownvote={onDownvote}
                     isProfileScreen={isProfileScreen}
                     onAuthorClick={onAuthorClick}
                     onReplyClick={onReplyClick}
                  />
               ))}
            </View>
         )}

         {shouldShowMoreRepliesButton && (
            <TouchableOpacity onPress={() => setShowAllReplies(true)}>
               <Text style={tw`text-secondary-200 font-vegur-bold mt-2 ml-2`}>
                  Show more replies ({immediateReplies.length})
               </Text>
            </TouchableOpacity>
         )}
      </View>
   );
};