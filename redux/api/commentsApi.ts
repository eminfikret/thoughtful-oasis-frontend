import {HttpMethod} from "@/constants/http";
import {api} from "./api";
import {camelize} from "@/utility/camelize";
import {decamelize} from "@/utility/decamelize";
import {
   CommentSchema,
   CreateComment,
   Comment,
   ReplyToComment,
   ProfileComments,
   CommentId
} from "@/schemas/commentSchema";
import {PostId} from "@/schemas/postSchema";
import {UserId} from "@/schemas/userSchema";
import {Tags} from "@/redux/constants/tags";

export const commentsApi = api.injectEndpoints({
   overrideExisting: true,
   endpoints: (builder) => ({
      getComments: builder.query<Comment[], PostId>({
         query: (postId) => ({
            url: `/comments/?post_id=${postId}`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => camelize(res),
         providesTags: (_res, _err, postId) => [
            { type: Tags.PostComments, id: postId }
         ],
      }),
      getRepliesByParentId: builder.query<Comment[], CommentId>({
         query: (parentId) => ({
            url: `/comments/${parentId}/replies/`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => camelize(res),
         providesTags: (_res, _err, parentId) => [
            { type: Tags.CommentReplies, id: parentId }
         ],
      }),
      getCommentsByUserId: builder.query<ProfileComments, UserId>({
         query: (userId) => ({
            url: "/comments/user/",
            method: HttpMethod.GET,
            params: decamelize({userId}),
         }),
         transformResponse: (res) => camelize<ProfileComments>(res),
         providesTags: (_res, _err, userId) => [
            { type: Tags.UserComments, id: userId }
         ],
      }),
      createComment: builder.mutation<Comment, CreateComment>({
         query: (body) => ({
            url: "/comments/create/",
            method: HttpMethod.POST,
            body: decamelize<CreateComment>(body)
         }),
         transformResponse: (res) => {
            const camelized = camelize<Comment>(res);
            return CommentSchema.parse(camelized);
         },
         invalidatesTags: (res, _err, { postId }) => [
            { type: Tags.PostComments, id: postId },
            res?.author?.id ? { type: Tags.UserComments, id: res.author.id } : undefined,
         ].filter(Boolean),
      }),
      replyToComment: builder.mutation<Comment, ReplyToComment>({
         query: (body) => ({
            url: "/comments/reply/",
            method: HttpMethod.POST,
            body: decamelize<ReplyToComment>(body),
         }),
         transformResponse: (res) => {
            const camelized = camelize<Comment>(res);
            return CommentSchema.parse(camelized);
         },
         invalidatesTags: (res, _err, _body) => [
            res?.postId ? { type: Tags.PostComments, id: res.postId } : undefined,
            res?.author?.id ? { type: Tags.UserComments, id: res.author.id } : undefined,
            res?.parentId ? { type: Tags.CommentReplies, id: res.parentId } : undefined,
         ].filter(Boolean),
      }),
   })
});

export const {
   useGetCommentsQuery,
   useGetRepliesByParentIdQuery,
   useGetCommentsByUserIdQuery,
   useCreateCommentMutation,
   useReplyToCommentMutation,
} = commentsApi;
