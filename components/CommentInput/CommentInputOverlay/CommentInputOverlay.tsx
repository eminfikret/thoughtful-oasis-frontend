import {FC, useEffect, useRef, useState} from "react";
import {
   TextInput,
   TouchableWithoutFeedback,
   KeyboardAvoidingView,
   Platform,
   Animated,
   ScrollView,
   View
} from "react-native";
import tw from "@/utility/tw";
import {Button} from "../../Button/Button";
import SendIcon from "@/assets/icons/SendIcon";
import {FactCheckBlurb} from "@/components/Thread/ThreadFactCheckBlurb";
import {useClaimAnalyse} from "@/hooks/claim/useClaim";

type CommentInputOverlayProps = {
   visible: boolean;
   value: string;
   placeholder?: string;
   onDismiss: () => void;
   onChange: (text: string) => void;
   onSubmit: (text: string) => void;
}

export const CommentInputOverlay: FC<CommentInputOverlayProps> = ({
                                                                     visible,
                                                                     value,
                                                                     placeholder = "Add a comment...",
                                                                     onDismiss,
                                                                     onChange,
                                                                     onSubmit,
                                                                  }) => {
   const fadeAnim = useRef(new Animated.Value(0)).current;
   const inputRef = useRef<TextInput>(null);
   const [shouldFocus, setShouldFocus] = useState(false);
   const {handleAnalyse} = useClaimAnalyse();

   const [analysedClaim, setAnalysedClaim] = useState<undefined | any>(undefined);
   const [isAnalysing, setIsAnalysing] = useState(false);

   const onFinishedTyping = async () => {
      if (value.trim() && !isAnalysing) {
         setIsAnalysing(true);
         try {
            const analysed = await handleAnalyse({ text: value });
            setAnalysedClaim(analysed);
         } finally {
            setIsAnalysing(false);
         }
      }
   };

   // useEffect(() => {
   //    if (!visible) return;
   //
   //    const handler = setTimeout(() => {
   //       onFinishedTyping();
   //    }, 500);
   //
   //    return () => clearTimeout(handler);
   // }, [value, visible, onFinishedTyping]);

   useEffect(() => {
      if (visible) {
         Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 100,
            useNativeDriver: true,
         }).start(() => {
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
            inputRef.current?.focus();
         });
      }
   }, [shouldFocus]);

   if (!visible) {
      return null;
   }

   return (
      <TouchableWithoutFeedback onPress={() => {
         onDismiss();
      }}>
         <Animated.View style={[tw`absolute inset-0 z-50`, {backgroundColor: "rgba(0,0,0,0.15)", opacity: fadeAnim}]}>
            <TouchableWithoutFeedback>
               <KeyboardAvoidingView
                  behavior={Platform.OS === "ios" ? "padding" : "height"}
                  style={tw`absolute bottom-0 left-0 right-0 bg-primary-100 px-4 pt-3 pb-5`}
               >
                  <View style={tw`flex-row items-end mb-3`}>
                     <ScrollView
                        contentContainerStyle={tw`max-h-24`}
                        keyboardShouldPersistTaps="handled"
                        style={tw`flex-1`}
                     >
                        <TextInput
                           style={tw`bg-primary-300 px-4 py-2 mr-2 rounded-xl text-primary-100`}
                           placeholderTextColor={tw.color("text-secondary-300")}
                           multiline
                           ref={inputRef}
                           value={value}
                           placeholder={placeholder}
                           onChangeText={(text) => {
                              onChange(text);
                           }}
                        />
                     </ScrollView>
                     <Button
                        style={tw`shadow-none max-h-10 max-w-10`}
                        onPress={() => onSubmit(value)}
                     >
                        <SendIcon stroke={tw.color("bg-secondary-100")} />
                     </Button>
                  </View>
                  <FactCheckBlurb
                     isLoading={analysedClaim === isAnalysing}
                     analyzedClaim={analysedClaim}
                     text={value}
                     />
               </KeyboardAvoidingView>
            </TouchableWithoutFeedback>
         </Animated.View>
      </TouchableWithoutFeedback>
   );
};
