import { FC, useCallback, useEffect, useState } from "react";
import { View, ScrollView, ActivityIndicator, RefreshControl } from "react-native";
import tw from "@/utility/tw";
import { CommentComponent } from "@/components/Thread/ThreadComment";
import { Comment } from "@/schemas/commentSchema";
import {
   useGetCommentsByUserIdQuery
} from "@/redux/api/commentsApi";
import { ClaimsModal } from "../ClaimsModal/ClaimsModal";
import {
   ArrayOfClaimWithAnalyzedFactCheck,
   ArrayOfClaimWithFactCheck
} from "@/schemas/claimSchema";
import {UserId} from "@/schemas/userSchema";
import {PostId} from "@/schemas/postSchema";
import {ThreadProfileCommentIsEmpty} from "@/components/Thread/ThreadProfileCommentIsEmpty";

interface CommentSectionProps {
   userId: number;
   onAuthorClick: (authorId: UserId) => void;
   onCommentClick: (postId: PostId) => void;
}


export const ThreadCommentSection: FC<CommentSectionProps> = ({
   userId,
   onAuthorClick,
   onCommentClick
}) => {

   const [isLoading, setIsLoading] = useState(false);
   const { data, refetch } = useGetCommentsByUserIdQuery(userId);
   const [comments, setComments] = useState<Comment[]>([]);

   const [claimsModalVisible, setClaimsModalVisible] = useState<boolean>(false);
   const [currentClaims, setCurrentClaims] = useState<ArrayOfClaimWithFactCheck | ArrayOfClaimWithAnalyzedFactCheck | undefined>(undefined);

   const handleBlurbClick = useCallback((claims: ArrayOfClaimWithFactCheck | ArrayOfClaimWithAnalyzedFactCheck | undefined) => {
      setCurrentClaims(claims);
      setClaimsModalVisible(true);
   }, []);

   const handleRefresh = async () => {
      setIsLoading(true);
      try {
         await refetch();
      } finally {
         setIsLoading(false);
      }
   };

   useEffect(() => {
      setIsLoading(true);
      if (data) {
         setComments(data.results);
         setIsLoading(false);
      }
   }, [data]);

   if (comments.length === 0) {
      return (
         <ScrollView
            refreshControl={
               <RefreshControl refreshing={isLoading} onRefresh={handleRefresh} />
            }>
            <View style={tw`flex-1 justify-center items-center`}>
               <ThreadProfileCommentIsEmpty/>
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
      <>
         <ClaimsModal
            title="Claims:"
            visible={claimsModalVisible}
            onClose={() => setClaimsModalVisible(false)}
            data={currentClaims}
         />
         <View style={tw`flex-1 bg-transparent `}>
            <ScrollView
               style={tw`flex-1 mb-10`}
               showsVerticalScrollIndicator={false}
               refreshControl={
                  <RefreshControl refreshing={isLoading} onRefresh={handleRefresh} />
               }
            >
               {comments.map((comment) => (
                  <CommentComponent
                     key={comment.id}
                     comment={comment}
                     depth={0}
                     isProfileScreen={true}
                     onCommentClick={onCommentClick}
                     onAuthorClick={onAuthorClick}
                     onBlurbClick={handleBlurbClick}
                  />
               ))}
            </ScrollView>
         </View>
      </>
   );
};

export default ThreadCommentSection;
