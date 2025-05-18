import ArrowDownIcon from "@/assets/icons/ArrowDownIcon";
import { Button } from "@/components/Button/Button";
import SearchOverlay from "@/components/SearchOverlay/SearchOverlay";
import tw from "@/utility/tw";
import { useState } from "react";
import { Text, SafeAreaView } from "react-native";

export default function Index() {
   const [selectedItem, setSelectedItem] = useState(null);
   const [overlayVisible, setOverlayVisible] = useState(false);

   return (
      <SafeAreaView className="flex flex-1 bg-primary-100">
         <SearchOverlay
            visible={overlayVisible}
            onClose={() => setOverlayVisible(false)}
            onSelect={(item) => setSelectedItem(item)}
         />

         <Button
            variant="secondary"
            size="medium"
            style={tw``}
            onPress={() => setOverlayVisible(true)}
         >
            <Text>{selectedItem ?? "Channel"}</Text>
            <ArrowDownIcon />
         </Button>
      </SafeAreaView>
   );
}