import { View, SafeAreaView, Text } from "react-native";
import tw from "@/utility/tw";
import ArrowLeftIcon from "@/assets/icons/ArrowLeftIcon";
import { ProfileHeader } from "@/components/User/Profile/ProfileHeader";
import {router} from "expo-router";
import React, {useState} from "react";
import { Button } from "@/components/Button/Button";
import {useUser} from "@/hooks/user/useUser";
import {PostCardList} from "@/components/Post/PostCardList";
import {Post, postSchema} from "@/schemas/postSchema";
import z3 from "zod";

export default function ProfileScreen() {
   const user = useUser();

   const MOCK_POSTS = [
      {
         id: 1,
         status: "supported",
         content: "Mitochondrial DNA (mtDNA) analysis is particularly useful in forensic cases involving degraded biological samples or when only hair shafts or bones are available, because mtDNA is more abundant in cells than nuclear DNA.Mitochondrial DNA (mtDNA) analysis is particularly useful in forensic cases involving degraded biological samples or when only hair shafts or bones are available, because mtDNA is more abundant in cells than nuclear DNA.",
         author: "johndoe",
         topic: "!Forensics",
         date: "2025-05-12T18:15:56.033666Z",
         agrees: 12,
         disagrees: 1,
         vote: "agree"
      },
      {
         id: 2,
         status: "contradicted",
         content: "Mitochondrial DNA (mtDNA) analysis is particularly useful in forensic cases involving degraded biological samples or when only hair shafts or bones are available, because mtDNA is more abundant in cells than nuclear DNA.Mitochondrial DNA (mtDNA) analysis is particularly useful in forensic cases involving degraded biological samples or when only hair shafts or bones are available, because mtDNA is more abundant in cells than nuclear DNA.",
         author: "janedoe",
         topic: "!Biology",
         date: "2025-05-12T18:15:56.033666Z",
         agrees: 1,
         disagrees: -4,
         vote: "disagree"
      },
      {
         id: 3,
         status: "not_found",
         content: "Mitochondrial DNA (mtDNA) analysis is particularly useful in forensic cases involving degraded biological samples or when only hair shafts or bones are available, because mtDNA is more abundant in cells than nuclear DNA.Mitochondrial DNA (mtDNA) analysis is particularly useful in forensic cases involving degraded biological samples or when only hair shafts or bones are available, because mtDNA is more abundant in cells than nuclear DNA.",
         author: "bobsmith",
         topic: "!History",
         date: "2025-05-12T18:15:56.033666Z",
         agrees: 12,
         disagrees: -10,
         vote: "agree"
      },
   ];
   const typedMockPosts: Post[] = z3.array(postSchema).parse(MOCK_POSTS);


   const [selectedTab, setSelectedTab] = useState<"posts" | "comments">("posts");

   return (
      <SafeAreaView style={tw`flex flex-1 bg-[#F2EFE7]`}>
         <View style={tw`bg-[#D9D9D9]`}>
            <View style={tw`flex flex-col gap-4 p-4`}>
               <View style={tw`flex flex-row items-center justify-between`}>
                  <Button style={tw`bg-transparent p-0`} onPress={() => router.back()}>
                     <ArrowLeftIcon
                        width={43}
                        height={34}
                        fill={tw.color("bg-secondary-300")} />
                  </Button>
               </View>

               <ProfileHeader
                  name={user.firstName + " " + user.lastName}
                  username={"@" + user.username}
                  bio={user.profile.bio}
                  avatarUri={user.profile.profilePicture}
               />
            </View>
         </View>

         <View style={tw`items-center`}>
            <View style={tw`w-36 h-1 bg-secondary-200`} />
         </View>

         <View style={tw`flex-row items-center justify-between p-4`}>
            <View style={tw`flex-row items-center justify-center rounded-full`}>
               <Button
                  variant="secondary"
                  size="small"
                  onPress={() => setSelectedTab("posts")}
                  style={tw.style(
                     "rounded-r-none rounded-l-full",
                     selectedTab === "posts" ? "bg-primary-300" : "bg-primary-200"
                  )}
               >
                  <Text style={tw`font-vegur-medium text-lg text-secondary-300`}>Posts</Text>
               </Button>
               <Button
                  variant="secondary"
                  size="small"
                  onPress={() => setSelectedTab("comments")}
                  style={tw.style(
                     "rounded-l-none rounded-r-full",
                     selectedTab === "comments" ? "bg-primary-300" : "bg-primary-200"
                  )}
               >
                  <Text style={tw`font-vegur-medium text-lg text-secondary-300`}>Comments</Text>
               </Button>
            </View>

            <Button
               variant={"secondary"}
               size={"small"}
            >
               <Text style={tw`font-vegur-medium text-lg text-primary-100`}>New Post</Text>
            </Button>
         </View>

         <View style={tw`flex-1 px-4`}>
            {selectedTab === "posts" ?
               (
                  <PostCardList
                     posts={typedMockPosts}
                     onView={() => {}}
                  />
               ) :
               <Text>
                  Comments are not yet implemented.
               </Text>
            }
         </View>
      </SafeAreaView>
   );
};
