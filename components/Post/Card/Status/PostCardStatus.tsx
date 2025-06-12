import React from "react";
import {Text, View, TouchableOpacity } from "react-native";

import tw from "@/utility/tw";
import { tv } from "tailwind-variants";
import { FactStatus, FactStatusSchema } from "@/schemas/factCheckSchema";

const statusLabel: Record<FactStatus, string> = {
   [FactStatusSchema.enum.supported]: "Supported",
   [FactStatusSchema.enum.contradicted]: "Contradicted",
   [FactStatusSchema.enum.not_found]: "Not Found",
};

const statusTag = tv({
   base: "font-vegur-bold text-2xl",
   variants: {
      status: {
         [FactStatusSchema.enum.supported]: "text-truthy",
         [FactStatusSchema.enum.contradicted]: "text-falsey",
         [FactStatusSchema.enum.not_found]: "text-primary-300",
      },
   },
});

interface PostCardStatusProps {
   status?: FactStatus;
   disableView?: boolean;
   onView?: () => void;
}

export const PostCardStatus = ({ status, disableView, onView }: PostCardStatusProps) => {
   return (
      <View style={tw`flex-row items-center justify-between gap-4`}>
         {status && (
            <>
               <Text style={tw`${statusTag({ status })}`}>
                  {statusLabel[status]}
               </Text>

               <View style={tw`flex-1 items-center`}>
                  <View style={tw`w-full h-0.5 bg-secondary-300`} />
               </View>
            </>
         )}
         {!disableView && (
            <TouchableOpacity onPress={onView}>
               <Text style={tw`font-vegur-bold text-2xl text-secondary-100`}>
                  View
               </Text>
            </TouchableOpacity>
         )}

      </View>
   );
};
