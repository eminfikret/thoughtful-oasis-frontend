import React, { useRef, useState } from "react";
import { Text, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import { CommentInputBar } from "@/components/CommentInput/CommentInputBar/CommentInputBar";
import { CommentInputOverlay } from "@/components/CommentInput/CommentInputOverlay/CommentInputOverlay";
import { useGetPostQuery } from "@/redux/api/postsApi";
import { DetectedClaim, DetectedClaimRef, toVerdict } from "@/components/DetectedClaim/DetectedClaim";
import { useLocalSearchParams, useRouter } from "expo-router";
import { normalize } from "@/utility/normalize";
import {Post} from "@/schemas/postSchema";
import { PostNotFound } from "@/components/NotFound/PostNotFound";
import tw from "@/utility/tw";
import { FactStatus } from "@/schemas/factCheckSchema";
import {PostMenuModal} from "@/components/Post/Menu/PostMenuModal";
import {useUser} from "@/hooks/user/useUser";

type ParsedContent =
   | { text: string }
   | { link: { id: number; text: string, verdict: FactStatus } };

const findMatchInContent = (content: string, normalizedClaim: string): { start: number; end: number } | null => {
   for (let i = 0; i < content.length; i++) {
      for (let len = 1; len <= content.length - i; len++) {
         const slice = content.slice(i, i + len);
         if (normalize(slice) === normalizedClaim) {
            return { start: i + 1, end: i + len }; // start + 1, because usually the extracted claims are full sentences, and those start with a space
         }
      }
   }
   return null;
};

const buildRenderableContent = (post: Post): ParsedContent[] => {
   const matches: {
      start: number
      end: number
      id: number
      text: string
      verdict: FactStatus
   }[] = [];
   const content = post.content;

   // where does each claim appear (first time)
   for (const current of post.claims) {
      const { id, extractedClaim } = current.claim;
      const verdict = current.factCheck.verdict; 
      const normalizedClaim = normalize(extractedClaim);

      const match = findMatchInContent(content, normalizedClaim);
      if (match) {
         matches.push({
            ...match,
            id,
            text: content.slice(match.start, match.end),
            verdict
         });
      } else {
         // This shouldn't technically happen...
         console.warn(`Could not locate match for claim "${extractedClaim}"`);
      }
   }

   // sort matches by appearance in text (to preserve order)
   matches.sort((a, b) => a.start - b.start);

   // the interleaved output
   const segments: ParsedContent[] = [];
   let cursor = 0;

   for (const match of matches) {
      if (cursor < match.start) {
         segments.push({ text: content.slice(cursor, match.start) });
      }
      segments.push({ link: { id: match.id, text: match.text, verdict: match.verdict } });
      cursor = match.end;
   }

   // push remaining text, taking into account position
   if (cursor < content.length) {
      segments.push({ text: content.slice(cursor) });
   }

   return segments;
};

export default function Index() {
   const { id } = useLocalSearchParams();
   const postId: number = typeof id === "string" ? parseInt(id, 10) : NaN;

   const user = useUser();
   const [menuVisible, setMenuVisible] = useState(false);

   // Comment field state
   const [overlayVisible, setOverlayVisible] = useState(false);
   const [commentText, setCommentText] = useState("");

   // Refs to control scroll position
   const scrollRef = useRef<ScrollView>(null); // one for the scroll block itself
   const blockRefs = useRef<Record<string, DetectedClaimRef | null | null>>({}); // another for the claims blocks

   const router = useRouter();

   const { data, isError, isLoading } = useGetPostQuery(postId, {
      skip: isNaN(postId),
   });

   if (typeof id !== "string" || isNaN(postId)) {
      return <PostNotFound id={id} />;
   }

   if (isError && !isLoading) {
      return <PostNotFound id={id} />;
   }

   if (isLoading || !data) {
      return <Text>Loading...</Text>;
   }

   const post = data;

   const scrollToId = (id: number) => {
      const target = blockRefs.current[id];
      if (target && scrollRef.current) {
         target.measure((_x, _y, _w, _h, _px, pageY) => {
            scrollRef.current?.scrollTo({ y: pageY - 150, animated: true });
            target.animateHighlight();
         });
      }
   };

   const segments = buildRenderableContent(post);
   const postDate: Date = new Date(post.createdAt);

   return (
      <SafeAreaView style={tw`flex-1 bg-primary-100`}>
         <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={tw`flex-1`}
         >
            {/* -------------- Navbar */}
            <TopNavbar
               topLeftItem={"back"}
               showSearchIcon={true}
               showMoreIcon={true}
               onPressMore={() => setMenuVisible(true)}
            />
            <PostMenuModal
               isVisible={menuVisible}
               post={post}
               user={user}
               onClose={() => setMenuVisible(false)}
               onEdit={() => {
                  setMenuVisible(false);
                  router.replace({
                     pathname: "/post/edit/[id]",
                     params: {id: post.id}
                  });
               }}
               onShare={() => {}}
            />

            <ScrollView ref={scrollRef} contentContainerStyle={tw`p-4`}>
               {/* ----------- Title */}
               <Text
                  style={tw`font-vegur-bold text-3xl`}
               >{post.title}</Text>

               {/* ----------- Posted on & Author */}
               <View style={tw`flex-row`} >
                  <Text
                     style={tw`font-vegur-light text-base`}
                  >
                     <Text
                        style={tw`font-vegur-medium`}
                     >
                        Posted on
                     </Text>
                     <Text
                        style={tw`font-vegur-bold text-secondary-200`}
                        onPress={() => {
                           router.push(`/channel/${post.channel.id}`);
                        }}
                     > !{post.channel.name}</Text>
                     <Text
                        style={tw`font-vegur-medium`}
                     > by
                     </Text>
                     <Text
                        style={tw`font-vegur-bold text-secondary-200`}
                        onPress={() => {
                           // TODO: lead to other user profiles
                           // router.push(`/profile/${post.author.id}`)
                        }}
                     > @{post.author.username}</Text>
                  </Text>
               </View>

               {/* ----------- Date */}
               <Text
                  style={tw`font-vegur-light text-xs mb-5`}
               >{postDate.getDay()}/{postDate.getMonth()}/{postDate.getFullYear()}</Text>

               {/* ----------- Post content */}
               <Text style={tw`flex-row flex-wrap`}>
                  {segments.map((item, index) => {
                     if ("text" in item) {
                        return <Text key={index}>{item.text}</Text>;
                     }
                     if ("link" in item) {
                        return (
                           <Text
                              key={index}
                              style={tw.style(
                                 "underline",
                                 item.link.verdict === "supported" ? "text-truthy" : "",
                                 item.link.verdict === "contradicted" ? "text-falsey" : "",
                                 item.link.verdict === "not_found" ? "text-gray-500" : ""
                              )}
                              onPress={() => scrollToId(item.link.id)}
                           >
                              {item.link.text}
                           </Text>
                        );
                     }
                     return null;
                  })}
               </Text>

               {/* ----------- Detected claims block */}
               {/* ----------- Divider and text */}
               <View style={tw`mt-10 w-full h-[0.3rem] bg-secondary-100`} />
               <View style={tw`text-blue-500 underline mb-4`} />

               {/* ----------- Claims */}
               {post.claims.map((item, index) => {
                  const { factCheck } = item;
                  return (
                     <DetectedClaim
                        key={index}
                        ref={(ref) => void (blockRefs.current[factCheck.id] = ref)}
                        enumeration={index + 1}
                        verdict={toVerdict(factCheck.verdict)}
                        summary={factCheck.summary}
                        sources={factCheck.sources}
                     />
                  );
               })}
            </ScrollView>

            <CommentInputBar
               value={commentText}
               onPress={() => setOverlayVisible(true)}
            />

            <View style={tw`flex-1`}>
               <CommentInputOverlay
                  visible={overlayVisible}
                  value={commentText}
                  onChange={setCommentText}
                  onDismiss={() => setOverlayVisible(false)}
                  onSubmit={(text) => console.log(text)}
               />
            </View>
         </KeyboardAvoidingView>
      </SafeAreaView>
   );
}
