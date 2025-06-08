import {
   useCreateCommentMutation,
   useReplyToCommentMutation
} from "@/redux/api/commentsApi";
import {
   CreateComment,
   ReplyToComment,
   Comment
} from "@/schemas/commentSchema";

export const useCreateComment = () => {
   const [createComment, state] = useCreateCommentMutation();

   const handleCreate = async ({
                                  postId,
                                  content
                               }: CreateComment) => {
      return await createComment({
         postId,
         content,
      }).unwrap();
   }

   return {
      handleCreate,
      ...state,
   };
}

export const useReplyToComment = () => {
   const [replyToComment, state] = useReplyToCommentMutation();

   const handleReply = async ({
                                 parentCommentId,
                                 content
                              }: ReplyToComment) => {
      await replyToComment({
         parentCommentId,
         content,
      }).unwrap();
   }

   return {
      handleReply,
      ...state,
   };
}