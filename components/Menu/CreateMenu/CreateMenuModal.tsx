import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Modal, { ModalProps } from "react-native-modal";

import tw from "@/utility/tw";

import CrossIcon from "@/assets/icons/CrossIcon";
import PlusIcon from "@/assets/icons/PlusIcon";

type CreateMenuModalProps = Partial<ModalProps> & {
    onCreatePost: () => void;
    onCreateChannel: () => void;
    onClose: () => void;
};

export const CreateMenuModal = ({
   isVisible = false,
   backdropOpacity = 0.3,
   onCreatePost,
   onCreateChannel,
   onClose,
}: CreateMenuModalProps) => {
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
                      Menu
                  </Text>

                  <TouchableOpacity onPress={onClose} style={tw`p-1`}>
                     <CrossIcon width={18} height={18} fill={tw.color("bg-secondary-300")} />
                  </TouchableOpacity>
               </View>
            </View>

            <View style={tw`flex flex-col gap-1`}>
               <TouchableOpacity onPress={onCreatePost} style={tw`flex flex-row items-center py-3 gap-3`}>
                  <PlusIcon width={20} height={20} fill={tw.color("bg-secondary-200")} />
                  <Text style={tw`text-base font-vegur text-neutral-800`}>Create a post</Text>
               </TouchableOpacity>

               <View style={tw`items-center`}>
                  <View style={tw`w-full h-0.1 bg-primary-300`} />
               </View>

               <TouchableOpacity onPress={onCreateChannel} style={tw`flex flex-row items-center py-3 gap-3`}>
                  <PlusIcon width={20} height={20} fill={tw.color("bg-secondary-200")} />
                  <Text style={tw`text-base font-vegur text-neutral-800`}>Create a channel</Text>
               </TouchableOpacity>
            </View>
         </View>
      </Modal>
   );
};