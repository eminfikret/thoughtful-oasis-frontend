import {FC, useState} from "react";
import {View, ScrollView} from "react-native";
import tw from "@/utility/tw";
import {Comment} from "@/components/Thread/ThreadComment/ThreadComment";
import {CommentInputBar} from "@/components/CommentInput/CommentInputBar/CommentInputBar";
import {CommentInputOverlay} from "@/components/CommentInput/CommentInputOverlay/CommentInputOverlay";
import {VoteType} from "@/schemas/postSchema";


export interface FlatComment {
   id: number;
   parentId?: number | null; // `number` as per your existing code
   author: string;
   date: Date;
   commentText: string;
   upvotes: number;
   downvotes: number;
   vote?: VoteType;
}

interface CommentSectionProps {
   comments: FlatComment[];
   isProfileScreen?: boolean;
   onPostComment?: (newCommentText: string, parentId: number | null) => void;
   onAdditionalButton: (id: number) => void;
   onUpvote: (id: number) => void;
   onDownvote: (id: number) => void;
   onAuthorClick: (author: string) => void;
}


export const ThreadCommentSection: FC<CommentSectionProps> = ({
                                                                 comments,
                                                                 isProfileScreen,
                                                                 onPostComment,
                                                                 onAdditionalButton,
                                                                 onUpvote,
                                                                 onDownvote,
                                                                 onAuthorClick,
                                                              }) => {

   const [isOverlayVisible, setOverlayVisible] = useState(false);
   const [commentText, setCommentText] = useState("");
   const [replyingToId, setReplyingToId] = useState<number | null>(null);

   const topLevelComments = comments.filter(comment => comment.parentId === null || comment.parentId === undefined);

   const postComment = (text: string) => {
      if (onPostComment) {
         onPostComment(text, replyingToId); //TODO make method accept replyingToId
         setCommentText("");
         setOverlayVisible(false);
         setReplyingToId(null);
      }
   }

   const handleReplyClick = (parentId: number) => {
      setReplyingToId(parentId);
      setOverlayVisible(true);
   };


   return (
      <View style={tw`flex-1 bg-transparent `}>
         <ScrollView style={tw`flex-1`} showsVerticalScrollIndicator={false}>
            {topLevelComments.map((comment) => (
               <Comment
                  key={comment.id}
                  currentComment={comment}
                  allComments={comments}
                  depth={0}
                  onAdditionalButtonClick={onAdditionalButton}
                  onUpvote={onUpvote}
                  onDownvote={onDownvote}
                  isProfileScreen={isProfileScreen}
                  onAuthorClick={onAuthorClick}
                  onReplyClick={handleReplyClick}
               />
            ))}
         </ScrollView>

         {!isProfileScreen && onPostComment && (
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
