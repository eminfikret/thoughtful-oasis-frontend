import React, {FC} from "react";
import tw from "@/utility/tw";
import ReplyIcon from "@/assets/icons/ReplyIcon";
import { Button} from "@/components/Button/Button";
import {Text, View} from "react-native";

interface ReplyButtonProps {
   onClick: () => void;
}

const ReplyButton: FC<ReplyButtonProps> = ({ onClick }) => {
   return (
      <Button variant={"secondary"} size={"medium"} style={tw`w-20 h-9 bg-transparent`} onPress={onClick}>
         <View style={tw`flex-row items-center space-x-4`}>
            <Text style={tw`font-vegur-bold text-lg text-secondary-200`}>Reply</Text>
            <ReplyIcon style= {tw`ml-2`} fill={tw.color("text-secondary-200")} />
         </View>
      </Button>
   );
};

export default ReplyButton;
