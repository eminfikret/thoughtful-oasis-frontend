import {
   useDownvoteCommentMutation,
   useUpvoteCommentMutation,
   useDownvotePostMutation,
   useUpvotePostMutation,
} from "@/redux/api/votesApi";

export const useDownvoteComment = () => {
   const [downvoteComment, state] = useDownvoteCommentMutation();

   const handleDownvote = async (commentId: number) => {
      return await downvoteComment(commentId).unwrap();
   };

   return {
      handleDownvote,
      ...state,
   };
};
export const useUpvoteComment = () => {
   const [upvoteComment, state] = useUpvoteCommentMutation();

   const handleUpvote = async (commentId: number) => {
      return await upvoteComment(commentId).unwrap();
   };

   return {
      handleUpvote,
      ...state,
   };
};

export const useDownvotePost = () => {
   const [downvotePost, state] = useDownvotePostMutation();

   const handleDownvote = async (postId: number) => {
      return await downvotePost(postId).unwrap();
   };

   return {
      handleDownvote,
      ...state,
   };
};

export const useUpvotePost = () => {
   const [upvotePost, state] = useUpvotePostMutation();

   const handleUpvote = async (postId: number) => {
      return await upvotePost(postId).unwrap();
   };

   return {
      handleUpvote,
      ...state,
   };
};