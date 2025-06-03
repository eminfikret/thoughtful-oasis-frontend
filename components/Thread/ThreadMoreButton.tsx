import React, {FC} from "react";
import tw from "@/utility/tw";
import DotsIcon from "@/assets/icons/DotsIcon";
import { Button} from "@/components/Button/Button";
import {Text, View} from "react-native";

interface MoreButtonProps {
   onClick: () => void;
}

const MoreButton: FC<MoreButtonProps> = ({ onClick }) => {
   return (
      <Button variant={"secondary"} size={"medium"} style={tw`w-20 h-11 bg-transparent`} onPress={onClick}>
         <View style={tw`flex-row items-center`}>
            <Text style={tw`font-vegur-bold text-lg text-secondary-200`}>More</Text>
            <DotsIcon style= {tw`ml-2`} fill={tw.color("text-secondary-200")} />
         </View>
      </Button>
   );
};

export default MoreButton;
