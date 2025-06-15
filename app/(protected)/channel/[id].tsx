import React, { useState } from "react";
import { View, SafeAreaView, Text, KeyboardAvoidingView, Platform } from "react-native";
import { useLocalSearchParams, router } from "expo-router";

import tw from "@/utility/tw";
import { ChannelId } from "@/schemas/channelSchema";
import { PostId } from "@/schemas/postSchema";

import { useAuthUser } from "@/hooks/auth/useAuthUser";
import { Button } from "@/components/Button/Button";

import { ChannelPostCardList } from "@/components/Post/Card/List/ChannelPostCardList";
import { ChannelHeader } from "@/components/Channel/Header/ChannelHeader";

import {
   useGetChannelPostsQuery,
   useGetChannelQuery,
   useGetChannelSubscriptionsQuery,
   useSubscribeToChannelMutation,
   useUnsubscribeFromChannelMutation,
   useDeleteChannelMutation
} from "@/redux/api/channelsApi";
import {SubscriberList} from "@/components/Subscriptions/List/SubscriberList";
import {TopNavbar} from "@/components/TopNavbar/TopNavbar";
import {useDeletePostMutation} from "@/redux/api/postsApi";
import {ChannelMenuModal} from "@/components/Channel/Menu/ChannelMenuModal";
import {AppRoute} from "@/constants/routes";

export default function Index() {
   const { id } = useLocalSearchParams();
   const channelId: ChannelId = Number(id);

   const authUser = useAuthUser();

   const {
      data: channel,
      refetch: refetchChannel,
      isLoading: channelLoading,
      isError: isChannelError,
   } = useGetChannelQuery(channelId);

   const {
      data: postData,
      isLoading: postsLoading,
      refetch: refetchPosts,
   } = useGetChannelPostsQuery(channelId);

   const {
      data: subscriptionsData,
      isLoading: subscriptionsLoading,
      refetch: refetchSubscriptions,
   } = useGetChannelSubscriptionsQuery(channelId);

   const [deleteChannel] = useDeleteChannelMutation();
   const [deletePost] = useDeletePostMutation();

   const [subscribe] = useSubscribeToChannelMutation();
   const [unsubscribe] = useUnsubscribeFromChannelMutation();

   const [menuVisible, setMenuVisible] = useState(false);
   const [selectedTab, setSelectedTab] = useState<"posts" | "subscribers">("posts");

   const [isSubscribed, setIsSubscribed] = useState(
      subscriptionsData?.results.some((s) => {
         return s.subscriber.id === authUser?.id;
      }) ?? false
   );

   const isOwner = channel?.owner.id === authUser?.id;

   const handleToggleSubscription = async () => {
      if (!channel) return;

      if (isSubscribed) {
         await unsubscribe(channel.id).unwrap().then(() => setIsSubscribed(false));
      } else {
         await subscribe(channel.id).unwrap().then(() => setIsSubscribed(true));
      }

      await Promise.all([
         refetchChannel(),
         refetchSubscriptions(),
      ]);
   };

   const handleDeletePost = async (postId: PostId) => {
      await deletePost(postId).then(async () => {
         await refetchPosts();
      }).catch((error) => {
         console.error("Delete of post failed:", error);
      });
   };

   const handleDeleteChannel = async (channelId: ChannelId) => {
      await deleteChannel(channelId).then(() => {
         setMenuVisible(false);
         router.back();
      }).catch((error) => {
         console.error("Delete of channel failed:", error);
      });
   };

   if (!authUser) return null;

   if (isChannelError) {
      return (
         <Text style={tw`text-center mt-20 text-red-500`}>
            Channel not found
         </Text>
      );
   }

   if (channelLoading || !channel) {
      return (
         <Text style={tw`text-center mt-20`}>
            Loading...
         </Text>
      );
   }

   return (
      <SafeAreaView style={tw`flex flex-1 bg-[#F2EFE7]`}>
         <View>
            <TopNavbar
               topLeftItem={router.canGoBack() ? "back" : "logo"}
               showMoreIcon={true}
               showSearchIcon={true}
               onPressMore={() => setMenuVisible(true)}
            />
            <ChannelMenuModal
               isVisible={menuVisible}
               channel={channel}
               authUser={authUser}
               onClose={() => setMenuVisible(false)}
               onEdit={() => {
                  setMenuVisible(false);
                  router.replace(AppRoute.EditChannel(channel.id));
               }}
               onDelete={() => handleDeleteChannel(channelId)}
               onBookmark={() => {}}
               onShare={() => {}}
            />
         </View>

         <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={tw`flex-1 bg-transparent`}>

            <View style={tw` relative bg-[#D9D9D9]`}>
               <View style={tw`flex flex-col gap-4 p-4`}>
                  <ChannelHeader
                     channel={channel}
                     isSubscribed={isSubscribed}
                     onToggleSubscription={handleToggleSubscription}
                  />
               </View>
            </View>

            <View style={tw`items-center`}>
               <View style={tw`w-36 h-1 bg-secondary-200`}/>
            </View>

            <View style={tw.style(
               "flex-row items-center justify-between",
               isOwner ? "p-4" : "p-2"
            )}>
               { isOwner && (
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
                        onPress={() => setSelectedTab("subscribers")}
                        style={tw.style(
                           "rounded-l-none rounded-r-full",
                           selectedTab === "subscribers" ? "bg-primary-300" : "bg-primary-200"
                        )}
                     >
                        <Text style={tw`font-vegur-medium text-lg text-secondary-300`}>Subscribers</Text>
                     </Button>
                  </View>)}
            </View>

            <View style={tw`flex-1 px-2`}>
               {selectedTab === "posts" ?
                  (
                     <ChannelPostCardList
                        posts={postData?.results ?? []}
                        postsLoading={postsLoading}
                        authUser={authUser}
                        onRefresh={refetchPosts}
                        onView={(id) => router.push(`/post/${id}`)}
                        onComment={(id) => router.push(`/post/${id}`)}
                        onEdit={(id) => router.push(`/post/edit/${id}`)}
                        onBookmark={() => {}}
                        onShare={() => {}}
                        onDelete={handleDeletePost}
                     />

                  ) : (
                     isOwner && (
                        <SubscriberList
                           subscriptions={subscriptionsData?.results ?? []}
                           subscriptionsLoading={subscriptionsLoading}
                           onRefresh={refetchSubscriptions}
                        />
                     )
                  )
               }
            </View>
         </KeyboardAvoidingView>
      </SafeAreaView>
   );
}
