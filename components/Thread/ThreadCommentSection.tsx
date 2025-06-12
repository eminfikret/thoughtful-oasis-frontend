import { FC, useCallback, useState } from "react";
import { View, ScrollView,  } from "react-native";
import tw from "@/utility/tw";
import { CommentComponent } from "@/components/Thread/ThreadComment";
import { Comment } from "@/schemas/commentSchema";
import { ClaimsModal } from "../ClaimsModal/ClaimsModal";
import {UserId} from "@/schemas/userSchema";
import {
   ArrayOfClaimWithAnalyzedFactCheck,
   ArrayOfClaimWithFactCheck
} from "@/schemas/claimSchema";
import {PostId} from "@/schemas/postSchema";
import {ThreadProfileCommentIsEmpty} from "@/components/Thread/ThreadProfileCommentIsEmpty";

interface CommentSectionProps {
   id: PostId,
   setOverlayVisible: (visible: boolean) => void;
   setReplyingToId: (id: number | null) => void;
   comments: Comment[];
   onAuthorClick: (authorId: UserId) => void;
}


export const ThreadCommentSection: FC<CommentSectionProps> = ({
   setOverlayVisible,
   setReplyingToId,
   comments,
   onAuthorClick,
}) => {

   const [claimsModalVisible, setClaimsModalVisible] = useState<boolean>(false);
   const [currentClaims, setCurrentClaims] = useState<ArrayOfClaimWithFactCheck | ArrayOfClaimWithAnalyzedFactCheck | undefined>(undefined);

   const handleBlurbClick = useCallback((claims: ArrayOfClaimWithFactCheck | ArrayOfClaimWithAnalyzedFactCheck | undefined) => {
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
            <View style={tw`bg-transparent p-4 rounded-lg shadow-md`}>
               <ThreadProfileCommentIsEmpty/>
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
         <View style={tw`flex-1 bg-transparent `}>
            <ScrollView style={tw`flex-1 mb-10`} showsVerticalScrollIndicator={false}>
               {comments.map((comment) => (
                  <CommentComponent
                     key={comment.id}
                     comment={comment}
                     depth={0}
                     onAuthorClick={onAuthorClick}
                     onReplyClick={handleReplyClick}
                     onBlurbClick={handleBlurbClick}
                  />
               ))}
            </ScrollView>
         </View>
      </>
   );
};

export default ThreadCommentSection;
