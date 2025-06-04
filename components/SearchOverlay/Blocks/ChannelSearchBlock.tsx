import { View, Text, TouchableOpacity } from "react-native";
import { useEffect } from "react";
import { SearchBlockProps } from "../SearchOverlay";
import { useGetChannelsQuery } from "@/redux/api/channelsApi";
import tw from "@/utility/tw";
import { Channel } from "@/schemas/channelSchema";

interface ChannelSearchProps extends SearchBlockProps {
   onSelect?: (arg: string) => void
}

export const ChannelSearchBlock = ({
   query,
   onLoadingChange,
   onSelect = () => { }
}: ChannelSearchProps) => {
   const { data, isSuccess, isError, isLoading } = useGetChannelsQuery({ search: query });
   const channels = data?.results ?? [];
   let content;

   useEffect(() => {
      if (isSuccess || isError) {
         onLoadingChange(false);
      } else { 
         onLoadingChange(true);
      }
   // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [isSuccess, isError]);
   

   if (isSuccess) {
      content = channels.map((channel) => (
         <TouchableOpacity
            key={channel.id}
            style={tw`p-3 border-b border-primary-300`}
            onPress={() => onSelect(channel.name)}
         >
            <Text>{channel.name}</Text>
         </TouchableOpacity>
      ));
   }
   else if (isLoading) {
      content = <Text>Loading. . .</Text>;
   }
   else if (isError) {
      content = <Text>Error</Text>;
   }

   return (
      <View style={tw`mb-6`}>
         <Text style={tw`text-lg font-bold mb-2`}>Channels</Text>
         {content}
      </View>
   );
};
