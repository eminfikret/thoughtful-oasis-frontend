import React, {useCallback, useEffect, useState} from "react";
import {View, Text, KeyboardAvoidingView, Platform, ActivityIndicator} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";

import tw from "@/utility/tw";
import {Channel} from "@/schemas/channelSchema";

import { useAuthUser } from "@/hooks/auth/useAuthUser";
import { Button } from "@/components/Button/Button";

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
import {ChannelMenuModal} from "@/components/Channel/Menu/ChannelMenuModal";
import {AppRoute} from "@/constants/routes";
import {PostCardList} from "@/components/Post/Card/List/PostCardList";
import {ChannelNotFound} from "@/components/NotFound/ChannelNotFound";
import {ArrayOfClaimWithAnalyzedFactCheck} from "@/schemas/claimSchema";
import {ClaimsModal} from "@/components/ClaimsModal/ClaimsModal";

export default function Index() {
   const { id } = useLocalSearchParams();
   const channelId: number = typeof id === "string" ? parseInt(id, 10) : NaN;

   const [claimsModalVisible, setClaimsModalVisible] = useState<boolean>(false);
   const [currentClaims, setCurrentClaims] = useState<ArrayOfClaimWithAnalyzedFactCheck | undefined>(undefined);

   const handleBlurbClick = useCallback((claims: ArrayOfClaimWithAnalyzedFactCheck | undefined) => {
      setCurrentClaims(claims);
      setClaimsModalVisible(true);
   }, []);

   const authUser = useAuthUser();

   const {
      data: channel,
      isLoading: isChannelLoading,
      isError: isChannelError,
      refetch: refetchChannel,
   } = useGetChannelQuery(channelId, {
      skip: isNaN(channelId),
   });

   const {
      data: postData,
      isLoading: arePostsLoading,
      refetch: refetchPosts,
   } = useGetChannelPostsQuery(channelId!, {
      skip: isNaN(channelId),
   });

   const {
      data: subscriptionsData,
      isLoading: areSubscriptionsLoading,
      refetch: refetchSubscriptions,
   } = useGetChannelSubscriptionsQuery(channelId!, {
      skip: isNaN(channelId),
   });

   useEffect(() => {
      const interval = setInterval(async () => {
         await Promise.all([
            refetchChannel(),
            refetchPosts(),
            refetchSubscriptions(),
         ]);
      }, 10000);
      return () => clearInterval(interval);
   }, [refetchChannel, refetchPosts, refetchSubscriptions]);

   const [deleteChannel] = useDeleteChannelMutation();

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
   };

   const handleDeleteChannel = async (channel: Channel) => {
      await deleteChannel(channel).then(() => {
         setMenuVisible(false);
         router.back();
      }).catch((error) => {
         console.error("Delete of channel failed:", error);
      });
   };

   if ((typeof id !== "string" || isNaN(channelId!) || isChannelError || !channel) && !isChannelLoading) {
      return <ChannelNotFound id={id}/>;
   }

   if (!authUser) return null;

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

         <View>
            <TopNavbar
               topLeftItem={router.canGoBack() ? "back" : "logo"}
               showMoreIcon={true}
               showSearchIcon={true}
               onPressMore={() => setMenuVisible(true)}
            />
         </View>

         {isChannelLoading ? (
            <View style={tw`flex-1 justify-center items-center`}>
               <ActivityIndicator size="large" color="#000" />
            </View>
         ) : (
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

                     <ChannelMenuModal
                        isVisible={menuVisible}
                        channel={channel}
                        authUser={authUser}
                        onClose={() => setMenuVisible(false)}
                        onEdit={() => {
                           setMenuVisible(false);
                           router.replace(AppRoute.EditChannel(channel.id));
                        }}
                        onDelete={() => handleDeleteChannel(channel)}
                        onBookmark={() => {}}
                        onShare={() => {}}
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
                           <Text style={tw`font-vegur-medium text-lg text-secondary-300`}>
                              Subscribers
                           </Text>
                        </Button>
                     </View>)}
               </View>

               <View style={tw`flex-1 px-2`}>
                  {selectedTab === "posts" ?
                     (
                        <PostCardList
                           posts={postData?.results ?? []}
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
                     ) : (
                        isOwner && (
                           <SubscriberList
                              subscriptions={subscriptionsData?.results ?? []}
                              subscriptionsLoading={areSubscriptionsLoading}
                              onRefresh={refetchSubscriptions}
                           />
                        )
                     )
                  }
               </View>
            </KeyboardAvoidingView>
         )}
      </SafeAreaView>
   );
}
