import React, { useState } from "react";
import { View, Text } from "react-native";

import tw from "@/utility/tw";
import ArrowDownIcon from "@/assets/icons/ArrowDownIcon";
import SearchOverlay from "@/components/SearchOverlay/SearchOverlay";
import { ChannelSearchBlock } from "@/components/SearchOverlay/Blocks/ChannelSearchBlock";
import { Button } from "@/components/Button/Button";
import {Channel} from "@/schemas/channelSchema";

type ChannelDropdownProps = {
    channel?: Channel;
    onChange: (channel: Channel) => void;
    error?: string;
};

export const ChannelDropdown: React.FC<ChannelDropdownProps> = ({ channel, onChange, error }) => {
   const [selectedChannel, setSelectedChannel] = useState(channel);
   const [overlayVisible, setOverlayVisible] = useState(false);

   return (
      <View style={tw`flex flex-col`}>
         <Button
            variant="secondary"
            size="medium"
            style={tw`bg-primary-300 w-50 h-10 py-0`}
            onPress={() => setOverlayVisible(true)}
         >
            <Text
               style={tw`text-lg font-vegur-bold text-primary-100 leading-none`}
               numberOfLines={1}
               ellipsizeMode="tail"
            >
               {selectedChannel?.name
                  ? selectedChannel.name.length > 20
                     ? selectedChannel.name.slice(0, 17) + "..."
                     : selectedChannel.name
                  : "Channel"}
            </Text>
            <ArrowDownIcon
               width={30}
               height={30}
               fill={tw.color("text-primary-100")}
            />
         </Button>
         {error && (
            <Text style={tw`font-vegur text-falsey text-sm mt-1 ml-1`}>
               {error}
            </Text>
         )}
         <SearchOverlay
            visible={overlayVisible}
            onClose={() => setOverlayVisible(false)}
            blocks={[
               {
                  key: "channels",
                  render: (query, onLoadingChange) => (
                     <ChannelSearchBlock
                        query={query}
                        onLoadingChange={onLoadingChange}
                        onSelect={(selectedChannel) => {
                           setSelectedChannel(selectedChannel);
                           onChange(selectedChannel);
                           setOverlayVisible(false);
                        }}
                     />
                  ),
               },
            ]}
         />
      </View>
   );
};
