import { HttpMethod } from "@/constants/http";
import { api } from "./api";
import { camelize } from "@/utility/camelize";
import {Channel, ChannelId, ChannelSchema, CreateChannel, UpdateChannel} from "@/schemas/channelSchema";
import {Post, PostResponseSchema} from "@/schemas/postSchema";
import {PaginatedResponse, PaginatedResponseSchema} from "@/schemas/paginationSchema";
import {Subscriptions, SubscriptionsSchema} from "@/schemas/subscriptionsSchema";
import {Tags} from "@/redux/constants/tags";

type ChannelsQueryParams = {
   limit?: number,
   offset?: number,
   search?: string
}

export const channelsApi = api.injectEndpoints({
   overrideExisting: true,
   endpoints: (builder) => ({
      getChannels: builder.query<PaginatedResponse<Channel>, ChannelsQueryParams>({
         query: (args) => {
            const { limit, offset, search } = args;
            let fullUrl = "/channels/?";
            if (limit) fullUrl = `${fullUrl}&limit=${limit}`;
            if (offset) fullUrl = `${fullUrl}&offset=${offset}`;
            if (search) fullUrl = `${fullUrl}&search=${search}`;
            return {
               url: fullUrl,
               method: HttpMethod.GET
            };
         },
         transformResponse: (res) => {
            const camelized = camelize<PaginatedResponse<Channel>>(res);
            return PaginatedResponseSchema(ChannelSchema).parse(camelized);
         },
         providesTags: [Tags.Channels],
      }),
      getChannel: builder.query<Channel, ChannelId>({
         query: (id) => ({
            url: `/channels/${id}/`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => {
            const camelized = camelize<Channel>(res);
            return ChannelSchema.parse(camelized);
         },
         providesTags: (_res, _err, id) => [
            { type: Tags.Channel, id }
         ],
      }),
      createChannel: builder.mutation<Channel, CreateChannel>({
         query: (data) => ({
            url: "/channels/",
            method: HttpMethod.POST,
            body: data,
         }),
         transformResponse: (res) => {
            const camelized = camelize<Channel>(res);
            return ChannelSchema.parse(camelized);
         },
         invalidatesTags: [Tags.Channels],
      }),
      updateChannel: builder.mutation<Channel, { id: ChannelId; data: UpdateChannel }>({
         query: ({ id, data }) => ({
            url: `/channels/${id}/`,
            method: HttpMethod.PATCH,
            body: data,
         }),
         transformResponse: (res) => {
            const camelized = camelize<Channel>(res);
            return ChannelSchema.parse(camelized);
         },
         invalidatesTags: (_res, _err, { id }) => [
            Tags.Channels,
            Tags.Posts,
            Tags.PostsHome,
            { type: Tags.Channel, id },
            { type: Tags.ChannelPosts, id },
         ].filter(Boolean),
      }),
      deleteChannel: builder.mutation<void, Channel>({
         query: ({ id }) => ({
            url: `/channels/${id}/`,
            method: HttpMethod.DELETE,
         }),
         invalidatesTags: (_res, _err, { id, owner }) => [
            Tags.Channels,
            Tags.Posts,
            Tags.PostsHome,
            { type: Tags.Channel, id },
            { type: Tags.ChannelPosts, id },
            { type: Tags.UserPosts, id: owner.id },
         ],
      }),
      getChannelPosts: builder.query<PaginatedResponse<Post>, ChannelId>({
         query: (id) => ({
            url: `/channels/${id}/posts/`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => {
            const camelized = camelize<PaginatedResponse<Post>>(res);
            return PaginatedResponseSchema(PostResponseSchema).parse(camelized);
         },
         providesTags: (_res, _err, id) => [
            { type: Tags.ChannelPosts, id }
         ],
      }),
      getChannelSubscriptions: builder.query<PaginatedResponse<Subscriptions>, ChannelId>({
         query: (id) => ({
            url: `/channels/${id}/subscriptions/`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => {
            const camelized = camelize<PaginatedResponse<Subscriptions>>(res);
            return PaginatedResponseSchema(SubscriptionsSchema).parse(camelized);
         },
         providesTags: (_res, _err, id) => [
            { type: Tags.ChannelSubscriptions, id },
         ],
      }),
      subscribeToChannel: builder.mutation<void, ChannelId>({
         query: (id) => ({
            url: `/channels/${id}/subscribe/`,
            method: HttpMethod.POST,
         }),
         invalidatesTags: (_res, _err, id) => [
            { type: Tags.Channel, id },
            { type: Tags.ChannelSubscriptions, id },
         ],
      }),
      unsubscribeFromChannel: builder.mutation<void, ChannelId>({
         query: (channelId) => ({
            url: `/channels/${channelId}/unsubscribe/`,
            method: HttpMethod.DELETE,
         }),
         invalidatesTags: (_res, _err, id) => [
            { type: Tags.Channel, id },
            { type: Tags.ChannelSubscriptions, id },
         ],
      }),
   }),
});

export const {
   useGetChannelQuery,
   useGetChannelsQuery,
   useCreateChannelMutation,
   useUpdateChannelMutation,
   useDeleteChannelMutation,
   useGetChannelPostsQuery,
   useGetChannelSubscriptionsQuery,
   useSubscribeToChannelMutation,
   useUnsubscribeFromChannelMutation,
} = channelsApi;

