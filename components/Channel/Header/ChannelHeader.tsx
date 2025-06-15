import React from "react";
import { View, Text } from "react-native";
import { Button } from "@/components/Button/Button";
import tw from "@/utility/tw";
import { Channel } from "@/schemas/channelSchema";
import EditIcon from "@/assets/icons/EditIcon";

interface ChannelHeaderProps {
    channel: Channel;
    isOwner: boolean;
    isSubscribed: boolean;
    onToggleSubscription: () => void;
}

export const ChannelHeader = ({
   channel,
   isOwner,
   isSubscribed,
   onToggleSubscription,
}: ChannelHeaderProps) => (
   <View style={tw`flex flex-row sm:flex-col items-center gap-2`}>
      <View style={tw`flex flex-1 flex-col gap-1 px-2`}>
         <View style={tw`flex flex-col gap-1`}>
            <View style={tw`flex flex-row flex-wrap items-baseline gap-3`}>
               <Text style={tw`font-vegur-bold text-2xl text-secondary-300`}>!{channel.name}</Text>
               <Text style={tw`font-vegur-light text-lg text-secondary-300`}>@{channel.owner.username}</Text>
            </View>

            <Text style={tw`font-vegur text-lg text-wrap`}>
               {channel.description}
            </Text>

            <Text style={tw`font-vegur text-sm text-wrap`}>
               {channel.numbOfSubscribers} subscribers
            </Text>
         </View>

         <View style={tw`flex flex-row justify-end gap-2`}>
            <Button variant={"secondary"} size={"small"} style={tw`w-35 h-9`} onPress={onToggleSubscription}>
               <Text style={tw`font-vegur text-lg text-primary-100`}>
                  {isSubscribed ? "Unsubscribe" : "Subscribe"}
               </Text>
            </Button>
            {isOwner && (
               <Button variant={"secondary"} size={"small"} style={tw`w-20 h-9`} onPress={() => {}}>
                  <Text style={tw`font-vegur text-lg text-primary-100`}>Edit</Text>
                  <EditIcon width={14} height={14} fill={tw.color("text-primary-100")} />
               </Button>
            )}
         </View>

      </View>
   </View>
);
