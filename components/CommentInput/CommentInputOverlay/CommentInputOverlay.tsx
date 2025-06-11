import { FC, useEffect, useRef, useState } from "react";
import {
   TextInput,
   TouchableWithoutFeedback,
   KeyboardAvoidingView,
   Platform,
   Animated,
   ScrollView,
   View
} from "react-native";
import { Button } from "../../Button/Button";
import SendIcon from "@/assets/icons/SendIcon";
import { FactCheckBlurb } from "@/components/Thread/ThreadFactCheckBlurb";
import { useAnalyseClaimMutation } from "@/redux/api/claimsApi";
import tw from "@/utility/tw";
import { ClaimsModal } from "@/components/ClaimsModal/ClaimsModal";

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

   const [analysedClaim, setAnalysedClaim] = useState<undefined | any>(undefined);
   const [isAnalysing, setIsAnalysing] = useState(false);
   const [lastAnalysedText, setLastAnalysedText] = useState<string>("");
   const [handleAnalyse] = useAnalyseClaimMutation();

   const [claimsModalVisible, setClaimsModalVisible] = useState<boolean>(false);

   useEffect(() => {
      if (!visible) return;


      if (value !== lastAnalysedText) {
         setAnalysedClaim(undefined);
      }

      if (
         value.trim() &&
         !isAnalysing &&
         value !== lastAnalysedText
      ) {
         const handler = setTimeout(async () => {
            setIsAnalysing(true);
            try {
               const safeText = JSON.stringify(value).slice(1, -1);
               const analysed = await handleAnalyse({ text: safeText });
               setAnalysedClaim(analysed.data);
               setLastAnalysedText(value);
            } finally {
               setIsAnalysing(false);
            }
         }, 5000);

         return () => clearTimeout(handler);
      }
   }, [value, visible, isAnalysing, lastAnalysedText, handleAnalyse]);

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
   }, [fadeAnim, visible]);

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
      <>
         <ClaimsModal
            title="Claim:"
            visible={claimsModalVisible}
            onClose={() => setClaimsModalVisible(false)}
            data={analysedClaim ? analysedClaim.results : undefined}
         />
         <TouchableWithoutFeedback onPress={() => {
            onDismiss();
         }}>
            <Animated.View style={[tw`absolute inset-0 z-50`, { backgroundColor: "rgba(0,0,0,0.15)", opacity: fadeAnim }]}>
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
                           disabled={!analysedClaim}
                           onPress={() => onSubmit(value)}
                        >
                           <SendIcon stroke={tw.color("bg-secondary-100")} />
                        </Button>
                     </View>
                     <FactCheckBlurb
                        isLoading={!analysedClaim}
                        claims={analysedClaim ? analysedClaim.results : undefined}
                        onPress={() => setClaimsModalVisible(true)}
                     />
                  </KeyboardAvoidingView>
               </TouchableWithoutFeedback>
            </Animated.View>
         </TouchableWithoutFeedback>
      </>
   );
};
