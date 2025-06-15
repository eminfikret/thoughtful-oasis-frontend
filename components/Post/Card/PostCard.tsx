import {useState} from "react";
import {Text, TouchableOpacity, View} from "react-native";
import tw from "@/utility/tw";
import {Post, PostId} from "@/schemas/postSchema";
import {User} from "@/schemas/userSchema";

import {PostCardActions} from "@/components/Post/Card/Actions/PostCardActions";
import {PostMenuModal} from "@/components/Post/Menu/PostMenuModal";
import {useDownvotePostMutation, useUpvotePostMutation} from "@/redux/api/votesApi";
import PopUpNotification from "@/components/PopUpNotification";
import {PostCardStatus} from "@/components/Post/Card/Status/PostCardStatus";


interface PostCardProps {
    post: Post;
    user: User;
    onOpenPost: () => void;
    onComment: () => void;
    onEdit?: () => void;
    onShare: () => void;
    onView: () => void;
    onBookmark: () => void;
    onDelete?: (postId: PostId) => void;
}

export const PostCard = ({
   post,
   user,
   onOpenPost,
   onComment,
   onEdit,
   onShare,
   onView,
   onBookmark,
   onDelete
}: PostCardProps) => {
   const [menuVisible, setMenuVisible] = useState(false);
   const [localVotes, setLocalVotes] = useState({ ...post.votes });
   const [handleDownvote] = useDownvotePostMutation();
   const [handleUpvote] = useUpvotePostMutation();
   const [customError, setCustomError] = useState<string | null>(null);

   const onUpvote = async (postId: number) => {
      if (!postId) return;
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
                  updated.upvotes -= 1;
                  updated.voted = false;
                  updated.isUpvote = undefined;
               } else if (votesRes.data.action === "changed") {
                  updated.downvotes -= 1;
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
      }
   };

   const onDownvote = async (postId: number) => {
      if (!postId) return;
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
                  updated.downvotes -= 1;
                  updated.voted = false;
                  updated.isUpvote = undefined;
               } else if (votesRes.data.action === "changed") {
                  updated.downvotes += 1;
                  updated.upvotes -= 1;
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
      }
   };

   const returnStatus = (): "supported" | "contradicted" | "not_found" | undefined => {
      if (!post.claims || post.claims.length === 0) {
         return "not_found";
      }
      const statusCount: Record<"supported" | "contradicted" | "not_found", number> = {
         supported: 0,
         contradicted: 0,
         not_found: 0,
      };

      post.claims.forEach(claim => {
         const verdict = claim.factCheck.verdict as "supported" | "contradicted" | "not_found";
         if (statusCount[verdict] !== undefined) {
            statusCount[verdict]++;
         }
      });

      const sorted = Object.entries(statusCount).sort((a, b) => b[1] - a[1]);
      return sorted[0][1] > 0 ? (sorted[0][0] as "supported" | "contradicted" | "not_found") : "not_found";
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

         <PostCardActions
            id={post.id}
            votes={localVotes}
            onUpvote={() => onUpvote(post.id)}
            onDownvote={() => onDownvote(post.id)}
            onComment={onComment}
            onMore={() => setMenuVisible(true)}
         />

         <PostCardStatus
            onView={onView}
            status={returnStatus()}
         />

         <PostMenuModal
            isVisible={menuVisible}
            post={post}
            user={user}
            onClose={() => setMenuVisible(false)}
            onEdit={() => {
               setMenuVisible(false);
               setTimeout(() => onEdit?.(), 300);
            }}
            onDelete={onDelete}
            onBookmark={onBookmark}
            onShare={onShare}
         />
      </View>
   );
};
