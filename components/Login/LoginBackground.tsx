import React from "react";
import {Dimensions, View} from "react-native";
import CheckIcon from "@/assets/icons/CheckIcon";
import CrossIcon from "@/assets/icons/CrossIcon";
import tw from "@/utility/tw";
import {tv} from "tailwind-variants";

const ICON_SIZE = 60;

const background = tv({
   base: "absolute inset-0 z-0 flex flex-wrap flex-row justify-center items-start content-start bg-white"
});

interface LoginBackgroundProps {
   width?: number;
   height?: number;
}

export default function LoginBackground({width, height}: LoginBackgroundProps) {
   const screenWidth = width ?? Dimensions.get("screen").width;
   const screenHeight = height ?? Dimensions.get("screen").height;
   const numColumns = Math.ceil(screenWidth / ICON_SIZE);
   const numRows = Math.ceil(screenHeight / ICON_SIZE);

   const pattern = [];
   for (let i = 0; i < numRows; i++) {
      for (let j = 0; j < numColumns; j++) {
         pattern.push({
            id: `${i}-${j}`,
            isCheck: (i + j) % 2 === 0,
         });
      }
   }

   return (
      <View style={[tw.style(background()), {width: screenWidth, height: screenHeight}]}>
         <View style={{flexDirection: "row", flexWrap: "wrap", justifyContent: "center", width: screenWidth}}>
            {pattern.map((item) =>
               item.isCheck ? (
                  <CheckIcon
                     key={item.id}
                     width={ICON_SIZE - 12}
                     height={ICON_SIZE - 12}
                     fill="#2FA1FF"
                     style={{margin: 6, opacity: 0.5, width: ICON_SIZE, height: ICON_SIZE}}
                  />
               ) : (
                  <CrossIcon
                     key={item.id}
                     width={55}
                     height={55}
                     fill="#2FA1FF"
                     style={{margin: 6, opacity: 0.5, width: ICON_SIZE, height: ICON_SIZE}}
                  />
               )
            )}
         </View>
      </View>
   );
}