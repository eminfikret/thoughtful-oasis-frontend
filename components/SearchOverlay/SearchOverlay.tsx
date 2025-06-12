import tw from "@/utility/tw";
import { useState, useRef, ReactNode } from "react";
import { TextInput, Text, Modal, SafeAreaView, ScrollView } from "react-native";
import { Button } from "../Button/Button";

export type SearchBlockProps = {
   query: string;
   isEmpty: boolean;
   onLoadingChange: (loading: boolean) => void;
};

export type BlockConfig = {
   key: string;
   render: (query: string, onLoadingChange: (loading: boolean) => void) => ReactNode;
};

type Props = {
   visible: boolean;
   onClose: () => void;
   blocks: BlockConfig[];
};

export default function SearchOverlay({ visible, onClose, blocks }: Props) {
   const [query, setQuery] = useState("");
   const [anyLoading, setAnyLoading] = useState(false);
   const loadingStatus = useRef<Record<string, boolean>>({});

   // The "Loading..." is only displayed is the children blocks are still not done fetching
   // This functiuon allows to keep track of that.
   const updateLoadingStatus = (key: string, isLoading: boolean) => {
      loadingStatus.current[key] = isLoading;
      const stillLoading = Object.values(loadingStatus.current).some((val) => val);
      setAnyLoading(stillLoading);
   };

   return (
      <Modal style={tw`px-5`} visible={visible} animationType="slide">
         <SafeAreaView style={tw`flex-1 bg-primary-100 px-10`}>
            <TextInput
               style={tw`border border-primary-300 rounded px-3 py-2 m-4`}
               placeholder="Search..."
               value={query}
               onChangeText={setQuery}
            />

            {anyLoading && (
               <Text style={tw`text-center text-primary-300`}>Loading...</Text>
            )}

            <ScrollView style={tw`px-3`}>
               {blocks.map(({ key, render }) => (
                  <ScrollView key={key}>
                     {render(query, (isLoading) => updateLoadingStatus(key, isLoading))}
                  </ScrollView>
               ))}
            </ScrollView>

            <Button style={tw`m-4`} onPress={onClose}>
               <Text style={tw`text-center text-primary-100`}>Cancel</Text>
            </Button>
         </SafeAreaView>
      </Modal>
   );
}
