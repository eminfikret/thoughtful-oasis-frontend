import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SearchBlockProps } from "../SearchOverlay";
import { useGetChannelsQuery } from "@/redux/api/channelsApi";
import tw from "@/utility/tw";
import { Channel } from "@/schemas/channelSchema";

interface ChannelSearchProps extends SearchBlockProps {
   onSelect?: (arg: Channel) => void;
}

export const ChannelSearchBlock = ({
   query,
   onLoadingChange,
   onSelect = () => {},
}: ChannelSearchProps) => {
   const [channels, setChannels] = useState<Channel[]>([]);
   const [offset, setOffset] = useState(0);
   const [hasMore, setHasMore] = useState(true);

   const limit = 3;
   const shouldSkip = query.trim() === "";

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
         // if it's a new query or first page, replace
         return offset === 0 ? data.results : [...prev, ...data.results];
      });

      // determine if there's more to fetch
      setHasMore(data.results.length === limit);
   }, [data, offset]);
   

   useEffect(() => {
      onLoadingChange(isFetching);
   }, [isFetching, onLoadingChange]);

   return (
      <View style={tw`mb-6`}>
         <Text style={tw`text-lg font-bold mb-2`}>Channels</Text>

         {shouldSkip && <Text>Nothing found</Text>}

         {!shouldSkip && channels.map((channel) => (
            <TouchableOpacity
               key={channel.id}
               style={tw`p-3 border-b border-primary-300`}
               onPress={() => onSelect(channel)}
            >
               <Text>{channel.name}</Text>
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

         {isFetching && offset > 0 && <Text>Loading more...</Text>}

         {isError && <Text style={tw`text-red-500`}>Error loading channels</Text>}
      </View>
   );
};
