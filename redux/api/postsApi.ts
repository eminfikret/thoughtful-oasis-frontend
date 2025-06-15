import { HttpMethod } from "@/constants/http";
import { api } from "./api";
import { camelize } from "@/utility/camelize";
import {
   CreatePost,
   Post,
   ProfilePosts,
   PostId,
   PostResponseSchema,
   UpdatePost} from "@/schemas/postSchema";
import { ListPayload } from "@/utility/listPlayload";
import { decamelize } from "@/utility/decamelize";

type PostsQueryParams = {
   limit?: number,
   offset?: number,
   search?: string
}

export const postsApi = api.injectEndpoints({
   overrideExisting: true,
   endpoints: (builder) => ({
      getPosts: builder.query<ListPayload<Post>, PostsQueryParams>({
         query: (args) => {
            const { limit, offset, search } = args;
            let fullUrl = "/posts/?";
            if (limit) fullUrl = `${fullUrl}&limit=${limit}`;
            if (offset) fullUrl = `${fullUrl}&offset=${offset}`;
            if (search) fullUrl = `${fullUrl}&search=${search}`;
            return {
               url: fullUrl,
               method: HttpMethod.GET
            };
         },
         transformResponse: (res) => camelize<ListPayload<Post>>(res),
      }),
      getPost: builder.query<Post, PostId>({
         query: (postId) => ({
            url: `/posts/${postId}/`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => camelize<Post>(res),
      }),

      getPostsByUserId: builder.query<ProfilePosts, number>({
         query: (userId) => ({
            url: "/posts/user/",
            method: HttpMethod.GET,
            params: decamelize({userId}),
         }),
         transformResponse: (res) => camelize<ProfilePosts>(res),

      }),

      getHomefeedPosts: builder.query<ProfilePosts, void>({
         query: () => ({
            url: "/posts/homepage/",
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => camelize<ProfilePosts>(res),
      }),

      createPost: builder.mutation<Post, CreatePost>({
         query: (body) => ({
            url: "/posts/create/",
            method: HttpMethod.POST,
            body: decamelize<CreatePost>(body),
         }),
         transformResponse: (res) => {
            const camelized = camelize<Post>(res);
            return PostResponseSchema.parse(camelized);
         },
      }),
      updatePost: builder.mutation<Post, { id: PostId; data: UpdatePost }>({
         query: ({ id, data }) => ({
            url: `/posts/${id}/update/`,
            method: HttpMethod.PUT,
            body: decamelize(data),
         }),
         transformResponse: (res) => {
            const camelized = camelize<Post>(res);
            return PostResponseSchema.parse(camelized);
         },
      }),
      deletePost: builder.mutation<void, PostId>({
         query: (id) => ({
            url: `/posts/${id}/delete/`,
            method: HttpMethod.DELETE,
         }),
      }),
   }),
});

export const {
   useGetPostQuery,
   useGetPostsQuery,
   useGetPostsByUserIdQuery,
   useGetHomefeedPostsQuery,
   useCreatePostMutation,
   useUpdatePostMutation,
   useDeletePostMutation
} = postsApi;
