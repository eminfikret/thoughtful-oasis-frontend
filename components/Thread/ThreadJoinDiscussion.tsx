import {FC, useState} from "react";
import {Text, TextInput, View} from "react-native";
import tw from "@/utility/tw";
import {Button} from "@/components/Button/Button";

interface JoinDiscussionProps {
   onPost: (comment: string) => void;
}

export const JoinDiscussion: FC<JoinDiscussionProps> = ({ onPost }) => {
   const [comment, setComment] = useState("");

   const handlePost = () => {
      if (comment.trim()) {
         onPost(comment.trim());
         setComment("");
      }
   };

   return (
      <View style={tw`bg-primary-100 p-4 rounded-lg flex-row items-center justify-between mt-4`}>
         <TextInput
            style={tw`flex-1 bg-white p-3 rounded-md text-base text-gray-800 mr-3`}
            placeholder="Join the discussion ..."
            placeholderTextColor={tw.color("gray-500")}
            value={comment}
            onChangeText={setComment}
            multiline
         />
         <Button
            onPress={handlePost}
            style={tw`bg-blue-600 px-6 py-3 rounded-md`}
         >
            <Text style={tw`text-white font-bold text-base`}>Post</Text>
         </Button>
      </View>
   );
};