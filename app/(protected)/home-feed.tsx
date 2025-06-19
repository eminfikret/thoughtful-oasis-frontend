import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import tw from "@/utility/tw";
import { router } from "expo-router";
import { AppRoute } from "@/constants/routes";
import { useAuthUser } from "@/hooks/auth/useAuthUser";
import {useEffect, useState} from "react";
import { ClaimsModal } from "@/components/ClaimsModal/ClaimsModal";
import { ArrayOfClaimWithAnalyzedFactCheck } from "@/schemas/claimSchema";
import { useGetHomeFeedPostsQuery } from "@/redux/api/postsApi";
import {PostCardList} from "@/components/Post/Card/List/PostCardList";

export default function Index() {
   const authUser = useAuthUser();
   
   const [claimsModalVisible, setClaimsModalVisible] = useState<boolean>(false);
   const [currentClaims, setCurrentClaims] = useState<ArrayOfClaimWithAnalyzedFactCheck | undefined>(undefined);

   const {
      data: postsData,
      isLoading: arePostsLoading,
      refetch: refetchPosts
   } = useGetHomeFeedPostsQuery();

   useEffect(() => {
      const interval = setInterval(() => {
         refetchPosts();
      }, 10000);
      return () => clearInterval(interval);
   }, [refetchPosts]);

   const handleBlurbClick = (claims: ArrayOfClaimWithAnalyzedFactCheck | undefined) => {
      setCurrentClaims(claims);
      setClaimsModalVisible(true);
   };

   if (!authUser) return null;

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
            <PostCardList
               posts={postsData?.results ?? []}
               arePostsLoading={arePostsLoading}
               authUser={authUser}
               refetchPosts={refetchPosts}
               onView={(id) => router.push(AppRoute.Post(id))}
               onComment={(id) => router.push(AppRoute.Post(id))}
               onEdit={(id) => router.push(AppRoute.EditPost(id))}
               onBookmark={() => {}}
               onShare={() => {}}
               onBlurb={handleBlurbClick}
            />
         </View>
      </SafeAreaView>
   );
}
