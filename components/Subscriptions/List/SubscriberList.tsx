import React, {Fragment} from "react";
import {View, Text, ActivityIndicator, ScrollView, RefreshControl, Image} from "react-native";

import tw from "@/utility/tw";

import { Subscriptions } from "@/schemas/subscriptionsSchema";

interface SubscriberListProps {
    subscriptions: Subscriptions[];
    subscriptionsLoading: boolean;
    onRefresh: () => void;
}

export const SubscriberList = ({
   subscriptions,
   subscriptionsLoading,
   onRefresh,
}: SubscriberListProps) => {
   if (subscriptionsLoading && subscriptions.length === 0) {
      return (
         <View style={tw`flex-1 justify-center items-center`}>
            <ActivityIndicator size="large" color="#000" />
         </View>
      );
   }

   if (!subscriptionsLoading && subscriptions.length === 0) {
      return (
         <ScrollView
            refreshControl={
               <RefreshControl refreshing={subscriptionsLoading} onRefresh={onRefresh} />
            }
         >
            <View style={tw`flex-1 items-center justify-center bg-transparent px-6`}>
               <Image
                  source={require("@/assets/images/logo_short.png")}
                  style={tw`w-20 h-20 mb-4`}
                  resizeMode="contain"
               />
               <Text style={tw`text-lg font-vegur-bold text-center text-secondary-300`}>No subscribers yet</Text>
            </View>
         </ScrollView>
      );
   }

   return (
      <ScrollView
         refreshControl={
            <RefreshControl refreshing={subscriptionsLoading} onRefresh={onRefresh} />
         }
      >
         <View style={tw`p-4 gap-4`}>
            {subscriptions.map((sub, index) => (
               <Fragment key={sub.id}>
                  <View style={tw`flex-row justify-between items-center py-2`}>
                     <Text style={tw`text-lg font-vegur-bold text-secondary-300`}>
                                @{sub.subscriber.username}
                     </Text>
                     <Text style={tw`text-base font-vegur text-secondary-300`}>
                                since{" "}
                        <Text style={tw`font-vegur-medium`}>
                           {new Date(sub.subscribedAt).toDateString()}
                        </Text>
                     </Text>
                  </View>
                  {subscriptions.length > index + 1 && (
                     <View style={tw`items-center`}>
                        <View style={tw`w-full h-0.4 bg-primary-300`} />
                     </View>
                  )}
               </Fragment>
            ))}
         </View>
      </ScrollView>
   );
};