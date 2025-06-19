import {useEffect, useState} from "react";
import {
   Text,
   TouchableOpacity,
   View
} from "react-native";
import tw from "@/utility/tw";
import { Post } from "@/schemas/postSchema";
import { User } from "@/schemas/userSchema";

import { PostCardActions } from "@/components/Post/Card/Actions/PostCardActions";
import { PostMenuModal } from "@/components/Post/Menu/PostMenuModal";
import {
   useDownvotePostMutation,
   useUpvotePostMutation
} from "@/redux/api/votesApi";
import PopUpNotification from "@/components/PopUpNotification";
import { FactCheckBlurb } from "@/components/FactCheckBlurb/FactCheckBlurb";
import { ArrayOfClaimWithAnalyzedFactCheck } from "@/schemas/claimSchema";


interface PostCardProps {
   post: Post;
   user: User;
   onOpenPost: () => void;
   onComment: () => void;
   onEdit?: () => void;
   onShare: () => void;
   onBlurb: (claims: ArrayOfClaimWithAnalyzedFactCheck | undefined) => void;
   onBookmark: () => void;
   onDelete?: (post: Post) => void;
}

export const PostCard = ({
   post,
   user,
   onOpenPost,
   onComment,
   onEdit,
   onShare,
   onBlurb,
   onBookmark,
   onDelete
}: PostCardProps) => {
   const [menuVisible, setMenuVisible] = useState(false);
   const [localVotes, setLocalVotes] = useState({ ...post.votes });
   const [isVoting, setIsVoting] = useState(false);
   const [handleDownvote] = useDownvotePostMutation();
   const [handleUpvote] = useUpvotePostMutation();
   const [customError, setCustomError] = useState<string | null>(null);

   useEffect(() => {
      setLocalVotes({ ...post.votes });
   }, [post.votes]);

   const onUpvote = async (postId: number) => {
      if (!postId || isVoting) return;
      setIsVoting(true);
      try {
         const votesRes = await handleUpvote(postId);
         if (votesRes.data) {
            setLocalVotes(prev => {
               const updated = { ...prev };
               if (votesRes.data.action === "added") {
                  updated.upvotes += 1;
                  updated.voted = true;
                  updated.isUpvote = true;
               } else if (votesRes.data.action === "removed") {
                  updated.upvotes = Math.max(0, updated.upvotes - 1);
                  updated.voted = false;
                  updated.isUpvote = undefined;
               } else if (votesRes.data.action === "changed") {
                  updated.downvotes = Math.max(0, updated.downvotes - 1);
                  updated.upvotes += 1;
                  updated.voted = true;
                  updated.isUpvote = true;
               }
               return updated;
            });
         }
      } catch (error) {
         if (error instanceof Error) {
            setCustomError(error.message);
         }
      } finally {
         setIsVoting(false);
      }
   };

   const onDownvote = async (postId: number) => {
      if (!postId || isVoting) return;
      setIsVoting(true);
      try {
         const votesRes = await handleDownvote(postId);
         if (votesRes.data) {
            setLocalVotes(prev => {
               const updated = { ...prev };
               if (votesRes.data.action === "added") {
                  updated.downvotes += 1;
                  updated.voted = true;
                  updated.isUpvote = false;
               } else if (votesRes.data.action === "removed") {
                  updated.downvotes = Math.max(0, updated.downvotes - 1);
                  updated.voted = false;
                  updated.isUpvote = undefined;
               } else if (votesRes.data.action === "changed") {
                  updated.downvotes += 1;
                  updated.upvotes = Math.max(0, updated.upvotes - 1);
                  updated.voted = true;
                  updated.isUpvote = false;
               }
               return updated;
            });
         }
      } catch (error) {
         if (error instanceof Error) {
            setCustomError(error.message);
         }
      } finally {
         setIsVoting(false);
      }
   };

   return (
      <View style={tw`gap-2`}>
         <TouchableOpacity onPress={onOpenPost}>
            <Text style={tw`font-vegur text-lg text-secondary-300`}>
               <Text style={tw`font-vegur-light text-secondary-300`}>{new Date(post.createdAt).toDateString()}</Text> on{" "}
               <Text style={tw`font-vegur-bold text-secondary-300`}>{post.channel.name}</Text> by{" "}
               <Text style={tw`font-vegur-medium text-secondary-300`}>@{post.author.username}</Text>
            </Text>

            <Text numberOfLines={4} style={tw`font-vegur text-sm text-black`}>{post.content}</Text>
         </TouchableOpacity>

         {customError && (
            <PopUpNotification text={customError} type={"error"} />
         )}

         <View style={tw`items-center scale-115`}>
            <FactCheckBlurb
               isLoading={false}
               depth={0}
               onPress={onBlurb}
               claims={post.claims}
            />
         </View>


         <PostCardActions
            id={post.id}
            votes={localVotes}
            onUpvote={onUpvote}
            onDownvote={onDownvote}
            isVoting={isVoting}
            onView={onOpenPost}
            onComment={onComment}
            onMore={() => setMenuVisible(true)}
         />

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
