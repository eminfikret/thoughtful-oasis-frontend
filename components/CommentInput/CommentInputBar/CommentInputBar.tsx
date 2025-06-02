import { FC } from "react";
import {View, Text, ScrollView, TouchableOpacity} from "react-native";
import tw from "@/utility/tw";

type CommentInputBarProps = {
   onPress: () => void;
   value?: string;
   placeholder?: string
}

export const CommentInputBar: FC<CommentInputBarProps> = ({
   onPress,
   value,
   placeholder = "Add a comment..."
}) => {
   return (
      <View style={tw`absolute bottom-0 left-0 right-0 bg-primary-100 px-2 py-2`}>
         <View style={tw`bg-primary-300 px-4 py-2 rounded-xl justify-center max-h-20`}>
            <ScrollView
               showsVerticalScrollIndicator={false}
               horizontal={false}
               nestedScrollEnabled
            >
               <TouchableOpacity onPress={onPress}>
                  <Text
                     style={tw`text-secondary-300`}
                  >
                     {value?.trim() ? value : placeholder}
                  </Text>
               </TouchableOpacity>
            </ScrollView>
         </View>
      </View>
   );
};