import {FC, useEffect, useState} from "react";
import {View, ScrollView} from "react-native";
import tw from "@/utility/tw";
import {CommentComponent} from "@/components/Thread/ThreadComment/ThreadComment";
import {CommentInputBar} from "@/components/CommentInput/CommentInputBar/CommentInputBar";
import {CommentInputOverlay} from "@/components/CommentInput/CommentInputOverlay/CommentInputOverlay";
import {Comment} from "@/schemas/commentSchema";
import {useCreateComment, useReplyToComment} from "@/hooks/comment/useComment";
import {useGetCommentsQuery} from "@/redux/api/commentsApi";

interface CommentSectionProps {
   id: number;
   isProfileScreen?: boolean;
   onAdditionalButton: (id: number) => void;
   onAuthorClick: (author: string) => void;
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

   const {data, isSuccess, isError, isLoading} = useGetCommentsQuery(id);
   const comments = data as Comment[] || [];

   const {handleReply} = useReplyToComment();
   const {handleCreate} = useCreateComment()

   const onPostCommentOrReply = async (text: string, parentId: number | null) => {
      if (parentId !== null) {
         await handleReply({parentCommentId: parentId, content: text}).then(() => {
         });
      } else {
         await handleCreate({postId: id, content: text}).then(() => {
         });
      }
   }


   const postComment = (text: string) => {
      onPostCommentOrReply(text, replyingToId);
      setCommentText("");
      setOverlayVisible(false);
      setReplyingToId(null);

   };

   const handleReplyClick = (parentId: number) => {
      setReplyingToId(parentId);
      setOverlayVisible(true);
   };


   return (
      <View style={tw`flex-1 bg-transparent `}>
         <ScrollView style={tw`flex-1 mb-10`} showsVerticalScrollIndicator={false}>
            {comments.map((comment) => (
               <CommentComponent
                  key={comment.id}
                  comment={comment}
                  depth={0}
                  onAdditionalButtonClick={onAdditionalButton}
                  onUpvote={() => console.warn("Upvote comment", comment.id)}
                  onDownvote={() => console.warn("Downvote comment", comment.id)}
                  isProfileScreen={isProfileScreen}
                  onAuthorClick={onAuthorClick}
                  onReplyClick={handleReplyClick}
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
   );
};

export default ThreadCommentSection;
