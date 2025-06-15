import React, { useState } from "react";
import { View, Text } from "react-native";

import tw from "@/utility/tw";
import ArrowDownIcon from "@/assets/icons/ArrowDownIcon";
import SearchOverlay from "@/components/SearchOverlay/SearchOverlay";
import { ChannelSearchBlock } from "@/components/SearchOverlay/Blocks/ChannelSearchBlock";
import { Button } from "@/components/Button/Button";
import { Channel } from "@/schemas/channelSchema";

type ChannelDropdownProps = {
   channel?: Channel;
   placeholder?: string;
   onChange?: (channel: Channel) => void;
   disabled?: boolean;
   error?: string;
};

export const ChannelDropdown: React.FC<ChannelDropdownProps> = ({ channel, placeholder, onChange, disabled, error }) => {
   const [selectedChannel, setSelectedChannel] = useState(channel);
   const [overlayVisible, setOverlayVisible] = useState(false);

   const label = selectedChannel?.name ?? channel?.name ?? placeholder ?? "Channel";

   return (
      <View style={tw`flex flex-col`}>
         <Button
            variant="secondary"
            size="medium"
            style={tw`bg-primary-300 w-50 h-10 py-0`}
            onPress={() => {
               if (!disabled) setOverlayVisible(true);
            }}
            disabled={disabled}
         >
            <Text
               style={tw`text-lg font-vegur-bold text-primary-100 leading-none`}
               numberOfLines={1}
               ellipsizeMode="tail"
            >
               {label.length > 20 ? label.slice(0, 17) + "..." : label}
            </Text>
            {!disabled && (
               <ArrowDownIcon
                  width={30}
                  height={30}
                  fill={tw.color("text-primary-100")}
               />
            )}
         </Button>

         {error && (
            <Text style={tw`font-vegur text-falsey text-sm mt-1 ml-1`}>
               {error}
            </Text>
         )}

         {!disabled && (
            <SearchOverlay
               visible={overlayVisible}
               onClose={() => setOverlayVisible(false)}
               blocks={[
                  {
                     key: "channels",
                     render: (query, onLoadingChange) => (
                        <ChannelSearchBlock
                           query={query}
                           limit={20}
                           onLoadingChange={onLoadingChange}
                           showAllOnEmptyQuery={true}
                           showTitle={false}
                           onSelect={(selectedChannel) => {
                              setSelectedChannel(selectedChannel);
                              onChange && onChange(selectedChannel);
                              setOverlayVisible(false);
                           }}
                        />
                     ),
                  },
               ]}
            />
         )}
      </View>
   );
};
