import React from "react";
import {View, Text, TouchableOpacity} from "react-native";
import tw from "@/utility/tw";
import { PostCardStatus } from "@/components/Post/PostCardStatus";
import {Post} from "@/schemas/postSchema";
import {PostCardActions} from "@/components/Post/PostCardActions";

interface PostCardProps {
    post: Post;
    onOpenPost: () => void;
    onViewStatus: () => void;
}

export const PostCard = ({
   post,
   onOpenPost,
   onViewStatus,
}: PostCardProps) => {
   return (
      <View style={tw`gap-2`}>
         <TouchableOpacity onPress={onOpenPost}>
            <Text style={tw`font-vegur text-lg text-secondary-300`}>
               <Text style={tw`font-vegur-light text-secondary-300`}>{post.date.toLocaleDateString()}</Text> on{" "}
               <Text style={tw`font-vegur-bold text-secondary-300`}>{post.topic}</Text> by{" "}
               <Text style={tw`font-vegur-medium text-secondary-300`}>@{post.author}</Text>
            </Text>

            <Text numberOfLines={4} style={tw`font-vegur text-sm text-black`}>{post.content}</Text>
         </TouchableOpacity>

         <PostCardActions
            agrees={post.agrees}
            disagrees={post.disagrees}
            onAgree={() => {}}
            onDisagree={() => {}}
            onComment={() => {}}
            onMore={() => {}}
            vote={post.vote}
         />

         <PostCardStatus status={post.status} onPress={onViewStatus} />
      </View>
   );
};
