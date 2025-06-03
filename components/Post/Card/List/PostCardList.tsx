import React from "react";
import { ScrollView, View } from "react-native";

import tw from "@/utility/tw";
import { Post, PostId } from "@/schemas/postSchema";
import { User } from "@/schemas/userSchema";

import { PostCard } from "@/components/Post/Card/PostCard";

interface PostCardListProps {
    posts: Post[];
    user: User;
    onView: (postId: PostId) => void;
    onUpvote: (postId: PostId) => void;
    onDownvote: (postId: PostId) => void;
    onComment: (postId: PostId) => void;
    onEdit: (postId: PostId) => void;
    onDelete: (postId: PostId) => void;
    onShare: (postId: PostId) => void;
    onBookmark: (postId: PostId) => void;
}

export const PostCardList = ({
   posts,
   user,
   onView,
   onUpvote,
   onDownvote,
   onComment,
   onEdit,
   onDelete,
   onShare,
   onBookmark
}: PostCardListProps) => {
   return (
      <ScrollView>
         <View style={tw`p-2 gap-6`}>
            {posts.map((post) => (
               <React.Fragment key={post.id}>
                  <PostCard
                     post={post}
                     user={user}
                     onOpenPost={() => onView(post.id)}
                     onUpvote={() => onUpvote(post.id)}
                     onDownvote={() => onDownvote(post.id)}
                     onComment={() => onComment(post.id)}
                     onEdit={() => onEdit(post.id)}
                     onDelete={() => onDelete(post.id)}
                     onShare={() => onShare(post.id)}
                     onBookmark={() => onBookmark(post.id)}
                  />
                  <View style={tw`items-center`}>
                     <View style={tw`w-full h-0.4 bg-primary-300`} />
                  </View>
               </React.Fragment>
            ))}
         </View>
      </ScrollView >
   );
};
