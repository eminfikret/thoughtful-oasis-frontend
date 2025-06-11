import { SafeAreaView } from "react-native";
import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import tw from "@/utility/tw";

export default function Index() {
   return (
      <SafeAreaView style={tw`flex flex-1 bg-primary-100`}>
         <TopNavbar
            topLeftItem="logo"
            showCreatePostIcon={true}
            showSearchIcon={true}
         />
      </SafeAreaView>
   );
}
