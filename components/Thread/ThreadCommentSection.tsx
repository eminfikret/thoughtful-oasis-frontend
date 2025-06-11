import { FC, useCallback, useEffect, useState } from "react";
import { View, ScrollView, ActivityIndicator } from "react-native";
import tw from "@/utility/tw";
import { CommentComponent } from "@/components/Thread/ThreadComment";
import { CommentInputBar } from "@/components/CommentInput/CommentInputBar/CommentInputBar";
import { CommentInputOverlay } from "@/components/CommentInput/CommentInputOverlay/CommentInputOverlay";
import { Comment } from "@/schemas/commentSchema";
import {
   useCreateCommentMutation,
   useGetCommentsQuery,
   useReplyToCommentMutation
} from "@/redux/api/commentsApi";
import { ClaimsModal } from "../ClaimsModal/ClaimsModal";
import { ArrayOfClaimWithAnalyzedFactCheck, ArrayOfClaimWithFactCheck } from "@/schemas/claimSchema";
import {UserId} from "@/schemas/userSchema";

interface CommentSectionProps {
   id: number;
   isProfileScreen?: boolean;
   onAdditionalButton: (id: number) => void;
   onAuthorClick: (authorId: UserId) => void;
}


export const ThreadCommentSection: FC<CommentSectionProps> = ({
   id,
   isProfileScreen,
   onAdditionalButton,
   onAuthorClick,
}) => {

   const [isOverlayVisible, setOverlayVisible] = useState(false);
   const [commentText, setCommentText] = useState("");
   const [replyingToId, setReplyingToId] = useState<number | null>(null);
   const [isLoading, setIsLoading] = useState(false);

   const { data, refetch } = useGetCommentsQuery(id);
   const [comments, setComments] = useState<Comment[]>([]);

   const [claimsModalVisible, setClaimsModalVisible] = useState<boolean>(false);
   const [currentClaims, setCurrentClaims] = useState<ArrayOfClaimWithFactCheck | ArrayOfClaimWithAnalyzedFactCheck | undefined>(undefined);

   const handleBlurbClick = useCallback((claims: ArrayOfClaimWithFactCheck | ArrayOfClaimWithAnalyzedFactCheck | undefined) => {
      console.log("DISPATCH: Received claims", claims);
      setCurrentClaims(claims);
      setClaimsModalVisible(true);
   }, []);

   useEffect(() => {
      if (data) {
         setComments(data);
      }
   }, [data]);

   const [handleReply] = useReplyToCommentMutation();
   const [handleCreate] = useCreateCommentMutation();

   const onPostCommentOrReply = async (text: string, parentId: number | null) => {
      setIsLoading(true);
      try {
         if (parentId !== null) {
            await handleReply({ parentCommentId: parentId, content: text });
         } else {
            await handleCreate({ postId: id, content: text });
         }
         setCommentText("");
         setOverlayVisible(false);
         setReplyingToId(null);
         await refetch();
      } finally {
         setIsLoading(false);
      }
   };

   if (isLoading) {
      return (
         <View style={tw`flex-1 justify-center items-center`}>
            <ActivityIndicator size="large" color="#000" />
         </View>
      );
   }

   const postComment = async (text: string) => {
      await onPostCommentOrReply(text, replyingToId);
   };

   const handleReplyClick = (parentId: number) => {
      setReplyingToId(parentId);
      setOverlayVisible(true);
   };

   return (
      <>
         <ClaimsModal
            title="Claims:"
            visible={claimsModalVisible}
            onClose={() => setClaimsModalVisible(false)}
            data={currentClaims}
         />
         <View style={tw`flex-1 bg-transparent `}>
            <ScrollView style={tw`flex-1 mb-10`} showsVerticalScrollIndicator={false}>
               {comments.map((comment) => (
                  <CommentComponent
                     key={comment.id}
                     comment={comment}
                     depth={0}
                     onAdditionalButtonClick={onAdditionalButton}
                     isProfileScreen={isProfileScreen}
                     onAuthorClick={onAuthorClick}
                     onReplyClick={handleReplyClick}
                     onBlurbClick={handleBlurbClick}
                  />
               ))}
            </ScrollView>

            {!isProfileScreen && (
               <>
                  <CommentInputBar
                     value={commentText}
                     onPress={() => setOverlayVisible(true)}
                     placeholder={replyingToId ? `Replying to comment ${replyingToId}...` : "Join the discussion..."}
                  />
                  <CommentInputOverlay
                     visible={isOverlayVisible}
                     value={commentText}
                     onChange={setCommentText}
                     onDismiss={() => {
                        setOverlayVisible(false);
                        setReplyingToId(null);
                        setCommentText("");
                     }}
                     onSubmit={() => postComment(commentText)}
                  />
               </>
            )}
         </View>
      </>
   );
};

export default ThreadCommentSection;
