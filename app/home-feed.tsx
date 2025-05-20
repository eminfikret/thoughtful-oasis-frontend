import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import {SafeAreaView} from "react-native";

export default function Index() {
   return (
      <SafeAreaView className="flex flex-1 bg-primary-100">
         <TopNavbar
            showCreatePostIcon={true}
            showSearchIcon={true}
            topLeftItem="cross" />
      </SafeAreaView>
   );
}