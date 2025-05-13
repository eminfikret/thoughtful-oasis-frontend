import { TopNavbar } from "@/components/TopNavbar";
import { SafeAreaView } from "react-native";
import {useNavigation} from "expo-router";
import {useSelector} from "react-redux";
import {RootState} from "@/redux/store";

export default function Index() {
   const token = useSelector((state:RootState) => state.auth.token);
   console.log(token);

   return (
      <SafeAreaView className="flex flex-1 bg-primary-100">
         <TopNavbar
            showCreatePostIcon={true}
            showSearchIcon={true}
            topLeftItem="cross" />
      </SafeAreaView>
   );
}