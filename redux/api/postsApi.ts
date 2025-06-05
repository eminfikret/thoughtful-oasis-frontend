import { HttpMethod } from "@/constants/http";
import { api } from "./api";
import { camelize } from "@/utility/camelize";
import { Post } from "@/schemas/postSchema";
import { ListPayload } from "@/utility/listPlayload";

export const postsApi = api.injectEndpoints({
   endpoints: (builder) => ({
      getPosts: builder.query<ListPayload<Post>, void>({
         query: () => ({
            url: "/posts/",
            method: HttpMethod.GET
         }),
         transformResponse: (res) => camelize<ListPayload<Post>>(res),
      }),
      getPost: builder.query<Post, string>({
         query: (postId) => ({
            url: `/posts/${postId}/`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => camelize<Post>(res),
      }),
   }),
});

export const {
   useGetPostQuery,
   useGetPostsQuery,
} = postsApi;
