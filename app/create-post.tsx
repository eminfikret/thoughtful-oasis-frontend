import ArrowDownIcon from "@/assets/icons/ArrowDownIcon";
import { Button } from "@/components/Button/Button";
import SearchOverlay from "@/components/SearchOverlay/SearchOverlay";
import tw from "@/utility/tw";
import { useState } from "react";
import { Text, SafeAreaView, FlatList } from "react-native";
import { ChannelSearchBlock } from "../components/SearchOverlay/Blocks/ChannelSearchBlock";
import { View } from "react-native-reanimated/lib/typescript/Animated";
import { StickyInputBar } from "@/components/CommentInput/StickyInputBar";

export default function Index() {
   const [overlayVisible, setOverlayVisible] = useState(false);
   const [selectedChannel, setSelectedChannel] = useState("Channel");

   return (
      <SafeAreaView className="flex flex-1 bg-primary-100">
         <SearchOverlay
            visible={overlayVisible}
            onClose={() => setOverlayVisible(false)}
            blocks={[
               {
                  key: "channels",
                  render: (query, onLoadingChange) => (
                     <ChannelSearchBlock
                        query={query}
                        onLoadingChange={onLoadingChange}
                        onSelect={(channel) => {
                           setSelectedChannel(channel);
                           setOverlayVisible(false);
                        }}
                     />)
               }
            ]}
         />

         <Button
            variant="secondary"
            size="medium"
            onPress={() => setOverlayVisible(true)}
         >
            <Text style={tw`text-primary-100`}>{selectedChannel}</Text>
            <ArrowDownIcon fill={tw.color("text-primary-100")} />
         </Button>
      </SafeAreaView>
   );
}