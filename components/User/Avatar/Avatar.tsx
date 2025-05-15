import React from "react";
import {Image, TouchableOpacity, ImageSourcePropType, TouchableOpacityProps} from "react-native";
import { cn } from "@/utility/cn";
import tw from "@/utility/tw";
import { tv } from "tailwind-variants";

export type AvatarProps = TouchableOpacityProps & {
    uri?: ImageSourcePropType;
    size?: "sm" | "md" | "lg";
};

const avatar = tv({
   base: "rounded-full overflow-hidden border-4 border-secondary-200 items-center justify-center",
   variants: {
      size: {
         sm: "w-10 h-10",
         md: "w-16 h-16",
         lg: "w-28 h-28",
      },
   },
   defaultVariants: {
      size: "md",
   },
});

export const Avatar = ({
   uri,
   size = "md",
   ...props
}: AvatarProps) => {
   return (
      <TouchableOpacity
         style={tw.style(cn(avatar({ size })))}
         activeOpacity={0.8}
         {...props}
      >
         <Image
            source={uri ? uri : require("@/assets/images/blank_pfp.png")}
            style={tw`w-full h-full`}
            resizeMode="cover"
         />
      </TouchableOpacity>
   );
};
