import { View, Text, Pressable, ScrollView, TouchableOpacity } from "react-native";
import Modal from "react-native-modal";
import { ClaimWithFactCheck } from "@/schemas/claimSchema";
import CrossIcon from "@/assets/icons/CrossIcon";
import tw from "@/utility/tw";
import { DetectedClaim } from "../DetectedClaim/DetectedClaim";

type ClaimsOverlayProps = {
   visible: boolean;
   onClose: () => void;
   title: string;
   data: ClaimWithFactCheck[];
};

export const ClaimsOverlay = ({ visible, onClose, title, data }: ClaimsOverlayProps) => {
   return (
      <Modal
         isVisible={visible}
         onBackdropPress={onClose}
         animationIn="zoomIn"
         animationOut="zoomOut"
         backdropOpacity={0.4}
         style={tw`flex flex-col justify-center items-center`}
      >
         <View style={tw`w-96 bg-primary-100 rounded-2xl gap-3 p-4 shadow-xl`}>
            <View style={tw`flex-row justify-between gap-2`}>
               <Text style={tw`text-lg font-vegur-bold text-secondary-300`}>
                  {title}
               </Text>
               <TouchableOpacity onPress={onClose} style={tw`p-1`}>
                  <CrossIcon width={18} height={18} fill={tw.color("bg-secondary-300")} />
               </TouchableOpacity>
            </View>

            <ScrollView
               contentContainerStyle={{ paddingBottom: 16 }}
               showsVerticalScrollIndicator={false}
            >
               {data.map((item, index) => {
                  return (
                     <DetectedClaim
                        key={index}
                        enumeration={index + 1}
                        sources={item.factCheck.sources}
                        summary={item.factCheck.summary}
                        verdict={item.factCheck.verdict}
                        originalClaim={item.claim.extractedClaim}
                     />
                  );
               })}
            </ScrollView>
         </View>
      </Modal>
   );
};
