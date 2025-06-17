import React, {useCallback, useState} from "react";

import { SafeAreaView } from "react-native-safe-area-context";
import {
   View,
   Text,
   KeyboardAvoidingView,
   Platform
} from "react-native";

import { router, useLocalSearchParams } from "expo-router";

import tw from "@/utility/tw";

import { PostId } from "@/schemas/postSchema";
import { UserId } from "@/schemas/userSchema";

import { useGetUserQuery } from "@/redux/api/usersApi";

import ArrowLeftIcon from "@/assets/icons/ArrowLeftIcon";
import { PostCardList } from "@/components/Post/Card/List/PostCardList";
import { ProfileHeader } from "@/components/User/Profile/ProfileHeader";
import { Button } from "@/components/Button/Button";
import Thread from "@/components/Thread/ThreadCommentProfileSection";
import { UserNotFound } from "@/components/NotFound/UserNotFound";
import { AppRoute } from "@/constants/routes";
import { useAuthUser } from "@/hooks/auth/useAuthUser";
import { ArrayOfClaimWithAnalyzedFactCheck } from "@/schemas/claimSchema";
import {useGetPostsByUserIdQuery} from "@/redux/api/postsApi";
import { ClaimsModal } from "@/components/ClaimsModal/ClaimsModal";

export default function Index() {
   const { id } = useLocalSearchParams();
   const userId: UserId = Number(id);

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

   const [selectedTab, setSelectedTab] = useState<"posts" | "comments">("posts");

   if (!authUser) return null;

   if (typeof id !== "string" || isNaN(userId)) {
      return <UserNotFound id={id} />;
   }

   if (isUserError && !isUserLoading) {
      return <UserNotFound id={id} />;
   }

   if (isUserLoading || !user) {
      return <Text style={tw`text-center mt-20`}>Loading...</Text>;
   }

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

            <View style={tw` relative bg-[#D9D9D9]`}>
               <View style={tw`flex flex-col gap-4 p-4`}>
                  <View style={tw`flex flex-row items-center justify-between`}>
                     <Button style={tw`bg-transparent p-0`} onPress={() => router.back()}>
                        <ArrowLeftIcon
                           width={43}
                           height={34}
                           fill={tw.color("bg-secondary-300")} />
                     </Button>
                  </View>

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
                     onAuthorClick={(authorId: UserId) => {
                        router.push(AppRoute.User(authorId));
                     }}
                     onCommentClick={(postId: PostId) => {
                        router.push(AppRoute.Post(postId));
                     }}
                  />
               }
            </View>
         </KeyboardAvoidingView>
      </SafeAreaView>
   );
};
