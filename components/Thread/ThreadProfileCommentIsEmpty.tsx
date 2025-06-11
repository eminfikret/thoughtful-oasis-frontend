import {FC} from "react";
import {
   View,
   Text,
   Image
} from "react-native";
import tw from "@/utility/tw";

export const ThreadProfileCommentIsEmpty: FC = () => (
   <View style={tw`flex-1 items-center justify-center bg-transparent px-6`}>
      <Image
         source={require("@/assets/images/logo_short.png")}
         style={tw`w-20 h-20 mb-4`}
         resizeMode="contain"
      />
      <Text style={tw`text-lg text-vegur-bold text-center text-secondary-300`}>No comments yet</Text>
   </View>
);