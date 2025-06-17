import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Modal from "react-native-modal";
import { ArrayOfClaimWithAnalyzedFactCheck, ArrayOfClaimWithFactCheck } from "@/schemas/claimSchema";
import CrossIcon from "@/assets/icons/CrossIcon";
import tw from "@/utility/tw";
import { DetectedClaim } from "../DetectedClaim/DetectedClaim";

type ClaimsModalProps = {
   visible: boolean;
   onClose: () => void;
   title: string;
   data: ArrayOfClaimWithFactCheck | ArrayOfClaimWithAnalyzedFactCheck | undefined;
};

export const ClaimsModal = ({ visible, onClose, title, data }: ClaimsModalProps) => {
   return (
      <Modal
         isVisible={visible}
         onBackdropPress={onClose}
         animationIn="zoomIn"
         animationOut="zoomOut"
         backdropOpacity={0.4}
         style={tw`flex flex-col justify-center items-center`}
      >
         <SafeAreaView style={ tw`flex-1`}>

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
                  {data ? data.map((item, index) => {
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
         </SafeAreaView>
      </Modal>
   );
};
