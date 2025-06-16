import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Modal, { ModalProps } from "react-native-modal";

import tw from "@/utility/tw";
import { User } from "@/schemas/userSchema";

import ShareIcon from "@/assets/icons/ShareIcon";
import BookmarkIcon from "@/assets/icons/BookmarkIcon";
import TrashIcon from "@/assets/icons/TrashIcon";
import EditIcon from "@/assets/icons/EditIcon";
import CrossIcon from "@/assets/icons/CrossIcon";
import {Channel} from "@/schemas/channelSchema";

type ChannelMenuModalProps = Partial<ModalProps> & {
    channel: Channel;
    authUser: User;
    onClose: () => void;
    onShare: () => void;
    onEdit?: () => void;
    onDelete?: () => void;
    onBookmark?: () => void;
};

export const ChannelMenuModal = ({
   channel,
   authUser,
   onClose,
   onShare,
   onEdit,
   onDelete,
   onBookmark,
   isVisible = false,
   backdropOpacity = 0.3,
}: ChannelMenuModalProps) => {
   const isOwner = authUser.id === channel.owner.id && authUser.username === channel.owner.username;

   return (
      <Modal
         isVisible={isVisible}
         onBackdropPress={onClose}
         animationIn="zoomIn"
         animationOut="zoomOut"
         backdropOpacity={backdropOpacity}
         style={tw`flex flex-col justify-center items-center`}
      >
         <View style={tw`w-80 bg-primary-100 rounded-2xl gap-3 p-4 shadow-xl`}>
            <View style={tw`flex-col justify-between items-start gap-3`}>
               <View style={tw`flex-row justify-between w-full`}>
                  <Text style={tw`text-lg font-vegur-bold text-secondary-300`}>
                      Channel Menu
                  </Text>

                  <TouchableOpacity onPress={onClose} style={tw`p-1`}>
                     <CrossIcon width={18} height={18} fill={tw.color("bg-secondary-300")} />
                  </TouchableOpacity>
               </View>

               <View style={tw`flex-col gap-2`}>
                  <View style={tw`flex flex-col`}>
                     <Text
                        style={tw`text-sm font-vegur`}
                        numberOfLines={1}
                        ellipsizeMode="tail"
                     >
                         Name:{" "}
                        <Text
                           style={tw`text-secondary-200`}
                        >
                           {channel.name}
                        </Text>
                     </Text>
                     <Text
                        style={tw`text-sm font-vegur`}
                        numberOfLines={2}
                        ellipsizeMode="tail"
                     >
                         Description:{" "}
                        <Text
                           style={tw`text-secondary-200`}
                        >
                           {channel.description}
                        </Text>
                     </Text>
                     <Text
                        style={tw`text-sm font-vegur`}
                        numberOfLines={1}
                        ellipsizeMode="tail"
                     >
                         Owner:{" "}
                        <Text
                           style={tw`text-secondary-200`}
                        >
                            @{channel.owner.username}
                        </Text>
                     </Text>
                  </View>
               </View>
            </View>

            <View style={tw`flex flex-col gap-1`}>
               <TouchableOpacity onPress={onShare} style={tw`flex flex-row items-center py-3 gap-3`}>
                  <ShareIcon width={20} height={20} fill={tw.color("bg-secondary-200")} />
                  <Text style={tw`text-base font-vegur text-neutral-800`}>Share</Text>
               </TouchableOpacity>

               <View style={tw`items-center`}>
                  <View style={tw`w-full h-0.1 bg-primary-300`} />
               </View>

               {isOwner ? (
                  <>
                     <TouchableOpacity onPress={onEdit} style={tw`flex flex-row items-center py-3 gap-3`}>
                        <EditIcon width={20} height={20} fill={tw.color("bg-secondary-200")} />
                        <Text style={tw`text-base font-vegur text-neutral-800`}>Edit Channel</Text>
                     </TouchableOpacity>

                     <View style={tw`items-center`}>
                        <View style={tw`w-full h-0.1 bg-primary-300`} />
                     </View>

                     {onDelete && (
                        <>
                           <TouchableOpacity
                              onPress={onDelete}
                              style={tw`flex flex-row items-center py-3 gap-3`}>
                              <TrashIcon width={20} height={20} fill={tw.color("red-500")} />
                              <Text style={tw`text-base font-vegur text-red-500`}>Delete Channel</Text>
                           </TouchableOpacity>
                        </>
                     )}

                  </>
               ) : (
                  <TouchableOpacity onPress={onBookmark} style={tw`flex flex-row items-center py-3 gap-3`}>
                     <BookmarkIcon width={20} height={20} fill={tw.color("bg-secondary-200")} />
                     <Text style={tw`text-base font-vegur text-neutral-800`}>Save Channel</Text>
                  </TouchableOpacity>
               )}
            </View>
         </View>
      </Modal>
   );
};