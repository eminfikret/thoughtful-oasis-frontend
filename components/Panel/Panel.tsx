import React, { useContext, useEffect, useMemo } from "react";
import { Animated } from "react-native";
import {PanelGroupContext} from "@/components/Panel/Group/PanelGroup";

export const Panel: React.FC<{
    id: string;
    minSize?: number;
    children: React.ReactNode;
}> = ({ id, minSize = 100, children }) => {
   const context = useContext(PanelGroupContext);
   if (!context) throw new Error("Panel must be used inside PanelGroup");

   const { registerPanel, sizes } = context;

   useEffect(() => {
      registerPanel(id, minSize);
   }, [id, minSize, registerPanel]);

   const height = useMemo(() => {
      const panel = sizes.find((p) => p.id === id);
      return panel ? panel.size : 0;
   }, [sizes, id]);

   return <Animated.View style={{ height }}>{children}</Animated.View>;
};

