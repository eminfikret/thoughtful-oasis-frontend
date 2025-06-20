import {
   FC,
   useEffect,
   useRef,
   useState
} from "react";
import {
   TextInput,
   TouchableWithoutFeedback,
   Animated,
   ScrollView,
   View
} from "react-native";
import tw from "@/utility/tw";
import { Button } from "../../Button/Button";
import SendIcon from "@/assets/icons/SendIcon";
import { FactCheckBlurb } from "@/components/FactCheckBlurb/FactCheckBlurb";
import { useAnalyseClaimMutation } from "@/redux/api/claimsApi";
import { ArrayOfClaimWithAnalyzedFactCheck } from "@/schemas/claimSchema";
import { ClaimsModal } from "@/components/ClaimsModal/ClaimsModal";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

type CommentInputOverlayProps = {
   visible: boolean;
   value: string;
   placeholder?: string;
   onDismiss: () => void;
   onChange: (text: string) => void;
   onSubmit: (text: string) => void;
   postTitle?: string; 
   postDescription?: string;   
   previousComments?: string[];
   parentComment?: string; 
}

export const CommentInputOverlay: FC<CommentInputOverlayProps> = ({
   visible,
   value,
   placeholder = "Add a comment...",
   onDismiss,
   onChange,
   onSubmit,
   postTitle = "",          
   postDescription = "",     
   previousComments = [],
   parentComment = "", 
}) => {
   const fadeAnim = useRef(new Animated.Value(0)).current;
   const inputRef = useRef<TextInput>(null);

   const [shouldFocus, setShouldFocus] = useState(false);
   const [claimsModalVisible, setClaimsModalVisible] = useState<boolean>(false);
   const [analysedClaims, setAnalysedClaim] = useState<ArrayOfClaimWithAnalyzedFactCheck | undefined>(undefined);
   const [isAnalysing, setIsAnalysing] = useState(false);
   const [lastAnalysedText, setLastAnalysedText] = useState<string>("");
   const [handleAnalyse] = useAnalyseClaimMutation();

   useEffect(() => {
      if (!visible) return;
      if (value !== lastAnalysedText) setAnalysedClaim(undefined);

      if (value.trim() && !isAnalysing && value !== lastAnalysedText) {
         const handler = setTimeout(async () => {
            setIsAnalysing(true);
            try {
               const formattedText =
                  "CONTEXT INFORMATION (NOT FOR CHECKING):\n" +
                  "---------------------------------------------\n" +
                  `POST TITLE: ${postTitle}\n` +
                  `POST DESCRIPTION: ${postDescription}\n` +
                  (previousComments.length > 0
                     ? `PREVIOUS COMMENTS IN THREAD:\n${previousComments.map((c, i) => `#${i + 1}: ${c}`).join("\n")}\n`
                     : "") +
                  (parentComment ? `PARENT COMMENT (DIRECT REPLY TO):\n${parentComment}\n` : "") +
                  "---------------------------------------------\n\n" +
                  `FACT CHECK THIS COMMENT:\n${value}`;

               const safeText = JSON.stringify(formattedText).slice(1, -1);
               const analysed = await handleAnalyse({ text: safeText });
               setAnalysedClaim(analysed.data?.results);
               setLastAnalysedText(value);
            } finally {
               setIsAnalysing(false);
            }
         }, 5000);

         return () => clearTimeout(handler);
      }
   }, [value, visible, isAnalysing, lastAnalysedText, handleAnalyse, postTitle, postDescription, previousComments, parentComment]);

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
      <TouchableWithoutFeedback onPress={() => onDismiss()}>
         <Animated.View style={[tw`absolute inset-0`, { backgroundColor: "transparent", opacity: fadeAnim }]}>
            <TouchableWithoutFeedback onPress={() => { }} accessible={false}>
               <KeyboardAwareScrollView
                  contentContainerStyle={
                     tw`absolute bottom-0 left-0 right-0 bg-primary-100 px-4 pt-3 border border-primary-200`}
                  extraScrollHeight={-15}
                  enableOnAndroid={true}
                  keyboardShouldPersistTaps="always"
               >
                  <View>
                     <FactCheckBlurb
                        buttonStyled={true}
                        isLoading={!analysedClaims}
                        claims={analysedClaims}
                        onPress={() => setClaimsModalVisible(true)}
                     />
                  </View>
                  <View style={tw`flex-row items-end mt-2 mb-2`}>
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
                        disabled={!analysedClaims}
                        onPress={() => onSubmit(value)}
                     >
                        <SendIcon stroke={tw.color("bg-secondary-100")} />
                     </Button>
                  </View>
               </KeyboardAwareScrollView>
            </TouchableWithoutFeedback>
            <ClaimsModal
               title="Claim:"
               visible={claimsModalVisible}
               onClose={() => setClaimsModalVisible(false)}
               data={analysedClaims}
            />
         </Animated.View>
      </TouchableWithoutFeedback>
   );
};
