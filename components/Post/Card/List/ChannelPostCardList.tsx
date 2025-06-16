import { Fragment } from "react";
import {
   ScrollView,
   RefreshControl,
   ActivityIndicator,
   View,
} from "react-native";

import tw from "@/utility/tw";

import { Post, PostId } from "@/schemas/postSchema";
import { User } from "@/schemas/userSchema";

import { PostCard } from "@/components/Post/Card/PostCard";
import { PostCardListEmpty } from "@/components/Post/Card/List/PostCardListEmpty";

interface ChannelPostCardListProps {
    posts: Post[];
    postsLoading: boolean;
    authUser: User;
    onRefresh: () => void;
    onView: (postId: PostId) => void;
    onComment: (postId: PostId) => void;
    onEdit: (postId: PostId) => void;
    onShare: (postId: PostId) => void;
    onBookmark: (postId: PostId) => void;
    onDelete: (postId: PostId) => void;
}

export const ChannelPostCardList = ({
   posts,
   postsLoading,
   authUser,
   onRefresh,
   onView,
   onComment,
   onEdit,
   onShare,
   onBookmark,
   onDelete,
}: ChannelPostCardListProps) => {
   if (postsLoading && posts.length === 0) {
      return (
         <View style={tw`flex-1 justify-center items-center`}>
            <ActivityIndicator size="large" color="#000" />
         </View>
      );
   }

   if (!postsLoading && posts.length === 0) {
      return (
         <ScrollView
            refreshControl={
               <RefreshControl refreshing={postsLoading} onRefresh={onRefresh} />
            }
         >
            <View style={tw`flex-1 justify-center items-center`}>
               <PostCardListEmpty />
            </View>
         </ScrollView>
      );
   }

   return (
      <ScrollView
         refreshControl={
            <RefreshControl refreshing={postsLoading} onRefresh={onRefresh} />
         }
      >
         <View style={tw`p-2 gap-6`}>
            {posts.map((post, index) => (
               <Fragment key={post.id}>
                  <PostCard
                     post={post}
                     user={authUser}
                     onView={() => onView(post.id)}
                     onOpenPost={() => onView(post.id)}
                     onComment={() => onComment(post.id)}
                     onEdit={() => onEdit(post.id)}
                     onShare={() => onShare(post.id)}
                     onBookmark={() => onBookmark(post.id)}
                     onDelete={() => onDelete(post.id)}
                  />
                  {posts.length > index + 1 && (
                     <View style={tw`items-center`}>
                        <View style={tw`w-full h-0.4 bg-primary-300`} />
                     </View>
                  )}
               </Fragment>
            ))}
         </View>
      </ScrollView>
   );
};
