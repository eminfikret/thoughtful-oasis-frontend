import tw from "@/utility/tw";
import React, { useState, useEffect } from "react";
import { TextInput, FlatList, Text, TouchableOpacity, Modal, SafeAreaView } from "react-native";

// Props:
// - visible: boolean - whether the overlay is shown
// - onClose: () => void - function to close the overlay
// - onSelect: (item: any) => void - function to call with selected item
export default function SearchOverlay({ visible, onClose, onSelect }: {
   visible: boolean;
   onClose: () => void;
   onSelect: (item: any) => void;
}) {
   const [query, setQuery] = useState("");
   const [results, setResults] = useState<any[]>([]);
   const [loading, setLoading] = useState(false);

   useEffect(() => {
      if (!query) return;

      const searchResults = async () => {
         setLoading(true);
         try {
            // TODO: here goes the actual API request
            const data = ["a", "b", "c"];
            setResults(data);
         } catch (e) {
            console.error("Failed to fetch search results:", e);
            setResults([]);
         } finally {
            setLoading(false);
         }
      };

      // Wait a bit before firing the serach request, to prevent sending a request on every keystroke
      const delayDebounce = setTimeout(searchResults, 300);

      return () => clearTimeout(delayDebounce);
   }, [query]);

   return (
      <Modal visible={visible} animationType="slide">
         <SafeAreaView style={tw`flex-1 bg-white p-28`}>
            <TextInput
               style={tw`border border-gray-300 rounded px-3 py-2 mb-4`}
               placeholder="Search..."
               value={query}
               onChangeText={setQuery}
            />
            {loading ? (
               <Text style={tw`text-center text-gray-500`}>Loading...</Text>
            ) : (
               <FlatList
                  data={results}
                  keyExtractor={(item, index) => index.toString()}
                  renderItem={({ item }) => (
                     <TouchableOpacity
                        style={tw`p-3 border-b border-gray-200`}
                        onPress={() => {
                           onSelect(item);
                           onClose();
                        }}
                     >
                        <Text>{item.name || item.label || JSON.stringify(item)}</Text>
                     </TouchableOpacity>
                  )}
               />
            )}
            <TouchableOpacity style={tw`mt-4 p-3 bg-gray-200 rounded`} onPress={onClose}>
               <Text style={tw`text-center`}>Cancel</Text>
            </TouchableOpacity>
         </SafeAreaView>
      </Modal>
   );
}
