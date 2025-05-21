import { FC } from "react";
import {
   View,
   Text,
   Pressable
} from "react-native";
import tw from "@/utility/tw";

export const CommentInputBar: FC<{ onPress: () => void; value?: string; placeholder?: string }> = ({ onPress, value, placeholder = "Add a comment..." }) => {
   return (
      <View style={tw`absolute bottom-4 left-0 right-0 bg-primary-100 px-4 py-2`}>
         <Pressable
            onPress={onPress}
            style={tw`bg-primary-300 px-4 py-2 rounded-full justify-center`}
         >
            <Text style={tw`text-secondary-300`}>
               {value?.trim() ? value : placeholder}
            </Text>
         </Pressable>
      </View>
   );
};