import React, { createContext, useState, useCallback } from "react";
import { View, LayoutChangeEvent } from "react-native";

export type PanelSize = {
    id: string;
    size: number;
    minSize: number;
};

type PanelGroupContextType = {
    sizes: PanelSize[];
    registerPanel: (id: string, minSize: number) => void;
    updatePanelSize: (id: string, size: number) => void;
    resizePanels: (prevId: string, nextId: string, delta: number) => void;
    totalSize: number;
};

export const PanelGroupContext = createContext<PanelGroupContextType | null>(null);

export const PanelGroup: React.FC<{ children: React.ReactNode }> = ({ children }) => {
   const [sizes, setSizes] = useState<PanelSize[]>([]);
   const [totalSize, setTotalSize] = useState(0);

   const registerPanel = useCallback((id: string, minSize: number) => {
      setSizes((prev) => {
         if (prev.find((p) => p.id === id)) return prev;
         return [...prev, { id, size: 0, minSize }];
      });
   }, []);

   const updatePanelSize = (id: string, size: number) => {
      setSizes((prev) =>
         prev.map((p) => (p.id === id ? { ...p, size: Math.max(size, p.minSize) } : p))
      );
   };

   const resizePanels = (beforeId: string, afterId: string, deltaY: number) => {
      setSizes((prevSizes) => {
         const updated = [...prevSizes];
         const before = updated.find((p) => p.id === beforeId);
         const after = updated.find((p) => p.id === afterId);

         if (!before || !after) return prevSizes;

         const newBefore = before.size + deltaY;
         const newAfter = after.size - deltaY;

         if (newBefore < before.minSize || newAfter < after.minSize) {
            return prevSizes;
         }

         before.size = newBefore;
         after.size = newAfter;

         return updated;
      });
   };

   const onLayout = useCallback((e: LayoutChangeEvent) => {
      const height = e.nativeEvent.layout.height;
      setTotalSize(height);
      setSizes((prev) =>
         prev.map((p) => ({
            ...p,
            size: Math.max(height / prev.length, p.minSize),
         }))
      );
   }, []);

   return (
      <PanelGroupContext.Provider
         value={{ sizes, registerPanel, updatePanelSize, resizePanels, totalSize }}
      >
         <View onLayout={onLayout} style={{ flex: 1 }}>
            {children}
         </View>
      </PanelGroupContext.Provider>
   );
};
