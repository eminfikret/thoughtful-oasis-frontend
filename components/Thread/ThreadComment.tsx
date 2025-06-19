import {
   FC,
   useState,
   useCallback,
   useEffect
} from "react";
import { Text, TouchableOpacity, View } from "react-native";
import tw from "@/utility/tw";
import { ThreadUpvoteAndDownvote } from "@/components/Thread/ThreadUpvoteAndDownvote";
import ReplyButton from "@/components/Thread/ThreadReplyButton";
import ThreadButton from "@/components/Thread/ThreadMoreButton";
import { Comment } from "@/schemas/commentSchema";
import { useGetRepliesByParentIdQuery } from "@/redux/api/commentsApi";
import { FactCheckBlurb } from "@/components/FactCheckBlurb/FactCheckBlurb";
import PopUpNotification from "@/components/PopUpNotification";
import {
   useDownvoteCommentMutation,
   useUpvoteCommentMutation
} from "@/redux/api/votesApi";
import { ArrayOfClaimWithAnalyzedFactCheck } from "@/schemas/claimSchema";
import { UserId } from "@/schemas/userSchema";
import { PostId } from "@/schemas/postSchema";

interface CommentProps {
   comment: Comment;
   depth: number;
   onAuthorClick: (authorId: UserId) => void;
   onCommentClick?: (postId: PostId) => void;
   isProfileScreen?: boolean;
   onReplyClick?: (id: number) => void;
   onBlurbClick: (claims: ArrayOfClaimWithAnalyzedFactCheck) => void;
   refreshing: boolean;
}

