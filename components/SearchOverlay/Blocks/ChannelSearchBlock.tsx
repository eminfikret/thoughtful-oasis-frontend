import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SearchBlockProps } from "../SearchOverlay";
import { useGetChannelsQuery } from "@/redux/api/channelsApi";
import tw from "@/utility/tw";
import { Channel } from "@/schemas/channelSchema";

// TODO: With the most recent adjustments, I recon all different Blocks can be made a single component with nice set of props, but I won't be spending time on it now. 

interface ChannelSearchProps extends SearchBlockProps {
   onSelect?: (arg: Channel) => void;
   showAllOnEmptyQuery?: boolean;
   showTitle?: boolean;
   limit: number;
}

export const ChannelSearchBlock = ({
   query,
   limit,
   onLoadingChange,
   onSelect = () => { },
   showAllOnEmptyQuery = false,
   showTitle = true,
}: ChannelSearchProps) => {
   const [channels, setChannels] = useState<Channel[]>([]);
   const [offset, setOffset] = useState(0);
   const [hasMore, setHasMore] = useState(true);
   const [prevQuery, setPrevQuery] = useState("");

   const shouldSkip = query.trim() === "" && !showAllOnEmptyQuery;

   const { data, isFetching, isError } = useGetChannelsQuery(
      { search: query, limit, offset },
      { skip: shouldSkip }
   );

   // reset state when query changes
   useEffect(() => {
      setOffset(0);
      setHasMore(true);
   }, [query]);

   // append new results to existing
   useEffect(() => {
      if (!data?.results) return;

      setChannels((prev) => {
         // if the query has changed, or we're on the first page, replace
         if (query !== prevQuery || offset === 0) {
            return data.results;
         }
         // otherwise append
         return [...prev, ...data.results];
      });

      setHasMore(data.results.length === limit);
      setPrevQuery(query); // update the tracked query AFTER processing
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [data]);

   useEffect(() => {
      onLoadingChange(isFetching);
   }, [isFetching, onLoadingChange]);

   if (channels.length === 0 || (!showAllOnEmptyQuery && query === "")) return null;

   return (
      <View style={tw`mb-6`}>
         {showTitle && <Text style={tw`text-lg font-bold mb-2`}>Channels</Text>}

         {shouldSkip && <Text>Nothing found</Text>}

         {!shouldSkip && channels.map((channel) => (
            <TouchableOpacity
               key={channel.id}
               style={tw`p-3 border-b border-primary-300`}
               onPress={() => onSelect(channel)}
            >
               <Text>
                  <Text style={tw`text-secondary-300 text-lg`}>!</Text>
                  <Text style={tw`text-secondary-200 text-xl`}>{channel.name}</Text>
               </Text>
               <Text style={tw`font-vegur-light`}>{channel.description}</Text>
            </TouchableOpacity>
         ))}

         {hasMore && !isFetching && !isError && (
            <TouchableOpacity
               onPress={() => setOffset((prev) => prev + limit)}
               style={tw`p-3 bg-primary-100 rounded mt-2`}
            >
               <Text style={tw`text-center text-primary-800`}>Load More</Text>
            </TouchableOpacity>
         )}

         {(isFetching && offset > 0) && <Text>Loading more...</Text>}

         {isError && <Text style={tw`text-red-500`}>Error loading channels</Text>}
      </View>
   );
};
