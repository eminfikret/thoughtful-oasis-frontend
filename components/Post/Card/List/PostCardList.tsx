import {
   Fragment,
   useEffect,
   useState
} from "react";
import {
   ActivityIndicator,
   RefreshControl,
   ScrollView,
   View
} from "react-native";
import {
   Post,
   PostId
} from "@/schemas/postSchema";
import { User } from "@/schemas/userSchema";
import { PostCard } from "@/components/Post/Card/PostCard";
import tw from "@/utility/tw";
import {
   useDeletePostMutation,
   useGetPostsByUserIdQuery
} from "@/redux/api/postsApi";
import { PostCardListEmpty } from "@/components/Post/Card/List/PostCardListEmpty";
import PopUpNotification from "@/components/PopUpNotification";
import { ArrayOfClaimWithAnalyzedFactCheck } from "@/schemas/claimSchema";

interface PostCardListProps {
    posts: Post[];
    arePostsLoading: boolean;
    refetchPosts: () => void;
    postsError?: string;
    authUser: User;
    onView: (postId: PostId) => void;
    onComment: (postId: PostId) => void;
    onEdit: (postId: PostId) => void;
    onBlurb: (claims: ArrayOfClaimWithAnalyzedFactCheck | undefined) => void;
    onShare: (postId: PostId) => void;
    onBookmark: (postId: PostId) => void;
}

export const PostCardList = ({
   posts,
   arePostsLoading,
   refetchPosts,
   postsError,
   authUser,
   onView,
   onComment,
   onEdit,
   onShare,
   onBookmark,
   onBlurb
}: PostCardListProps) => {
   const [deletePost] = useDeletePostMutation();

   const handleDeletePost = async (post: Post) => {
      await deletePost(post).catch((error) => {
         console.error("Delete of post failed:", error);
      });
   };

   if (posts.length === 0) {
      return (
         <ScrollView
            refreshControl={
               <RefreshControl refreshing={arePostsLoading} onRefresh={refetchPosts} />
            }>
            <View style={tw`flex-1 justify-center items-center`}>
               <PostCardListEmpty />
            </View>
         </ScrollView>
      );
   }

   if (arePostsLoading) {
      return (
         <View style={tw`flex-1 justify-center items-center`}>
            <ActivityIndicator size="large" color="#000" />
         </View>
      );
   }

   return (
      <ScrollView
         refreshControl={
            <RefreshControl refreshing={arePostsLoading} onRefresh={refetchPosts} />
         }>
         <View style={tw`p-2 gap-6`}>
            {postsError && (
               <PopUpNotification text={postsError} type={"error"} />
            )}

            {posts.map((post) => (
               <Fragment key={post.id}>
                  <PostCard
                     post={post}
                     user={authUser}
                     onOpenPost={() => onView(post.id)}
                     onComment={() => onComment(post.id)}
                     onEdit={() => onEdit(post.id)}
                     onShare={() => onShare(post.id)}
                     onBlurb={() => onBlurb(post.claims)}
                     onBookmark={() => onBookmark(post.id)}
                     onDelete={handleDeletePost}
                  />
                  <View style={tw`items-center`}>
                     <View style={tw`w-full h-0.4 bg-primary-300`} />
                  </View>
               </Fragment>
            ))}
         </View>
      </ScrollView >
   );
};
