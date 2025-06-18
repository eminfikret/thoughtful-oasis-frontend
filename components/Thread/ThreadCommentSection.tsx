import {
   FC,
   useCallback,
   useState
} from "react";
import { View } from "react-native";
import tw from "@/utility/tw";
import { CommentComponent } from "@/components/Thread/ThreadComment";
import { Comment } from "@/schemas/commentSchema";
import { ClaimsModal } from "../ClaimsModal/ClaimsModal";
import { UserId } from "@/schemas/userSchema";
import { ArrayOfClaimWithAnalyzedFactCheck } from "@/schemas/claimSchema";
import { PostId } from "@/schemas/postSchema";
import { ThreadProfileCommentIsEmpty } from "@/components/Thread/ThreadProfileCommentIsEmpty";

interface CommentSectionProps {
   id: PostId,
   setOverlayVisible: (visible: boolean) => void;
   setReplyingToId: (id: number | null) => void;
   comments: Comment[];
   onAuthorClick: (authorId: UserId) => void;
   refreshing?: boolean;
}


export const ThreadCommentSection: FC<CommentSectionProps> = ({
   setOverlayVisible,
   setReplyingToId,
   comments,
   onAuthorClick,
   refreshing = false
}) => {

   const [claimsModalVisible, setClaimsModalVisible] = useState<boolean>(false);
   const [currentClaims, setCurrentClaims] = useState<ArrayOfClaimWithAnalyzedFactCheck | undefined>(undefined);

   const handleBlurbClick = useCallback((claims: ArrayOfClaimWithAnalyzedFactCheck | undefined) => {
      setCurrentClaims(claims);
      setClaimsModalVisible(true);
   }, []);

   const handleReplyClick = (parentId: number) => {
      setReplyingToId(parentId);
      setOverlayVisible(true);
   };

   if (comments.length === 0) {
      return (
         <View style={tw`flex-1 items-center justify-center`}>
            <View style={tw`bg-transparent`}>
               <ThreadProfileCommentIsEmpty />
            </View>
         </View>
      );
   }

   return (
      <>
         <ClaimsModal
            title="Claims:"
            visible={claimsModalVisible}
            onClose={() => setClaimsModalVisible(false)}
            data={currentClaims}
         />
         <View style={tw`bg-transparent mb-10`}>
            {comments.map((comment) => (
               <CommentComponent
                  key={comment.id}
                  comment={comment}
                  depth={0}
                  onAuthorClick={onAuthorClick}
                  onReplyClick={handleReplyClick}
                  onBlurbClick={handleBlurbClick}
                  refreshing={refreshing}
               />
            ))}
         </View>
      </>
   );
};

export default ThreadCommentSection;
