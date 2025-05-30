import React, {FC, useState, useRef, useEffect} from "react";
import {
   Keyboard, KeyboardEventListener, LayoutAnimation, Platform,
   Pressable,
   Text,
   TextInput,
   View,
} from "react-native";
import tw from "@/utility/tw";
import {Button} from "@/components/Button/Button";
import ArrowDownIcon from "@/assets/icons/ArrowDownIcon";

interface JoinDiscussionProps {
   onPost: (comment: string) => void;
}

export const JoinDiscussion: FC<JoinDiscussionProps> = ({onPost}) => {
   const [comment, setComment] = useState("");
   const [expanded, setExpanded] = useState(false);
   const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
   const inputRef = useRef<TextInput>(null);

   const handlePost = () => {
      if (comment.trim()) {
         onPost(comment.trim());
         setComment("");
         setExpanded(false);
         Keyboard.dismiss();
      }
   };

   useEffect(() => {
      const showSubscription = Keyboard.addListener(
         "keyboardDidShow",
         handleKeyboardShow
      );

      const hideSubscription = Keyboard.addListener(
         "keyboardDidHide",
         handleKeyboardHide
      );

      return () => {
         showSubscription.remove();
         hideSubscription.remove();
      }
   });

   const handleKeyboardShow: KeyboardEventListener = (event) => {
      setIsKeyboardVisible(true);
   }
   const handleKeyboardHide: KeyboardEventListener = (event) => {
      setIsKeyboardVisible(false);
   }

   return (
      <View
         style={tw`bg-primary-100 rounded-lg mt-7 px-1 py-1`}
         onLayout={() => {
            if (Platform.OS !== "web") {
               LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            }
         }}>

         {isKeyboardVisible && (
            <View style={tw`flex-row items-center mt-1 mb-1`}>
               <ArrowDownIcon height={30} width={30} onPress={Keyboard.dismiss} />
               <Button
                  onPress={handlePost}
                  style={tw`bg-secondary-300 px-2 py-0.1 rounded-md ml-2`}
               >
                  <Text style={tw`text-white font-bold text-base`}>Post</Text>
               </Button>
            </View>
         )}

         <TextInput
            ref={inputRef}
            style={tw`bg-white rounded-md text-base text-gray-800 p-2`}
            placeholder="Join the discussion ..."
            placeholderTextColor={tw.color("gray-500")}
            value={comment}
            onChangeText={setComment}
            multiline
            returnKeyType="default"
         />
      </View>
   );
};