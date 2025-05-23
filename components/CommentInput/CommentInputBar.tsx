import { FC } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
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
      <View style={tw`absolute bottom-5 left-0 right-0 bg-primary-100 px-4 py-2`}>
         <View style={tw`bg-primary-300 px-4 py-2 rounded-xl justify-center max-h-20`}>
            <ScrollView
               showsVerticalScrollIndicator={false}
               contentContainerStyle={tw``}
               horizontal={false}
               nestedScrollEnabled
            >
               <Text
                  onPress={onPress}
                  style={tw`text-secondary-300`}
               >
                  {value?.trim() ? value : placeholder}
               </Text>
            </ScrollView>
         </View>
      </View>
   );
};