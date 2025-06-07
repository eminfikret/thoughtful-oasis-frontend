import { Text, SafeAreaView } from "react-native";
import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import tw from "@/utility/tw";
import { FC } from "react";

type PostNotFoundProps = { id: string | string[] }

export const PostNotFound: FC<PostNotFoundProps> = ({ id }) => {
   return (
      <SafeAreaView style={tw`flex flex-1 bg-primary-100`}>
         <TopNavbar
            topLeftItem="logo"
            showCreatePostIcon={true}
            showSearchIcon={true}
         />
         <Text>Post with {id}</Text>
      </SafeAreaView>
   );
};