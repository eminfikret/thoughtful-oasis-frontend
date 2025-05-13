import React from "react";
import { Dimensions, View } from "react-native";
import CheckIcon from "@/assets/icons/CheckIcon";
import CrossIcon from "@/assets/icons/CrossIcon";

const ICON_SIZE = 60;

export default function PatternedBackground() {
   const { width, height } = Dimensions.get("screen");
   const numColumns = Math.ceil(width / ICON_SIZE);
   const numRows = Math.ceil(height / ICON_SIZE);
   const pattern = [];

   for (let i = 0; i < numRows; i++) {
      for (let j = 0; j < numColumns; j++) {
         const isCheck = (i + j) % 2 === 0;
         pattern.push({
            id: `${i}-${j}`,
            isCheck,
         });
      }
   }

   return (
      <View className="absolute inset-0 z-0 flex flex-wrap flex-row justify-center items-start content-start bg-white">
         <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center" }}>
            {pattern.map((item) => (
               item.isCheck ? (
                  <CheckIcon
                     key={item.id}
                     width={ICON_SIZE - 12}
                     height={ICON_SIZE - 12}
                     fill="#2FA1FF"
                     style={{ margin: 6, opacity: 0.5, width: ICON_SIZE, height: ICON_SIZE }}
                  />
               ) : (
                  <CrossIcon
                     key={item.id}
                     width={ICON_SIZE - 12}
                     height={ICON_SIZE - 12}
                     fill="#2FA1FF"
                     style={{ margin: 6, opacity: 0.5, width: ICON_SIZE, height: ICON_SIZE }}
                  />
               )
            ))}
         </View>
      </View>
   );
}