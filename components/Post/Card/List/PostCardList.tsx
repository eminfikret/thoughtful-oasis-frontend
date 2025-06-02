import React from "react";
import {ScrollView, View} from "react-native";

import tw from "@/utility/tw";
import {Post, PostId} from "@/schemas/postSchema";

import { PostCard } from "@/components/Post/Card/PostCard";

interface PostCardListProps {
    posts: Post[];
    onView: (postId: PostId) => void;
}

export const PostCardList = ({ posts, onView }: PostCardListProps) => {
   return (
      <ScrollView>
         <View style={tw`p-2 gap-6`}>
            {posts.map((post) => (
               <React.Fragment key={post.id}>
                  <PostCard post={post} onViewStatus={() => onView(post.id)} onOpenPost={() => onView(post.id)} />
                  <View style={tw`items-center`}>
                     <View style={tw`w-full h-0.4 bg-primary-300`} />
                  </View>
               </React.Fragment>
            ))}
         </View>
      </ScrollView >
   );
};
