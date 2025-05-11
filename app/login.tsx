import { TopNavbar } from "@/components/TopNavbar";
import { SafeAreaView } from "react-native";

export default function Index() {

   return (
      <SafeAreaView className="flex flex-1 bg-secondary-100">
         <TopNavbar
            showCreatePostIcon={true}
            showSearchIcon={true}
            topLeftItem="logo" />
      </SafeAreaView>
   );
}