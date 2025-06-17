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
   useGetHomefeedPostsQuery,
} from "@/redux/api/postsApi";
import {PostCardListEmpty} from "@/components/Post/Card/List/PostCardListEmpty";
import PopUpNotification from "@/components/PopUpNotification";
import {ArrayOfClaimWithAnalyzedFactCheck, ArrayOfClaimWithFactCheck} from "@/schemas/claimSchema";

interface PostCardListProps {
   user: User;
   onView: (postId: PostId) => void;
   onBlurb: (claims: ArrayOfClaimWithFactCheck
      | ArrayOfClaimWithAnalyzedFactCheck
      | undefined) => void;
   onEdit: (postId: PostId) => void;
   onComment: (postId: PostId) => void;
   onShare: (postId: PostId) => void;
   onBookmark: (postId: PostId) => void;
}

export const HomefeedPostList = ({
   user,
   onView,
   onBlurb,
   onEdit,
   onComment,
   onShare,
   onBookmark
}: PostCardListProps) => {

   const [isLoading, setIsLoading] = useState(false);
   const { data, refetch } = useGetHomefeedPostsQuery();
   const [posts, setPosts] = useState<Post[]>([]);
   const [error, setError] = useState<string | null>(null);

   const [handleDelete] = useDeletePostMutation();

   const onDelete = async (postId: PostId) => {
      setIsLoading(true);
      if (!postId) return;
      try {
         await handleDelete(postId);

      } catch (error) {
         if (error instanceof Error) {
            setError(error.message);
         }
      } finally {
         await refetch();
         setIsLoading(false);
      }
   };

   useEffect(() => {
      setIsLoading(true);
      if (data) {
         setPosts(data.results);
         setIsLoading(false);
      }
   }, [data]);

   const handleRefresh = async () => {
      setIsLoading(true);
      try {
         await refetch();
      } finally {
         setIsLoading(false);
      }
   };

   if (posts.length === 0) {
      return (
         <ScrollView
            refreshControl={
               <RefreshControl refreshing={isLoading} onRefresh={handleRefresh} />
            }>
            <View style={tw`flex-1 justify-center items-center`}>
               <PostCardListEmpty/>
            </View>
         </ScrollView>
      );
   }

   if (isLoading) {
      return (
         <View style={tw`flex-1 justify-center items-center`}>
            <ActivityIndicator size="large" color="#000" />
         </View>
      );
   }


   return (
      <ScrollView
         refreshControl={
            <RefreshControl refreshing={isLoading} onRefresh={handleRefresh} />
         }>
         <View style={tw`p-2 gap-6`}>

            {error && (
               <PopUpNotification text={error} type={"error"} />
            )}


            {posts.map((post) => (
               <Fragment key={post.id}>
                  <PostCard
                     post={post}
                     user={user}
                     onBlurb={onBlurb}
                     onEdit={() => onEdit(post.id)}
                     onOpenPost={() => onView(post.id)}
                     onComment={() => onComment(post.id)}
                     onShare={() => onShare(post.id)}
                     onBookmark={() => onBookmark(post.id)}
                     onDelete={onDelete}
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
