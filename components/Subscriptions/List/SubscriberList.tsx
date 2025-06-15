import React, {Fragment} from "react";
import { View, Text } from "react-native";

import tw from "@/utility/tw";

import { Subscriptions } from "@/schemas/subscriptionsSchema";

interface SubscriberListProps {
    subscriptions: Subscriptions[];
}

export const SubscriberList = ({
   subscriptions
}: SubscriberListProps) => {
   return (
      <>
         {subscriptions.map((sub, index) => (
            <Fragment key={sub.id}>
               <View
                  style={tw`flex-row justify-between items-center py-2 border-secondary-200`}
               >
                  <Text style={tw`text-lg font-vegur-bold text-secondary-300`}>@{sub.subscriber.username}</Text>
                  <Text style={tw`text-base font-vegur text-secondary-300`}>
                      since{" "}
                     <Text style={tw`text-lg font-vegur-medium text-secondary-300`}>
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
      </>
   );
};
