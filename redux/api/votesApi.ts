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
         query: (id) => ({
            url: `/votes/comments/${id}/downvote/`,
            method: HttpMethod.POST,
         }),
         transformResponse: (res) => camelize<CommentVoteResponse>(res),
         invalidatesTags: (_res, _err, id) => [
            { type: Tags.Comment, id },
            { type: Tags.CommentReplies, id }
         ],
      }),
      upvoteComment: builder.mutation<CommentVoteResponse, CommentId>({
         query: (id) => ({
            url: `/votes/comments/${id}/upvote/`,
            method: HttpMethod.POST,
         }),
         transformResponse: (res) => camelize<CommentVoteResponse>(res),
         invalidatesTags: (_res, _err, id) => [
            { type: Tags.Comment, id },
            { type: Tags.CommentReplies, id }
         ],
      }),
      downvotePost: builder.mutation<PostVoteResponse, PostId>({
         query: (id) => ({
            url: `/votes/posts/${id}/downvote/`,
            method: HttpMethod.POST,
         }),
         transformResponse: (res) => camelize<PostVoteResponse>(res),
         invalidatesTags: (_res, _err, id) => [
            Tags.Posts,
            Tags.PostsHome,
            { type: Tags.Post, id },
            { type: Tags.UserPosts, id },
            { type: Tags.ChannelPosts, id }
         ],
      }),
      upvotePost: builder.mutation<PostVoteResponse, PostId>({
         query: (id) => ({
            url: `/votes/posts/${id}/upvote/`,
            method: HttpMethod.POST,
         }),
         transformResponse: (res) => camelize<PostVoteResponse>(res),
         invalidatesTags: (_res, _err, id) => [
            Tags.Posts,
            Tags.PostsHome,
            { type: Tags.Post, id },
            { type: Tags.UserPosts, id },
            { type: Tags.ChannelPosts, id }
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