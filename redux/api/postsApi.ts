import { HttpMethod } from "@/types/http";
import type { Post } from "@/types/auth";

import { api } from "./api";

export const postsApi = api.injectEndpoints({
   endpoints: (builder) => ({
      getPosts: builder.query<Post[], void>({
         query: () => ({
            url: "/posts/",
            method: HttpMethod.GET
         })
      }),
      getPost: builder.query<Post, string>({
         query: (postId) => ({
            url: `/posts/${postId}/`,
            method: HttpMethod.GET,
         }),
      }),
   }),
});

export const {
   useGetPostQuery,
   useGetPostsQuery,
} = postsApi;
