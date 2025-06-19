import {FC, useCallback, useEffect, useState} from "react";
import { View, ScrollView, ActivityIndicator, RefreshControl } from "react-native";
import tw from "@/utility/tw";
import { CommentComponent } from "@/components/Thread/ThreadComment";
import { Comment } from "@/schemas/commentSchema";
import {
   useGetCommentsByUserIdQuery
} from "@/redux/api/commentsApi";
import { ClaimsModal } from "../ClaimsModal/ClaimsModal";
import { ArrayOfClaimWithAnalyzedFactCheck } from "@/schemas/claimSchema";
import { UserId } from "@/schemas/userSchema";
import { PostId } from "@/schemas/postSchema";
import { ThreadProfileCommentIsEmpty } from "@/components/Thread/ThreadProfileCommentIsEmpty";
import {useFocusEffect} from "expo-router";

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
   const { data, isLoading, refetch } = useGetCommentsByUserIdQuery(userId);

   useFocusEffect(
      useCallback(() => {
         refetch();
      }, [refetch])
   );

   useEffect(() => {
      const interval = setInterval(() => {
         refetch();
      }, 10000);
      return () => clearInterval(interval);
   }, [refetch]);

   const [claimsModalVisible, setClaimsModalVisible] = useState<boolean>(false);
   const [currentClaims, setCurrentClaims] = useState<ArrayOfClaimWithAnalyzedFactCheck | undefined>(undefined);

   const handleBlurbClick = useCallback((claims: ArrayOfClaimWithAnalyzedFactCheck | undefined) => {
      setCurrentClaims(claims);
      setClaimsModalVisible(true);
   }, []);

   if (data?.results.length === 0) {
      return (
         <ScrollView
            refreshControl={
               <RefreshControl refreshing={isLoading} onRefresh={refetch} />
            }>
            <View style={tw`flex-1 justify-center items-center`}>
               <ThreadProfileCommentIsEmpty />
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
                  <RefreshControl refreshing={isLoading} onRefresh={refetch} />
               }
            >
               {data?.results.map((comment: Comment) => (
                  <CommentComponent
                     key={comment.id}
                     comment={comment}
                     depth={0}
                     isProfileScreen={true}
                     onCommentClick={onCommentClick}
                     onAuthorClick={onAuthorClick}
                     onBlurbClick={handleBlurbClick}
                     refreshing={isLoading}
                  />
               ))}
            </ScrollView>
         </View>
      </>
   );
};

export default ThreadCommentSection;
