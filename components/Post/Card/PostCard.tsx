import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";

import tw from "@/utility/tw";
import { Post } from "@/schemas/postSchema";
import { User } from "@/schemas/userSchema";

// import { PostCardStatus } from "@/components/Post/Card/Status/PostCardStatus";
import { PostCardActions } from "@/components/Post/Card/Actions/PostCardActions";
import { PostMenuModal } from "@/components/Post/Menu/PostMenuModal";


interface PostCardProps {
    post: Post;
    user: User;
    onOpenPost: () => void;
    // onViewStatus: () => void;
    onUpvote: () => void;
    onDownvote: () => void;
    onComment: () => void;
    onDelete: () => void;
    onEdit: () => void;
    onShare: () => void;
    onBookmark: () => void;
}

export const PostCard = ({
   post,
   user,
   onOpenPost,
   // onViewStatus,
   onUpvote,
   onDownvote,
   onComment,
   onDelete,
   onEdit,
   onShare,
   onBookmark
}: PostCardProps) => {
   const [menuVisible, setMenuVisible] = useState(false);
    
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
            onUpvote={onUpvote}
            onDownvote={onDownvote}
            onComment={onComment}
            onMore={() => setMenuVisible(true)}
         />

         {/*<PostCardStatus status={"contradicted"} onView={onViewStatus} />*/}

         <PostMenuModal
            isVisible={menuVisible}
            post={post}
            user={user}
            onClose={() => setMenuVisible(false)}
            onEdit={onEdit}
            onDelete={onDelete}
            onBookmark={onBookmark}
            onShare={onShare}
         />
      </View>
   );
};
