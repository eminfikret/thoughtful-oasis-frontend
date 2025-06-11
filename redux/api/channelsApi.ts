import { HttpMethod } from "@/constants/http";
import { api } from "./api";
import { camelize } from "@/utility/camelize";
import { Channel } from "@/schemas/channelSchema";
import { ListPayload } from "@/utility/listPlayload";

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
      getChannel: builder.query<Channel, string>({
         query: (channelId) => ({
            url: `/channel/${channelId}/`,
            method: HttpMethod.GET,
         }),
         transformResponse: (res) => camelize<Channel>(res),
      }),
   }),
});

export const {
   useGetChannelQuery,
   useGetChannelsQuery,
} = channelsApi;
