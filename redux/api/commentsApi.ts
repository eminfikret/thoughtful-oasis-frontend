import {HttpMethod} from "@/constants/http";
import {api} from "./api";
import {camelize} from "@/utility/camelize";
import {decamelize} from "@/utility/decamelize";
import {
   CommentSchema,
   CreateComment,
   Comment,
   ReplyToComment,
   ProfileComments
} from "@/schemas/commentSchema";

export const commentsApi = api.injectEndpoints({
   overrideExisting: true,
   endpoints: (builder) => ({
      getComments: builder.query<Comment[], number>({
         query: (postId) => ({
            url: `/comments/?post_id=${postId}`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) =>
            camelize(res),
      }),

      getRepliesByParentId: builder.query<Comment[], number>({
         query: (parentId) => ({
            url: `/comments/${parentId}/replies/`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) =>
            camelize(res),
      }),

      getCommentsByUserId: builder.query<ProfileComments, number>({
         query: (userId) => ({
            url: "/comments/user/",
            method: HttpMethod.GET,
            params: decamelize({userId}),
         }),
         transformResponse: (res) =>
            camelize<ProfileComments>(res),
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
         }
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
