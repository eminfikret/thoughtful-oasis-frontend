import { FC, useEffect, useRef, useState } from "react";
import { TextInput, TouchableWithoutFeedback, KeyboardAvoidingView, Platform, Animated } from "react-native";
import tw from "@/utility/tw";

export const CommentInputOverlay: FC<{
   visible: boolean;
   onDismiss: () => void;
   value: string;
   onChange: (text: string) => void;
   placeholder?: string;
}> = ({ visible, onDismiss, value, onChange, placeholder = "Add a comment..." }) => {
   const fadeAnim = useRef(new Animated.Value(0)).current;
   const inputRef = useRef<TextInput>(null);
   const [shouldFocus, setShouldFocus] = useState(false);

   useEffect(() => {
      console.log("Overlay visibility changed:", visible);

      if (visible) {
         Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 150,
            useNativeDriver: true,
         }).start(() => {
            console.log("Overlay animation finished");
            setShouldFocus(true);
         });
      } else {
         setShouldFocus(false);
         Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 150,
            useNativeDriver: true,
         }).start();
      }
   // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [visible]);

   useEffect(() => {
      if (shouldFocus) {
         requestAnimationFrame(() => {
            console.log("Requesting input focus after render");
            inputRef.current?.focus();
         });
      }
   }, [shouldFocus]);

   if (!visible) {
      console.log("Overlay not visible, returning null");
      return null;
   }

   return (
      <TouchableWithoutFeedback onPress={() => {
         console.log("Backdrop pressed");
         onDismiss();
      }}>
         <Animated.View style={[tw`absolute inset-0 z-50`, { backgroundColor: "rgba(0,0,0,0.4)", opacity: fadeAnim }]}>
            <TouchableWithoutFeedback onPress={() => {
               console.log("Keyboard area touched");
            }}>
               <KeyboardAvoidingView
                  behavior={Platform.OS === "ios" ? "padding" : "height"}
                  style={tw`absolute bottom-0 left-0 right-0 bg-primary-100 px-4 py-3`}
               >
                  <TextInput
                     ref={inputRef}
                     value={value}
                     onChangeText={(text) => {
                        console.log("Text changed:", text);
                        onChange(text);
                     }}
                     placeholder={placeholder}
                     placeholderTextColor={tw.color("text-secondary-300")}
                     style={tw`bg-primary-300 px-4 py-2 mb-2 rounded-xl text-primary-100`}
                     multiline
                  />
               </KeyboardAvoidingView>
            </TouchableWithoutFeedback>
         </Animated.View>
      </TouchableWithoutFeedback>
   );
};
 