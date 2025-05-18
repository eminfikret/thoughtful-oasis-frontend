import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import {SafeAreaView, Text} from "react-native";
import {useSelector} from "react-redux";
import {RootState} from "@/redux/store";

export default function Index() {
   const token = useSelector((state:RootState) => state.auth.token);

   return (
      <SafeAreaView className="flex flex-1 bg-primary-100">
         <TopNavbar
            showCreatePostIcon={true}
            showSearchIcon={true}
            topLeftItem="cross" />
         <Text>${token}</Text>
      </SafeAreaView>

   );
}