export const CommentComponent: FC<CommentProps> = ({
   comment,
   depth,
   onAuthorClick,
   onCommentClick,
   isProfileScreen = false,
   onReplyClick,
   onBlurbClick,
   refreshing = false
}) => {

   let { id, author, createdAt, content, replyCount, claims, postId } = comment;
   const { data, refetch } = useGetRepliesByParentIdQuery(id);
   const [replies, setReplies] = useState<Comment[]>([]);
   const [localVotes, setLocalVotes] = useState({ ...comment.votes });
   const [isVoting, setIsVoting] = useState(false);
   const [customError, setCustomError] = useState<string | null>(null);

   const emitShowClaims = useCallback(() => {
      onBlurbClick(comment.claims);
   }, [comment.claims, onBlurbClick]);

   useEffect(() => {
      setLocalVotes({ ...comment.votes });
   }, [comment.votes]);

   useEffect(() => {
      const interval = setInterval(() => {
         refetch();
      }, 10000);
      return () => clearInterval(interval);
   }, [refetch]);

   useEffect(() => {
      setReplies(data as Comment[] || []);
   }, [data]);

   useEffect(() => {
      if (refreshing && refetch) {
         refetch().then((result) => {
            if (result.data) {
               setReplies(result.data as Comment[]);
            }
         });
      }
   }, [refreshing, refetch]);

   const [expandedText, setExpandedText] = useState(false);
   const MIN_LINES_FOR_COLLAPSE = 4;

   const toggleTextExpand = useCallback(() => {
      setExpandedText(prev => !prev);
   }, []);

   const [showAllReplies, setShowAllReplies] = useState(false);
   const [handleDownvote] = useDownvoteCommentMutation();
   const [handleUpvote] = useUpvoteCommentMutation();

   const shouldShowMoreRepliesButton = !showAllReplies && replies.length > 0 && depth >= 2;

   const getReplyIndent = (currentDepth: number) => {
      return tw`pl-${(currentDepth) + 1}`;
   };

   const onUpvote = async (commentId: number) => {
      if (!commentId || isVoting) return;
      setIsVoting(true);
      try {
         const votesRes = await handleUpvote(commentId);
         if (votesRes.data) {
            setLocalVotes(prev => {
               const updated = { ...prev };
               if (votesRes.data.action === "added") {
                  updated.upvotes += 1;
                  updated.voted = true;
                  updated.isUpvote = true;
               } else if (votesRes.data.action === "removed") {
                  updated.upvotes = Math.max(0, updated.upvotes - 1);
                  updated.voted = false;
                  updated.isUpvote = undefined;
               } else if (votesRes.data.action === "changed") {
                  updated.downvotes = Math.max(0, updated.downvotes - 1);
                  updated.upvotes += 1;
                  updated.voted = true;
                  updated.isUpvote = true;
               }
               return updated;
            });
         }
      } catch (error) {
         if (error instanceof Error) {
            setCustomError(error.message);
         }
      } finally {
         setIsVoting(false);
      }
   };

   const onDownvote = async (commentId: number) => {
      if (!commentId || isVoting) return;
      try {
         setIsVoting(true);
         const votesRes = await handleDownvote(commentId);
         if (votesRes.data) {
            setLocalVotes(prev => {
               const updated = { ...prev };
               if (votesRes.data.action === "added") {
                  updated.downvotes += 1;
                  updated.voted = true;
                  updated.isUpvote = false;
               } else if (votesRes.data.action === "removed") {
                  updated.downvotes = Math.max(0, updated.downvotes - 1);
                  updated.voted = false;
                  updated.isUpvote = undefined;
               } else if (votesRes.data.action === "changed") {
                  updated.downvotes += 1;
                  updated.upvotes = Math.max(0, updated.upvotes - 1);
                  updated.voted = true;
                  updated.isUpvote = false;
               }
               return updated;
            });
         }
      } catch (error) {
         if (error instanceof Error) {
            setCustomError(error.message);
         }
      } finally {
         setIsVoting(false);
      }
   };

   const shouldShowTextMoreButton = content && content.length > 200;

   return (
      <View style={[
         tw`bg-primary-100 p-2 mb-2 rounded-b-lg border-l border-l-secondary-200`,
         depth > 0 && getReplyIndent(depth),
      ]}>
         <View style={tw`flex-row justify-between items-center`}>
            <View style={tw`flex-row items-center`}>
               <TouchableOpacity onPress={() => onAuthorClick(author.id)}>
                  <Text style={tw`text-base text-secondary-200 font-vegur-bold`}>@{author.username}</Text>
               </TouchableOpacity>
               <Text
                  style={tw`font-vegur-bold text-base text-gray-700 ml-2`}>{new Date(createdAt).toDateString()}</Text>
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
            buttonStyled={true}
            onPress={emitShowClaims}
            isLoading={false}
            claims={claims}
            depth={depth}
         />

         {customError && (
            <PopUpNotification text={customError} type={"error"} />
         )}

         <View style={tw`flex-row items-center justify-between mt-2`}>
            <ThreadUpvoteAndDownvote
               id={id}
               votes={localVotes}
               onAgree={onUpvote}
               onDisagree={onDownvote}
               isVoting={isVoting}
            />

            <View style={tw`mt-0`}>
               {isProfileScreen && onCommentClick ? (
                  <ThreadButton onClick={() => onCommentClick(postId)} />
               ) : (
                  onReplyClick ? <ReplyButton onClick={() => {
                     onReplyClick(id);
                  }} /> : null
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
                     onCommentClick={onCommentClick}
                     isProfileScreen={isProfileScreen}
                     onAuthorClick={onAuthorClick}
                     onReplyClick={onReplyClick}
                     onBlurbClick={onBlurbClick}
                     refreshing={refreshing}
                  />
               ))}
            </View>
         )}

         {shouldShowMoreRepliesButton && (
            <TouchableOpacity onPress={() => setShowAllReplies(true)}>
               <Text style={tw`text-secondary-200 font-vegur-bold mt-2 ml-2`}>
                  Show more replies ({replyCount})
               </Text>
            </TouchableOpacity>
         )}
      </View>
   );
};