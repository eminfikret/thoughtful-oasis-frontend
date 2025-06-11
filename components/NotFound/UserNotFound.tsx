import { FC } from "react";
import { Text, SafeAreaView, View } from "react-native";

import tw from "@/utility/tw";
import { TopNavbar } from "@/components/TopNavbar/TopNavbar";

type UserNotFoundProps = { id: string | string[] }

export const UserNotFound: FC<UserNotFoundProps> = ({ id }) => {
   return (
      <SafeAreaView style={tw`flex flex-1 bg-primary-100`}>
         <TopNavbar
            topLeftItem="back"
            showCreatePostIcon={true}
            showSearchIcon={true}
         />
         <View style={tw`flex-1 items-center justify-center`}>
            <Text>User with id {"\"" + id + "\""} does not exist. . .</Text>
         </View>
      </SafeAreaView>
   );
};