import {HttpMethod} from "@/constants/http";
import {api} from "./api";
import {camelize} from "@/utility/camelize";
import {CommentVoteResponse, PostVoteResponse} from "@/schemas/voteSchema";

export const votesApi = api.injectEndpoints({
   endpoints: (builder) => ({
      downvoteComment: builder.mutation<CommentVoteResponse, number>({
         query: (commentId) => ({
            url: `/votes/comments/${commentId}/downvote/`,
            method: HttpMethod.POST,
         }),
         transformResponse: (res) => camelize<CommentVoteResponse>(res),
      }),
      upvoteComment: builder.mutation<CommentVoteResponse, number>({
         query: (commentId) => ({
            url: `/votes/comments/${commentId}/upvote/`,
            method: HttpMethod.POST,
         }),
         transformResponse: (res) => camelize<CommentVoteResponse>(res),
      }),
      downvotePost: builder.mutation<PostVoteResponse, number>({
         query: (postId) => ({
            url: `/votes/posts/${postId}/downvote/`,
            method: HttpMethod.POST,
         }),
         transformResponse: (res) => camelize<PostVoteResponse>(res),
      }),
      upvotePost: builder.mutation<PostVoteResponse, number>({
         query: (postId) => ({
            url: `/votes/posts/${postId}/upvote/`,
            method: HttpMethod.POST,
         }),
         transformResponse: (res) => camelize<PostVoteResponse>(res),
      }),

   })
});

export const {
   useDownvoteCommentMutation,
   useUpvoteCommentMutation,
   useDownvotePostMutation,
   useUpvotePostMutation,
} = votesApi;