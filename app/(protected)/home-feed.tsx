import {
   SafeAreaView,
   View
} from "react-native";
import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import tw from "@/utility/tw";
import { HomefeedPostList } from "@/components/Post/Homefeed/HomefeedPostList";
import { PostId } from "@/schemas/postSchema";
import { router } from "expo-router";
import { AppRoute } from "@/constants/routes";
import { useAuthUser } from "@/hooks/auth/useAuthUser";

export default function Index() {
   const authUser = useAuthUser();
   if (!authUser) return null;



   return (
      <SafeAreaView style={tw`flex flex-1 bg-primary-100`}>
         <TopNavbar
            topLeftItem="logo"
            showCreateIcon={true}
            showSearchIcon={true}
         />
         <View style={tw`flex-1 px-2`}>
            <HomefeedPostList
               onBookmark={() => { console.warn("Bookmark not implemented yet"); }}
               onShare={() => { console.warn("Share not implemented yet"); }}
               onView={(id: PostId) => {
                  router.push(AppRoute.Post(id));
               }}
               onBlurb={
                  () => {}//TODO: Implement blurb functionality
               }
               onEdit={(id: PostId) => {
                  router.push(AppRoute.EditPost(id));
               }}
               onComment={(id: PostId) => {
                  router.push(AppRoute.Post(id));
               }}
               user={authUser} />
         </View>
      </SafeAreaView>
   );
}
