import { View, Text, ScrollView, TouchableOpacity, Dimensions } from "react-native";
import Modal from "react-native-modal";
import { ArrayOfClaimWithAnalyzedFactCheck } from "@/schemas/claimSchema";
import CrossIcon from "@/assets/icons/CrossIcon";
import tw from "@/utility/tw";
import { DetectedClaim } from "../DetectedClaim/DetectedClaim";

type ClaimsModalProps = {
   visible: boolean;
   onClose: () => void;
   title: string;
   data: ArrayOfClaimWithAnalyzedFactCheck | undefined;
};

export const ClaimsModal = ({ visible, onClose, title, data }: ClaimsModalProps) => {
   const { width, height } = Dimensions.get("window");
   return (
      <Modal
         isVisible={visible}
         onBackdropPress={onClose}
         animationIn="zoomIn"
         animationOut="zoomOut"
         backdropOpacity={0.4}
         style={tw`flex flex-col justify-center items-center`}
      >
         <View style={[
            {
               width: width * 0.9,
               height: height * 0.6,
            },
            tw`bg-primary-100 rounded-2xl gap-3 p-4 shadow-xl`]}>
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
               {data && data.length !== 0 ? data.map((item, index) => {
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
               }) : <Text style={tw`text-2xl text-center font-vegur-bold text-gray-400`}>
                  No claims made. . .
               </Text>}
            </ScrollView>
         </View>
      </Modal>
   );
};
