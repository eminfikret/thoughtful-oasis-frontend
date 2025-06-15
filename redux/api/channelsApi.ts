import { HttpMethod } from "@/constants/http";
import { api } from "./api";
import { camelize } from "@/utility/camelize";
import {Channel, ChannelId, ChannelSchema} from "@/schemas/channelSchema";
import { ListPayload } from "@/utility/listPlayload";
import {Post, PostResponseSchema} from "@/schemas/postSchema";
import {PaginatedResponse, PaginatedResponseSchema} from "@/schemas/paginationSchema";
import {Subscriptions, SubscriptionsSchema} from "@/schemas/subscriptionsSchema";

type ChannelsQueryParams = {
   limit?: number,
   offset?: number,
   search?: string
}

export const channelsApi = api.injectEndpoints({
   overrideExisting: true,
   endpoints: (builder) => ({
      getChannels: builder.query<ListPayload<Channel>, ChannelsQueryParams>({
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
         transformResponse: (res) => camelize<ListPayload<Channel>>(res),
      }),
      getChannel: builder.query<Channel, ChannelId>({
         query: (channelId) => ({
            url: `/channels/${channelId}/`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => {
            const camelized = camelize<Channel>(res);
            return ChannelSchema.parse(camelized);
         },
      }),
      getChannelPosts: builder.query<PaginatedResponse<Post>, ChannelId>({
         query: (channelId) => ({
            url: `/channels/${channelId}/posts/`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => {
            const camelized = camelize<PaginatedResponse<Post>>(res);
            return PaginatedResponseSchema(PostResponseSchema).parse(camelized);
         },
      }),
      getChannelSubscriptions: builder.query<PaginatedResponse<Subscriptions>, ChannelId>({
         query: (channelId) => ({
            url: `/channels/${channelId}/subscriptions/`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => {
            const camelized = camelize<PaginatedResponse<Subscriptions>>(res);
            return PaginatedResponseSchema(SubscriptionsSchema).parse(camelized);
         },
      }),
      subscribeToChannel: builder.mutation<void, ChannelId>({
         query: (channelId) => ({
            url: `/channels/${channelId}/subscribe/`,
            method: HttpMethod.POST,
         }),
      }),
      unsubscribeFromChannel: builder.mutation<void, ChannelId>({
         query: (channelId) => ({
            url: `/channels/${channelId}/unsubscribe/`,
            method: HttpMethod.DELETE,
         }),
      }),
   }),
});

export const {
   useGetChannelQuery,
   useGetChannelsQuery,
   useGetChannelPostsQuery,
   useGetChannelSubscriptionsQuery,
   useSubscribeToChannelMutation,
   useUnsubscribeFromChannelMutation,
} = channelsApi;

