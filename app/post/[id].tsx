import { Text, SafeAreaView, KeyboardAvoidingView, Platform, FlatList } from "react-native";
import { CommentInputBar } from "@/components/CommentInput/CommentInputBar/CommentInputBar";
import { CommentInputOverlay } from "@/components/CommentInput/CommentInputOverlay/CommentInputOverlay";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import tw from "@/utility/tw";

export default function Index() {
   const { _id } = useLocalSearchParams();
   const [overlayVisible, setOverlayVisible] = useState(false);
   const [commentText, setCommentText] = useState("");

   return (
      <KeyboardAvoidingView
         behavior={Platform.OS === "ios" ? "padding" : undefined}
         style={tw`flex-1`}
      >
         <SafeAreaView style={tw`flex-1 relative bg-primary-100`}>

            <FlatList
               data={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]}
               renderItem={(payload) => (<Text style={tw`mb-5`}>{payload.item}</Text>)}
            />

            <CommentInputBar
               value={commentText}
               onPress={() => setOverlayVisible(true)}
            />

            <CommentInputOverlay
               visible={overlayVisible}
               value={commentText}
               onChange={setCommentText}
               onDismiss={() => setOverlayVisible(false)}
               onSubmit={(text) => console.log(text)}
            />

         </SafeAreaView>
      </KeyboardAvoidingView>
   );
}