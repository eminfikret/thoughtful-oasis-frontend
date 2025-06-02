import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

import tw from "@/utility/tw";
import { Post } from "@/schemas/postSchema";

// import { PostCardStatus } from "@/components/Post/Card/Status/PostCardStatus";
import { PostCardActions } from "@/components/Post/Card/Actions/PostCardActions";

interface PostCardProps {
    post: Post;
    onOpenPost: () => void;
    onViewStatus: () => void;
}

export const PostCard = ({
   post,
   onOpenPost,
   // onViewStatus,
}: PostCardProps) => {
   return (
      <View style={tw`gap-2`}>
         <TouchableOpacity onPress={onOpenPost}>
            <Text style={tw`font-vegur text-lg text-secondary-300`}>
               <Text style={tw`font-vegur-light text-secondary-300`}>{post.createdAt.toLocaleDateString()}</Text> on{" "}
               <Text style={tw`font-vegur-bold text-secondary-300`}>{post.channel.name}</Text> by{" "}
               <Text style={tw`font-vegur-medium text-secondary-300`}>@{post.author.username}</Text>
            </Text>

            <Text numberOfLines={4} style={tw`font-vegur text-sm text-black`}>{post.content}</Text>
         </TouchableOpacity>

         <PostCardActions
            upvotes={post.votes.upvotes}
            downvotes={post.votes.downvotes}
            userVote={post.userVote}
            onUpvote={() => {}}
            onDownvote={() => {}}
            onComment={() => {}}
            onMore={() => {}}
         />

         {/*<PostCardStatus status={"contradicted"} onView={onViewStatus} />*/}
      </View>
   );
};
