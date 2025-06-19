import React, {useCallback, useEffect, useState} from "react";

import { SafeAreaView } from "react-native-safe-area-context";
import {
   View,
   Text,
   KeyboardAvoidingView,
   Platform,
   ActivityIndicator
} from "react-native";

import {router, useFocusEffect, useLocalSearchParams} from "expo-router";

import tw from "@/utility/tw";

import { PostId } from "@/schemas/postSchema";
import { UserId } from "@/schemas/userSchema";

import { useGetUserQuery } from "@/redux/api/usersApi";

import { PostCardList } from "@/components/Post/Card/List/PostCardList";
import { ProfileHeader } from "@/components/User/Profile/ProfileHeader";
import { Button } from "@/components/Button/Button";
import Thread from "@/components/Thread/ThreadCommentProfileSection";
import { UserNotFound } from "@/components/NotFound/UserNotFound";
import { AppRoute } from "@/constants/routes";
import { useAuthUser } from "@/hooks/auth/useAuthUser";
import { useGetPostsByUserIdQuery } from "@/redux/api/postsApi";
import { ArrayOfClaimWithAnalyzedFactCheck } from "@/schemas/claimSchema";
import { ClaimsModal } from "@/components/ClaimsModal/ClaimsModal";
import {TopNavbar} from "@/components/TopNavbar/TopNavbar";

export default function Index() {
   const { id } = useLocalSearchParams();
   const userId: number = typeof id === "string" ? parseInt(id, 10) : NaN;

   const [claimsModalVisible, setClaimsModalVisible] = useState<boolean>(false);
   const [currentClaims, setCurrentClaims] = useState<ArrayOfClaimWithAnalyzedFactCheck | undefined>(undefined);

   const handleBlurbClick = useCallback((claims: ArrayOfClaimWithAnalyzedFactCheck | undefined) => {
      setCurrentClaims(claims);
      setClaimsModalVisible(true);
   }, []);

   const authUser = useAuthUser();

   const {
      data: user,
      isLoading: isUserLoading,
      isError: isUserError,
   } = useGetUserQuery(userId, {
      skip: isNaN(userId),
   });

   const {
      data: postsData,
      isLoading: arePostsLoading,
      refetch: refetchPosts
   } = useGetPostsByUserIdQuery(userId, {
      skip: isNaN(userId),
   });

   useFocusEffect(
      useCallback(() => {
         refetchPosts();
      }, [refetchPosts])
   );

   useEffect(() => {
      const interval = setInterval(() => {
         refetchPosts();
      }, 10000);
      return () => clearInterval(interval);
   }, [refetchPosts]);

   const [selectedTab, setSelectedTab] = useState<"posts" | "comments">("posts");

   if ((typeof id !== "string" || isNaN(userId) || isUserError || !user) && !isUserLoading) {
      return <UserNotFound id={id}/>;
   }

   if (!authUser) return null;
   
   const isAuthUserProfile = authUser.id === userId;

   return (
      <SafeAreaView style={tw`flex flex-1 bg-[#F2EFE7]`}>
         <ClaimsModal
            title="Claims:"
            visible={claimsModalVisible}
            onClose={() => {
               setClaimsModalVisible(false);
               setCurrentClaims(undefined);
            }}
            data={currentClaims}
         />
         <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={tw`flex-1 bg-transparent`}>
            <TopNavbar
               topLeftItem={"back"}
               showProfileIcon={false}
               showCreateIcon={true}
               showSearchIcon={true}
            />
            {isUserLoading ? (
               <View style={tw`flex-1 justify-center items-center`}>
                  <ActivityIndicator size="large" color="#000" />
               </View>
            ) : (
               <>
                  <View style={tw` relative bg-[#D9D9D9]`}>
                     <View style={tw`flex flex-col gap-4 p-4`}>
                        <ProfileHeader
                           name={user.firstName + " " + user.lastName}
                           username={"@" + user.username}
                           bio={user.profile.bio}
                           avatarUri={user.profile.profilePicture}
                           showEditButton={isAuthUserProfile}
                        />
                     </View>
                  </View>

                  <View style={tw`items-center`}>
                     <View style={tw`w-36 h-1 bg-secondary-200`} />
                  </View>

                  <View style={tw`flex-row items-center justify-between p-4`}>
                     <View style={tw`flex-row items-center justify-center rounded-full`}>
                        <Button
                           variant="secondary"
                           size="small"
                           onPress={() => setSelectedTab("posts")}
                           style={tw.style(
                              "rounded-r-none rounded-l-full",
                              selectedTab === "posts" ? "bg-primary-300" : "bg-primary-200"
                           )}
                        >
                           <Text style={tw`font-vegur-medium text-lg text-secondary-300`}>Posts</Text>
                        </Button>
                        <Button
                           variant="secondary"
                           size="small"
                           onPress={() => setSelectedTab("comments")}
                           style={tw.style(
                              "rounded-l-none rounded-r-full",
                              selectedTab === "comments" ? "bg-primary-300" : "bg-primary-200"
                           )}
                        >
                           <Text style={tw`font-vegur-medium text-lg text-secondary-300`}>Comments</Text>
                        </Button>
                     </View>
                  </View>

                  <View style={tw`flex-1 px-2`}>
                     {selectedTab === "posts" ?
                        (
                           <PostCardList
                              posts={postsData?.results ?? []}
                              arePostsLoading={arePostsLoading}
                              authUser={authUser}
                              refetchPosts={refetchPosts}
                              onView={(id) => router.push(AppRoute.Post(id))}
                              onComment={(id) => router.push(AppRoute.Post(id))}
                              onEdit={(id) => router.push(AppRoute.EditPost(id))}
                              onBookmark={() => {}}
                              onShare={() => {}}
                              onBlurb={(claims: ArrayOfClaimWithAnalyzedFactCheck | undefined) => {
                                 handleBlurbClick(claims);
                              }}
                           />
                        ) :
                        <Thread
                           userId={userId}
                           onAuthorClick={(_authorId: UserId) => {}}
                           onCommentClick={(postId: PostId) => {
                              router.push(AppRoute.Post(postId));
                           }}
                        />
                     }
                  </View>
               </>
            )}
         </KeyboardAvoidingView>
      </SafeAreaView>
   );
};
