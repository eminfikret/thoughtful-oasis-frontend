import {HttpMethod} from "@/constants/http";
import {api} from "@/redux/api/api";
import {camelize} from "@/utility/camelize";
import {CommentVoteResponse, PostVoteResponse} from "@/schemas/voteSchema";
import {Tags} from "@/redux/constants/tags";
import {CommentId} from "@/schemas/commentSchema";
import {PostId} from "@/schemas/postSchema";

export const votesApi = api.injectEndpoints({
   endpoints: (builder) => ({
      downvoteComment: builder.mutation<CommentVoteResponse, CommentId>({
         query: (commentId) => ({
            url: `/votes/comments/${commentId}/downvote/`,
            method: HttpMethod.POST,
         }),
         transformResponse: (res) => camelize<CommentVoteResponse>(res),
         invalidatesTags: (_res, _err, commentId) => [
            { type: Tags.Comment, id: commentId },
         ],
      }),
      upvoteComment: builder.mutation<CommentVoteResponse, CommentId>({
         query: (commentId) => ({
            url: `/votes/comments/${commentId}/upvote/`,
            method: HttpMethod.POST,
         }),
         transformResponse: (res) => camelize<CommentVoteResponse>(res),
         invalidatesTags: (_res, _err, commentId) => [
            { type: Tags.Comment, id: commentId },
         ],
      }),
      downvotePost: builder.mutation<PostVoteResponse, PostId>({
         query: (postId) => ({
            url: `/votes/posts/${postId}/downvote/`,
            method: HttpMethod.POST,
         }),
         transformResponse: (res) => camelize<PostVoteResponse>(res),
         invalidatesTags: (_res, _err, postId) => [
            { type: Tags.Post, id: postId },
         ],
      }),
      upvotePost: builder.mutation<PostVoteResponse, PostId>({
         query: (postId) => ({
            url: `/votes/posts/${postId}/upvote/`,
            method: HttpMethod.POST,
         }),
         transformResponse: (res) => camelize<PostVoteResponse>(res),
         invalidatesTags: (_res, _err, postId) => [
            { type: Tags.Post, id: postId },
         ],
      }),
   })
});

export const {
   useDownvoteCommentMutation,
   useUpvoteCommentMutation,
   useDownvotePostMutation,
   useUpvotePostMutation,
} = votesApi;