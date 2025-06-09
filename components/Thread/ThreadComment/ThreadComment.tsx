import React, {FC, useState, useCallback, useEffect} from "react";
import {Text, TouchableOpacity, View} from "react-native";
import tw from "@/utility/tw";
import {ThreadUpvoteAndDownvote} from "@/components/Thread/ThreadUpvoteAndDownvote";
import ReplyButton from "@/components/Thread/ThreadReplyButton";
import ThreadButton from "@/components/Thread/ThreadMoreButton";
import {Comment} from "@/schemas/commentSchema";
import {useGetRepliesByParentIdQuery} from "@/redux/api/commentsApi";
import {FactCheckBlurb} from "@/components/Thread/ThreadFactCheckBlurb";

interface CommentProps {
   comment: Comment;
   depth: number;
   onAdditionalButtonClick: (id: number) => void;
   onUpvote: (id: number) => void;
   onDownvote: (id: number) => void;
   onAuthorClick: (author: string) => void;
   isProfileScreen?: boolean;
   onReplyClick: (id: number) => void;
}

export const CommentComponent: FC<CommentProps> = ({
                                                      comment,
                                                      depth,
                                                      onAdditionalButtonClick,
                                                      onUpvote,
                                                      onDownvote,
                                                      onAuthorClick,
                                                      isProfileScreen,
                                                      onReplyClick
                                                   }) => {

   const {id, author, createdAt, content, votes, replyCount, claims} = comment;
   const { data: repliesData } = useGetRepliesByParentIdQuery(id, { skip: replyCount === 0 });
   const [replies, setReplies] = useState<Comment[]>([]);

   useEffect(() => {
      setReplies(repliesData as Comment[] || []);
   }, [repliesData]);

   const [expandedText, setExpandedText] = useState(false);
   const MIN_LINES_FOR_COLLAPSE = 4;

   const toggleTextExpand = useCallback(() => {
      setExpandedText(prev => !prev);
   }, []);

   const [showAllReplies, setShowAllReplies] = useState(false);

   const shouldShowMoreRepliesButton = !showAllReplies && replies.length > 0 && depth >= 2;

   const getReplyIndent = (currentDepth: number) => {
      return tw`pl-${(currentDepth) + 1}`;
   };

   const shouldShowTextMoreButton = content && content.length > 200;

   return (
      <View style={[
         tw`bg-primary-100 p-2 mb-2 rounded-lg border border-secondary-200`,
         depth > 0 && getReplyIndent(depth),
      ]}>
         <View style={tw`flex-row justify-between items-center`}>
            <View style={tw`flex-row items-center`}>
               <TouchableOpacity onPress={() => onAuthorClick(author.username)}>
                  <Text style={tw`text-base text-secondary-200 font-vegur-bold`}>@{author.username}</Text>
               </TouchableOpacity>
               <Text style={tw`font-vegur-bold text-base text-gray-700 ml-2`}>{new Date(createdAt).toDateString()}</Text>
            </View>
         </View>

         <TouchableOpacity
            onPress={toggleTextExpand}>
            <Text
               style={tw`text-sm font-vegur text-gray-800 leading-snug mt-1 ml-2`}
               numberOfLines={!expandedText && shouldShowTextMoreButton ? MIN_LINES_FOR_COLLAPSE : undefined}
            >
               {content ?? ""}
            </Text>
         </TouchableOpacity>

         {shouldShowTextMoreButton && !expandedText && (
            <TouchableOpacity onPress={toggleTextExpand}>
               <Text style={tw`text-secondary-200 font-vegur-bold mt-1`}>
                  more
               </Text>
            </TouchableOpacity>
         )}
         {shouldShowTextMoreButton && expandedText && (
            <TouchableOpacity onPress={toggleTextExpand}>
               <Text style={tw`text-secondary-200 font-vegur-bold mt-1`}>
                  less
               </Text>
            </TouchableOpacity>
         )}

         <FactCheckBlurb
            isLoading={false}
            claims={claims}
         />

         <View style={tw`flex-row items-center justify-between mt-2`}>
            <ThreadUpvoteAndDownvote
               id={id}
               votes={votes}
               onAgree={() => onUpvote(id)}
               onDisagree={() => onDownvote(id)} />
            <View style={tw`mt-0`}>
               {isProfileScreen ? (
                  <ThreadButton onClick={() => onAdditionalButtonClick(id)}/>
               ) : (
                  <ReplyButton onClick={() => onReplyClick(id)}/>
               )}
            </View>
         </View>

         {!isProfileScreen && replies.length > 0 && (depth < 2 || showAllReplies) && (
            <View style={tw`mt-2`}>
               {replies.map(reply => (
                  <CommentComponent
                     key={reply.id}
                     comment={reply}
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
                  Show more replies ({content.length})
               </Text>
            </TouchableOpacity>
         )}
      </View>
   );
};