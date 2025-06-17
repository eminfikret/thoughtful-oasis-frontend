import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import tw from "@/utility/tw";
import { HomefeedPostList } from "@/components/Post/Homefeed/HomefeedPostList";
import { PostId } from "@/schemas/postSchema";
import { router } from "expo-router";
import { AppRoute } from "@/constants/routes";
import { useAuthUser } from "@/hooks/auth/useAuthUser";
import {useState} from "react";
import {ClaimsModal} from "@/components/ClaimsModal/ClaimsModal";
import {ArrayOfClaimWithAnalyzedFactCheck, ArrayOfClaimWithFactCheck} from "@/schemas/claimSchema";

export default function Index() {
   const authUser = useAuthUser();
   const [claimsModalVisible, setClaimsModalVisible] = useState<boolean>(false);
   const [currentClaims, setCurrentClaims] = useState<ArrayOfClaimWithFactCheck |
      ArrayOfClaimWithAnalyzedFactCheck |undefined >(undefined);
   if (!authUser) return null;

   const handleBlurbClick = (claims: ArrayOfClaimWithFactCheck |
      ArrayOfClaimWithAnalyzedFactCheck | undefined) => {
      setCurrentClaims(claims);
      setClaimsModalVisible(true);
   };





   return (
      <SafeAreaView style={tw`flex flex-1 bg-primary-100`}>
         <TopNavbar
            topLeftItem="logo"
            showCreateIcon={true}
            showSearchIcon={true}
         />
         <ClaimsModal
            title="Claims:"
            visible={claimsModalVisible}
            onClose={() => {
               setClaimsModalVisible(false);
               setCurrentClaims(undefined);
            }}
            data={currentClaims}
         />
         <View style={tw`flex-1 px-2`}>
            <HomefeedPostList
               onBookmark={() => { console.warn("Bookmark not implemented yet"); }}
               onShare={() => { console.warn("Share not implemented yet"); }}
               onView={(id: PostId) => {
                  router.push(AppRoute.Post(id));
               }}
               onBlurb={
                  handleBlurbClick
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
