import { FC } from "react";
import { Text, SafeAreaView, View } from "react-native";
import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import tw from "@/utility/tw";

type PostNotFoundProps = { id: string | string[] }

export const PostNotFound: FC<PostNotFoundProps> = ({ id }) => {
   return (
      <SafeAreaView style={tw`flex flex-1 bg-primary-100`}>
         <TopNavbar
            topLeftItem="back"
            showCreatePostIcon={true}
            showSearchIcon={true}
         />
         <View style={tw`flex-1 items-center justify-center`}>
            <Text >Post with id {"\"" + id + "\""} does not exist. . .</Text>
         </View>
      </SafeAreaView>
   );
};