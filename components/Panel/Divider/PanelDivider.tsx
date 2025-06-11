import React, { useContext, useRef } from "react";
import { PanResponder, View } from "react-native";
import {PanelGroupContext} from "@/components/Panel/Group/PanelGroup";
import tw from "@/utility/tw";
import ArrowDownIcon from "@/assets/icons/ArrowDownIcon";

type DividerProps = {
    before: string;
    after: string;
};

export const PanelDivider: React.FC<DividerProps> = ({ before, after }) => {
   const context = useContext(PanelGroupContext);
   if (!context) throw new Error("PanelDivider must be used inside PanelGroup");

   const { resizePanels } = context;
   const startY = useRef(0);

   const panResponder = PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: (_, gesture) => {
         startY.current = gesture.y0;
      },
      onPanResponderMove: (_, gesture) => {
         const dy = gesture.moveY - startY.current;
         resizePanels(before, after, dy);
         startY.current = gesture.moveY;
      },
   });

   return (
      <View {...panResponder.panHandlers} style={tw`flex items-center gap-1`}>
         <ArrowDownIcon style={tw`rotate-180`} fill={tw.color("text-primary-200")} />
         <View style={tw`w-full h-2 bg-secondary-200`} />
         <ArrowDownIcon fill={tw.color("text-primary-200")} />
      </View>
   );
};
