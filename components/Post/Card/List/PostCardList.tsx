import {
   Fragment,
   useEffect,
   useState
} from "react";
import {
   ActivityIndicator,
   RefreshControl,
   ScrollView,
   View}
   from "react-native";
import { Post, PostId } from "@/schemas/postSchema";
import { User } from "@/schemas/userSchema";
import { PostCard } from "@/components/Post/Card/PostCard";
import tw from "@/utility/tw";
import {useGetPostsByUserIdQuery} from "@/redux/api/postsApi";

interface PostCardListProps {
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

   const [isLoading, setIsLoading] = useState(false);
   const { data, refetch } = useGetPostsByUserIdQuery(user.id);
   const [posts, setPosts] = useState<Post[]>([]);

   useEffect(() => {
      setIsLoading(true);
      if (data) {
         setPosts(data.results);
         setIsLoading(false);
      }
   }, [data]);

   if (isLoading) {
      return (
         <View style={tw`flex-1 justify-center items-center`}>
            <ActivityIndicator size="large" color="#000" />
         </View>
      );
   }

   const handleRefresh = async () => {
      setIsLoading(true);
      try {
         await refetch();
      } finally {
         setIsLoading(false);
      }
   };


   return (
      <ScrollView
         refreshControl={
            <RefreshControl refreshing={isLoading} onRefresh={handleRefresh} />
         }>
         <View style={tw`p-2 gap-6`}>
            {posts.map((post) => (
               <Fragment key={post.id}>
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
               </Fragment>
            ))}
         </View>
      </ScrollView >
   );
};
