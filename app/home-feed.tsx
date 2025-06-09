import { Text, SafeAreaView } from "react-native";
import { useState } from "react";
import { ClaimsOverlay } from "@/components/ClaimsOverlay/ClaimsOverlay";
import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import { useGetPostQuery } from "@/redux/api/postsApi";
import tw from "@/utility/tw";

export default function Index() {
   const [modalVisible, setModalVisible] = useState(true);
   const { data, isSuccess, isError, isLoading } = useGetPostQuery(1);

   if (isLoading) {
      return <Text>Loading. . .</Text>;
   }
   if (isError) {
      return <Text>Error</Text>;
   }
   if (isSuccess) {
      return (
         <SafeAreaView style={tw`flex flex-1 bg-primary-100`}>
            <TopNavbar
               topLeftItem="logo"
               showCreatePostIcon={true}
               showSearchIcon={true}
            />
            <ClaimsOverlay
               visible={modalVisible}
               onClose={() => setModalVisible(false)}
               data={data.claims}
               title="Claims:"
            />
         </SafeAreaView>
      );
   }
}