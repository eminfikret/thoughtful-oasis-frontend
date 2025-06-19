import {HttpMethod} from "@/constants/http";
import {api} from "@/redux/api/api";
import {Tags} from "@/redux/constants/tags";
import {camelize} from "@/utility/camelize";
import {
   CreatePost,
   Post,
   PostId,
   UpdatePost,
   NoXmlPostResponse, PostResponseSchema
} from "@/schemas/postSchema";
import {decamelize} from "@/utility/decamelize";
import {UserId} from "@/schemas/userSchema";
import {PaginatedResponse, PaginatedResponseSchema} from "@/schemas/paginationSchema";

type PostsQueryParams = {
   limit?: number,
   offset?: number,
   search?: string
}

export const postsApi = api.injectEndpoints({
   overrideExisting: true,
   endpoints: (builder) => ({
      getPosts: builder.query<PaginatedResponse<Post>, PostsQueryParams>({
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
         transformResponse: (res) => {
            const camelized = camelize<PaginatedResponse<Post>>(res);
            return PaginatedResponseSchema(PostResponseSchema).parse(camelized);
         },
         providesTags: [Tags.Posts],
      }),
      getPost: builder.query<Post, PostId>({
         query: (postId) => ({
            url: `/posts/${postId}/`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => camelize<Post>(res),
         providesTags: (_res, _err, id) => [
            { type: Tags.Post, id }
         ],
      }),
      getPostsByUserId: builder.query<PaginatedResponse<Post>, UserId>({
         query: (userId) => ({
            url: "/posts/user/",
            method: HttpMethod.GET,
            params: decamelize({ userId }),
         }),
         transformResponse: (res) => {
            const camelized = camelize<PaginatedResponse<Post>>(res);
            return PaginatedResponseSchema(PostResponseSchema).parse(camelized);
         },
         providesTags: (_res, _err, userId) => [
            { type: Tags.UserPosts, id: userId }
         ],
      }),
      getHomeFeedPosts: builder.query<PaginatedResponse<Post>, void>({
         query: () => ({
            url: "/posts/homepage/",
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => {
            const camelized = camelize<PaginatedResponse<Post>>(res);
            return PaginatedResponseSchema(PostResponseSchema).parse(camelized);
         },
         providesTags: [Tags.PostsHome],
      }),
      createPost: builder.mutation<NoXmlPostResponse, CreatePost>({
         query: (body) => ({
            url: "/posts/create/",
            method: HttpMethod.POST,
            body: decamelize<CreatePost>(body),
         }),
         transformResponse: (res) => camelize<NoXmlPostResponse>(res),
         invalidatesTags: (res, _err, _body) => [
            Tags.Posts,
            Tags.PostsHome,
            res?.id ? { type: Tags.Post, id: res.id } : undefined,
            res?.author.id ? { type: Tags.UserPosts, id: res.author.id } : undefined,
            res?.channel.id ? { type: Tags.ChannelPosts, id: res.channel.id } : undefined,
         ],
      }),
      updatePost: builder.mutation<NoXmlPostResponse, { id: PostId; data: UpdatePost }>({
         query: ({ id, data }) => ({
            url: `/posts/${id}/update/`,
            method: HttpMethod.PUT,
            body: decamelize(data),
         }),
         transformResponse: (res) => camelize<NoXmlPostResponse>(res),
         invalidatesTags: (res, _err, { id }) => [
            Tags.Posts,
            Tags.PostsHome,
            { type: Tags.Post, id },
            res?.author.id ? { type: Tags.UserPosts, id: res.author.id } : undefined,
            res?.channel.id ? { type: Tags.ChannelPosts, id: res.channel.id } : undefined,
         ],
      }),
      deletePost: builder.mutation<void, Post>({
         query: ({ id }) => ({
            url: `/posts/${id}/delete/`,
            method: HttpMethod.DELETE,
         }),
         invalidatesTags: (_res, _err, { id, author, channel }) => [
            Tags.Posts,
            Tags.PostsHome,
            { type: Tags.Post, id },
            { type: Tags.UserPosts, id: author.id },
            { type: Tags.UserComments, id: author.id },
            { type: Tags.ChannelPosts, id: channel.id },
         ],
      }),
   }),
});

export const {
   useGetPostQuery,
   useGetPostsQuery,
   useGetPostsByUserIdQuery,
   useGetHomeFeedPostsQuery,
   useCreatePostMutation,
   useUpdatePostMutation,
   useDeletePostMutation
} = postsApi;
