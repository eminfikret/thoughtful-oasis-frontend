import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Modal, { ModalProps } from "react-native-modal";

import tw from "@/utility/tw";
import {Post, PostId} from "@/schemas/postSchema";
import { User } from "@/schemas/userSchema";

import ShareIcon from "@/assets/icons/ShareIcon";
import BookmarkIcon from "@/assets/icons/BookmarkIcon";
import TrashIcon from "@/assets/icons/TrashIcon";
import EditIcon from "@/assets/icons/EditIcon";
import CrossIcon from "@/assets/icons/CrossIcon";

type PostMenuModalProps = Partial<ModalProps> & {
    post: Post;
    user: User;
    onClose: () => void;
    onShare: () => void;
    onEdit?: () => void;
    onDelete?: (postId: PostId) => void;
    onBookmark?: () => void;
};

export const PostMenuModal = ({
   post,
   user,
   onClose,
   onShare,
   onEdit,
   onDelete,
   onBookmark,
   isVisible = false,
   backdropOpacity = 0.3,
}: PostMenuModalProps) => {
   const isOwner = user.id === post.author.id && user.username === post.author.username;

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
                     Post Menu
                  </Text>

                  <TouchableOpacity onPress={onClose} style={tw`p-1`}>
                     <CrossIcon width={18} height={18} fill={tw.color("bg-secondary-300")} />
                  </TouchableOpacity>
               </View>

               <View style={tw`flex-col gap-2`}>
                  <View style={tw`flex flex-col`}>
                     <Text
                        style={tw`text-sm font-vegur`}
                     >
                        Title:{" "}
                        <Text
                           style={tw`text-secondary-200`}
                        >
                           {post.title}
                        </Text>
                     </Text>
                     <Text
                        style={tw`text-sm font-vegur`}
                     >
                        Channel:{" "}
                        <Text
                           style={tw`text-secondary-200`}
                        >
                           {post.channel.name}
                        </Text>
                     </Text>
                     <Text
                        style={tw`text-sm font-vegur`}
                     >
                        Author:{" "}
                        <Text
                           style={tw`text-secondary-200`}
                        >
                           @{post.author.username}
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
                        <Text style={tw`text-base font-vegur text-neutral-800`}>Edit Post</Text>
                     </TouchableOpacity>

                     <View style={tw`items-center`}>
                        <View style={tw`w-full h-0.1 bg-primary-300`} />
                     </View>

                     {onDelete && (
                        <>
                           <TouchableOpacity
                              onPress={() => onDelete(post.id)}
                              style={tw`flex flex-row items-center py-3 gap-3`}>
                              <TrashIcon width={20} height={20} fill={tw.color("red-500")} />
                              <Text style={tw`text-base font-vegur text-red-500`}>Delete Post</Text>
                           </TouchableOpacity>
                        </>
                     )}

                  </>
               ) : (
                  <TouchableOpacity onPress={onBookmark} style={tw`flex flex-row items-center py-3 gap-3`}>
                     <BookmarkIcon width={20} height={20} fill={tw.color("bg-secondary-200")} />
                     <Text style={tw`text-base font-vegur text-neutral-800`}>Save Post</Text>
                  </TouchableOpacity>
               )}
            </View>
         </View>
      </Modal>
   );
};