import { View, SafeAreaView, Text } from "react-native";
import tw from "@/utility/tw";
import ArrowLeftIcon from "@/assets/icons/ArrowLeftIcon";
import { ProfileHeader } from "@/components/User/Profile/ProfileHeader";
import {router} from "expo-router";
import React from "react";
import { Button } from "@/components/Button/Button";

export default function ProfileScreen() {
   const [selectedTab, setSelectedTab] = React.useState<"posts" | "comments">("posts");

   return (
      <SafeAreaView style={tw`flex flex-1 bg-[#F2EFE7]`}>
         <View style={tw`bg-[#D9D9D9]`}>
            <View style={tw`flex flex-col gap-4 p-4`}>
               <View style={tw`flex flex-row items-center justify-between`}>
                  <Button
                     onPress={() => router.back()}
                     style={tw`p-0 bg-none shadow-none`}
                  >
                     <ArrowLeftIcon
                        width={43}
                        height={34}
                        fill={tw.color("color-secondary-300")} />
                  </Button>
               </View>

               <ProfileHeader
                  name={"John Doe"}
                  username={"@johndoe"}
                  bio={"Researcher at Hogeschool Saxion"} />
            </View>
         </View>

         <View style={tw`items-center`}>
            <View style={tw`w-36 h-1 bg-secondary-200`} />
         </View>

         <View style={tw`flex-row items-center justify-between p-4`}>
            <View style={tw`flex-row items-center justify-center rounded-full`}>
               <Button
                  variant="secondary"
                  size="medium"
                  onPress={() => setSelectedTab("posts")}
                  style={tw.style(
                     "rounded-r-none rounded-l-full",
                     selectedTab === "posts" ? "bg-primary-300" : "bg-primary-200"
                  )}
               >
                  <Text style={tw`text-secondary-300 font-medium`}>Posts</Text>
               </Button>
               <Button
                  variant="secondary"
                  size="medium"
                  onPress={() => setSelectedTab("comments")}
                  style={tw.style(
                     "rounded-l-none rounded-r-full",
                     selectedTab === "comments" ? "bg-primary-300" : "bg-primary-200"
                  )}
               >
                  <Text style={tw`text-secondary-300 font-medium`}>Comments</Text>
               </Button>
            </View>

            <Button
               variant={"secondary"}
               size={"small"}
            >
               <Text style={tw`text-base font-medium text-primary-100`}>New Post</Text>
            </Button>
         </View>

         <View style={tw`flex-1 px-4`}>
            {selectedTab === "posts" ?
               <Text>
                    Posts
               </Text> :
               <Text>
                    Comments
               </Text>
            }
         </View>
      </SafeAreaView>
   );
};
