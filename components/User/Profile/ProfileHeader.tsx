import React from "react";
import { View, Text } from "react-native";

import tw from "@/utility/tw";
import EditIcon from "@/assets/icons/EditIcon";

import { Avatar } from "@/components/User/Avatar/Avatar";
import { Button } from "@/components/Button/Button";

type ProfileHeaderProps = {
    name: string;
    username: string;
    bio?: string;
    avatarUri?: string;
    showEditButton?: boolean;
    onEditPress?: () => void;
};

export const ProfileHeader = ({
   name,
   username,
   bio,
   avatarUri,
   showEditButton = true,
   onEditPress,
}: ProfileHeaderProps) => {
   return (
      <View style={tw`flex flex-row sm:flex-col items-center gap-2`}>
         <Avatar size="lg"  uri={avatarUri ? { uri: avatarUri } : undefined}/>

         <View style={tw`flex flex-1 flex-col gap-1`}>
            <View style={tw`flex flex-row flex-wrap items-baseline gap-1`}>
               <Text style={tw`font-vegur-bold text-2xl text-secondary-300`}>{name}</Text>
               <Text style={tw`font-vegur-light text-lg text-secondary-300`}>{username}</Text>
            </View>

            {bio && (
               <Text style={tw`font-vegur text-lg text-wrap text-secondary-300 w-56 ml-4`}>
                  {bio}
               </Text>
            )}

            {showEditButton && (
               <Button variant={"secondary"} size={"small"} style={tw`w-20 h-9`} onPress={onEditPress}>
                  <Text style={tw`font-vegur text-lg text-primary-100`}>Edit</Text>
                  <EditIcon width={14} height={14} fill={tw.color("text-primary-100")} />
               </Button>
            )}
         </View>
      </View>
   );
};
