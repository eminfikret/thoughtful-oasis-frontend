import React, {useState} from "react";
import {View, SafeAreaView, Text, KeyboardAvoidingView, Platform} from "react-native";

import {router, useLocalSearchParams} from "expo-router";

import tw from "@/utility/tw";

import {PostId} from "@/schemas/postSchema";
import {UserId} from "@/schemas/userSchema";

import {useGetUserQuery} from "@/redux/api/usersApi";
import {useAuthUser} from "@/hooks/auth/useAuthUser";
import {typedMockPosts} from "@/mocks/mockPosts";

import ArrowLeftIcon from "@/assets/icons/ArrowLeftIcon";
import {PostCardList} from "@/components/Post/Card/List/PostCardList";
import {ProfileHeader} from "@/components/User/Profile/ProfileHeader";
import {Button} from "@/components/Button/Button";
import Thread from "@/components/Thread/ThreadCommentProfileSection";
import {UserNotFound} from "@/components/NotFound/UserNotFound";

export default function Index() {
   const {id} = useLocalSearchParams();
   const userId: UserId = Number(id);

   const {
      data: user,
      isLoading,
      isError,
   } = useGetUserQuery(userId, {
      skip: isNaN(userId),
   });

   const authUser = useAuthUser();
   const [posts, _setPosts] = useState(typedMockPosts);

   const [selectedTab, setSelectedTab] = useState<"posts" | "comments">("posts");

   if (typeof id !== "string" || isNaN(userId)) {
      return <UserNotFound id={id}/>;
   }

   if (isError && !isLoading) {
      return <UserNotFound id={id}/>;
   }

   if (isLoading || !user) {
      return <Text style={tw`text-center mt-20`}>Loading...</Text>;
   }

   const isAuthUserProfile = authUser.id === userId;

   return (
      <SafeAreaView style={tw`flex flex-1 bg-[#F2EFE7]`}>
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
                           fill={tw.color("bg-secondary-300")}/>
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
               <View style={tw`w-36 h-1 bg-secondary-200`}/>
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

               <Button
                  variant={"secondary"}
                  size={"small"}
               >
                  <Text style={tw`font-vegur-medium text-lg text-primary-100`}>New Post</Text>
               </Button>
            </View>

            <View style={tw`flex-1 px-2`}>
               {selectedTab === "posts" ?
                  (
                     <PostCardList
                        posts={posts}
                        user={authUser}
                        onView={(id: PostId) => {
                           router.push({
                              pathname: "/post/[id]",
                              params: {id}
                           });
                        }}
                        onUpvote={(_postId) => {
                        }}
                        onDownvote={(_postId) => {
                        }}
                        onComment={(_postId) => {
                        }}
                        onShare={(_postId) => {
                        }}
                        onEdit={(id: PostId) => {
                           router.replace({
                              pathname: "/post/edit/[id]",
                              params: {id}
                           });
                        }}
                        onBookmark={(_postId) => {
                        }}
                        onDelete={(_postId) => {
                        }}
                     />
                  ) :
                  <Thread
                     userId={userId}
                     onAuthorClick={(authorId: UserId) => {
                        router.push(`/user/${authorId}`);
                     }}
                     onCommentClick={(postId: PostId) => {
                        router.push(`/post/${postId}`);
                     }}
                  />
               }
            </View>
         </KeyboardAvoidingView>
      </SafeAreaView>
   );
};
