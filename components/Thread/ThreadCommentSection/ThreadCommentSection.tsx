import {FC, useState} from "react";
import {View, ScrollView} from "react-native";
import tw from "@/utility/tw";
import {Comment} from "@/components/Thread/ThreadComment/ThreadComment";
import {CommentInputBar} from "@/components/CommentInput/CommentInputBar/CommentInputBar";
import {CommentInputOverlay} from "@/components/CommentInput/CommentInputOverlay/CommentInputOverlay";


interface CommentSectionProps {
   comments: {
      id: number;
      parentId?: number | null;
      author: string;
      date: Date;
      commentText: string;
      upvotes: number;
      downvotes: number;
      vote?: "agree" | "disagree" | undefined;
   }[];
   isProfileScreen?: boolean;
   onPostComment?: (newCommentText: string) => void;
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

   const postComment = (text: string) => {
      if (onPostComment) {
         onPostComment(text);
         setCommentText("");
         setOverlayVisible(false);
      }
   }


   return (

      <View style={tw`flex-1 bg-transparent `}>
         <ScrollView style={tw`flex-1`} showsVerticalScrollIndicator={false}>
            {comments.map((comment) => (
               <Comment
                  id={comment.id}
                  key={comment.id}
                  username={comment.author}
                  date={comment.date}
                  commentText={comment.commentText}
                  upvotes={comment.upvotes}
                  downvotes={comment.downvotes}
                  vote={comment.vote}
                  onAdditionalButtonClick={onAdditionalButton}
                  onUpvote={() => onUpvote(comment.id)}
                  onDownvote={() => onDownvote(comment.id)}
                  isProfileScreen={isProfileScreen}
                  onAuthorClick={onAuthorClick}
               />
            ))}
         </ScrollView>

         {!isProfileScreen && onPostComment && (
            <>
               <CommentInputBar
                  value={commentText}
                  onPress={() => setOverlayVisible(true)}
               />
               <CommentInputOverlay
                  visible={isOverlayVisible}
                  value={commentText}
                  onChange={setCommentText}
                  onDismiss={() => setOverlayVisible(false)}
                  onSubmit={() => postComment(commentText)}
               />
            </>
         )}
      </View>
   );
};

export default ThreadCommentSection;
