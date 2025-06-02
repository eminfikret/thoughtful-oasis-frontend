import { router } from "expo-router";

import React, { useState } from "react";
import {View, SafeAreaView, Text, KeyboardAvoidingView, Platform} from "react-native";
import tw from "@/utility/tw";
import ArrowLeftIcon from "@/assets/icons/ArrowLeftIcon";
import { typedMockPosts } from "@/mocks/mockPosts";
import { useUser } from "@/hooks/user/useUser";

import { PostCardList } from "@/components/Post/Card/List/PostCardList";
import { ProfileHeader } from "@/components/User/Profile/ProfileHeader";
import { Button } from "@/components/Button/Button";
import {ProfileHeader} from "@/components/User/Profile/ProfileHeader";
import {router} from "expo-router";
import React, {useState} from "react";
import {Button} from "@/components/Button/Button";
import {useUser} from "@/hooks/user/useUser";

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

   const MOCK_COMMENTS = [
      {
         id: 1,
         author: "janedoe",
         date: new Date("2025-05-05T12:00:00Z"),
         commentText: "This is a sample comment for demonstration purposes. " +
            "However, this time, the comment text is significantly longer to test how the component handles long text. " +
            "It should wrap correctly and allow users to expand it if necessary. " +
            "The goal is to ensure that the UI remains user-friendly even with lengthy comments.",
         upvotes: 1,
         downvotes: 0,
         vote: undefined,
      },
      {
         id: 2,
         author: "johndoe",
         date: new Date("2025-05-05T12:00:00Z"),
         commentText: "This is a great point! I completely agree with your perspective.",
         upvotes: 5,
         downvotes: 0,
         vote: undefined,
      },
      {
         id: 30,
         author: "alice_smith",
         date: new Date("2025-05-05T12:00:00Z"),
         commentText: "I have a different view on this. Perhaps consider X, Y, and Z?",
         upvotes: 2,
         downvotes: 1,
         vote: undefined,
      },
      {
         id: 31,
         parentId: 1,
         author: "alice_smith",
         date: new Date("2025-05-05T12:00:00Z"),
         commentText: "This comment is a reply to the first comment. ",
         upvotes: 2,
         downvotes: 1,
         vote: undefined,
      },
      {
         id: 32,
         parentId: 31,
         author: "bob_reply",
         date: new Date("2025-05-05T12:05:00Z"),
         commentText: "Indeed, I think so too! This is a grandchild comment.",
         upvotes: 1,
         downvotes: 0,
         vote: undefined,
      },
      {
         id: 33,
         parentId: 32,
         author: "charlie_reply",
         date: new Date("2025-05-05T12:10:00Z"),
         commentText: "I'm a great-grandchild! You should see a 'more replies' button for my parent.",
         upvotes: 0,
         downvotes: 0,
         vote: undefined,
      },
   ];

   const typedMockComments: FlatComment[] = z3.array(commentSchema).parse(MOCK_COMMENTS);

   const [comments, setComments] = useState(typedMockComments);

   const handleUpvote = (id: number) => {
      setComments((prev) =>
         prev.map((comment) => {
            if (comment.id !== id) return comment;
            if (comment.vote === "agree") {
               return {
                  ...comment,
                  vote: undefined,
                  upvotes: comment.upvotes - 1,
               };
            } else {
               return {
                  ...comment,
                  vote: "agree",
                  upvotes: comment.upvotes + 1,
                  downvotes:
                     comment.vote === "disagree"
                        ? comment.downvotes - 1
                        : comment.downvotes,
               };
            }
         })
      );
   };

   const handleDownvote = (id: number) => {
      setComments((prev) =>
         prev.map((comment) => {
            if (comment.id !== id) return comment;
            if (comment.vote === "disagree") {
               return {
                  ...comment,
                  vote: undefined,
                  downvotes: comment.downvotes - 1,
               };
            } else {
               return {
                  ...comment,
                  vote: "disagree",
                  downvotes: comment.downvotes + 1,
                  upvotes:
                     comment.vote === "agree"
                        ? comment.upvotes - 1
                        : comment.upvotes,
               };
            }
         })
      );
   };

   const handlePostComment = (newCommentText: string, parentId: number | null) => {
      const newComment = {
         id: Date.now() as CommentId,
         commentText: newCommentText,
         author: "new_user",
         date: new Date(),
         upvotes: 0,
         downvotes: 0,
         vote: undefined,
         parentId: parentId
      };

      setComments(prevComments => [...prevComments, commentSchema.parse(newComment)]);
   };

   const [selectedTab, setSelectedTab] = useState<"posts" | "comments">("posts");

   return (
      <SafeAreaView style={tw`flex flex-1 bg-[#F2EFE7]`}>
         <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={tw`flex-1 bg-transparent`}>

            <View style={tw` relative bg-[#D9D9D9]`}>
               <View style={tw`flex flex-col gap-4 p-4`}>
                  <View style={tw`flex flex-row items-center justify-between`}>
                     <Button style={tw`bg-transparent p-0`} onPress={() => router.back()}>
                        <ArrowLeftIcon
                           width={43}
                           height={34}
                           fill={tw.color("bg-secondary-300")}/>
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
               <View style={tw`w-36 h-1 bg-secondary-200`}/>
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

            <View style={tw`flex-1 px-2`}>
               {selectedTab === "posts" ?
                  (
                     <PostCardList
                        posts={typedMockPosts}
                        onView={() => {
                        }}
                     />
                  ) :
                  <Thread
                     comments={comments}
                     isProfileScreen={true}
                     onUpvote={handleUpvote}
                     onDownvote={handleDownvote}
                     onAuthorClick={() => {
                        console.warn("Should lead to the profile of the user who posted the comment");
                     }}
                     onAdditionalButton={() => console.warn("Should lead to the post where comment is from")}
                     onPostComment={handlePostComment}
                  />
               }
            </View>
         </KeyboardAvoidingView>
      </SafeAreaView>
   );
};
