import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SearchBlockProps } from "../SearchOverlay";
import tw from "@/utility/tw";

const dummyChannels = [
   { id: "1", channel: "Mathematics" },
   { id: "2", channel: "Biology" },
   { id: "3", channel: "Forensics" },
];

interface ChannelSearchProps extends SearchBlockProps {
   onSelect?: (arg: string) => void
}

export function ChannelSearchBlock({ query, onLoadingChange, onSelect = () => { } }: ChannelSearchProps) {
   const [results, setResults] = useState<typeof dummyChannels>([]);

   useEffect(() => {
      onLoadingChange(true);

      const timeout = setTimeout(() => {
         const filtered = dummyChannels.filter((c) =>
            c.channel.toLowerCase().includes(query.toLowerCase())
         );
         setResults(filtered);
         onLoadingChange(false);
      }, 300);

      return () => clearTimeout(timeout);
      // onLoadingChange is passed from SearchOverlay as an inline function
      // because its recreated every render, not a good idea to have it as useEffect dependency
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [query]);

   if (!results.length) return null;

   return (
      <View style={tw`mb-6`}>
         <Text style={tw`text-lg font-bold mb-2`}>Channels</Text>
         {results.map((channel) => (
            <TouchableOpacity
               key={channel.id}
               style={tw`p-3 border-b border-primary-300`}
               onPress={() => onSelect(channel.channel)}
            >
               <Text>{channel.channel}</Text>
            </TouchableOpacity>
         ))}
      </View>
   );
}
