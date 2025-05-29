import { HttpMethod } from "@/types/http";
import type { Channel } from "@/types/channels";

import { api } from "./api";
import { PostResponse } from "@/types/posts";
import { camelize } from "@/utility/camelize";

type ChannelsQueryParams = {
   limit?: number,
   offset?: number,
   search?: string
}

export const channelsApi = api.injectEndpoints({
   endpoints: (builder) => ({
      getChannels: builder.query<PostResponse, ChannelsQueryParams>({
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
         transformResponse: (res) => camelize<PostResponse>(res),
      }),
      getChannel: builder.query<Channel, string>({
         query: (channelId) => ({
            url: `/channel/${channelId}/`,
            method: HttpMethod.GET,
         }),
      }),
   }),
});

export const {
   useGetChannelQuery,
   useGetChannelsQuery,
} = channelsApi;
