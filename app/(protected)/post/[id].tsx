import React, { useEffect, useRef, useState } from "react";
import {
   Text,
   SafeAreaView,
   KeyboardAvoidingView,
   Platform,
   ScrollView,
   View,
   TouchableOpacity,
   RefreshControl,
   ActivityIndicator
} from "react-native";
import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import { useGetPostQuery } from "@/redux/api/postsApi";
import { DetectedClaim, DetectedClaimRef, toVerdict } from "@/components/DetectedClaim/DetectedClaim";
import { router, useLocalSearchParams } from "expo-router";
import { normalize } from "@/utility/normalize";
import { Post } from "@/schemas/postSchema";
import { PostNotFound } from "@/components/NotFound/PostNotFound";
import tw from "@/utility/tw";
import { FactStatus } from "@/schemas/factCheckSchema";
import { PostMenuModal } from "@/components/Post/Menu/PostMenuModal";
import CommentSection from "@/components/Thread/ThreadCommentSection";
import ArrowDownIcon from "@/assets/icons/ArrowDownIcon";
import DotsIcon from "@/assets/icons/DotsIcon";
import { PostCardStatus } from "@/components/Post/Card/Status/PostCardStatus";
import { useCreateCommentMutation, useGetCommentsQuery, useReplyToCommentMutation } from "@/redux/api/commentsApi";
import { Comment } from "@/schemas/commentSchema";
import { CommentInputBar } from "@/components/CommentInput/CommentInputBar/CommentInputBar";
import { CommentInputOverlay } from "@/components/CommentInput/CommentInputOverlay/CommentInputOverlay";
import { AppRoute } from "@/constants/routes";
import { useAuthUser } from "@/hooks/auth/useAuthUser";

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

   const authUser = useAuthUser();

   const [menuVisible, setMenuVisible] = useState(false);

   const [isOverlayVisible, setOverlayVisible] = useState(false);
   const [commentText, setCommentText] = useState("");
   const [showClaimsTab, setShowClaimsTab] = useState(true);
   const [showCommentsTab, setShowCommentsTab] = useState(false);
   const [replyingToId, setReplyingToId] = useState<number | null>(null);


   // Refs to control scroll position
   const scrollRef = useRef<ScrollView>(null); // one for the scroll block itself
   const blockRefs = useRef<Record<string, DetectedClaimRef | null>>({}); // another for the claims blocks

   const [refreshing, setRefreshing] = useState(false);
   const { data: postData, isError, isLoading, refetch: refetchPost } = useGetPostQuery(postId, {
      skip: isNaN(postId),
   });

   const { data: commentsData, isLoading: commentsLoading, refetch: refetchComments } = useGetCommentsQuery(postId);

   const [comments, setComments] = useState<Comment[]>([]);

   useEffect(() => {
      if (commentsData) {
         setComments(commentsData);
      }
   }, [commentsData]);

   const [contentLoading, setContentLoading] = useState(false);

   const [handleReply] = useReplyToCommentMutation();
   const [handleCreate] = useCreateCommentMutation();

   const onPostCommentOrReply = async (text: string, parentId: number | null) => {
      setContentLoading(true);
      try {
         if (parentId !== null) {
            await handleReply({ parentCommentId: parentId, content: text });
         } else {
            await handleCreate({ postId: postId, content: text });
         }
         setCommentText("");
         setOverlayVisible(false);
         setReplyingToId(null);
         onRefresh();
      } finally {
         setContentLoading(false);
      }
   };

   const postComment = async (text: string) => {
      await onPostCommentOrReply(text, replyingToId);
   };


   if (contentLoading || commentsLoading || isLoading) {
      return (
         <View style={tw`flex-1 justify-center items-center`}>
            <ActivityIndicator size="large" color="#000" />
         </View>
      );
   }

   const onRefresh = async () => {
      setRefreshing(true);
      try {
         await Promise.all([
            refetchPost(),
            refetchComments()
         ]);
      } finally {
         setRefreshing(false);
      }
   };

   if (typeof id !== "string" || isNaN(postId)) {
      return <PostNotFound id={id} />;
   }

   if (isError && !isLoading) {
      return <PostNotFound id={id} />;
   }

   if (isLoading || !postData) {
      return <Text>Loading...</Text>;
   }

   const post = postData;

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

   const returnStatus = (): "supported" | "contradicted" | "not_found" | undefined => {
      if (!post.claims || post.claims.length === 0) {
         return "not_found";
      }
      const statusCount: Record<"supported" | "contradicted" | "not_found", number> = {
         supported: 0,
         contradicted: 0,
         not_found: 0,
      };

      post.claims.forEach(claim => {
         const verdict = claim.factCheck.verdict as "supported" | "contradicted" | "not_found";
         if (statusCount[verdict] !== undefined) {
            statusCount[verdict]++;
         }
      });

      const sorted = Object.entries(statusCount).sort((a, b) => b[1] - a[1]);
      return sorted[0][1] > 0 ? (sorted[0][0] as "supported" | "contradicted" | "not_found") : "not_found";
   };

   if (!authUser) return null;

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
               user={authUser}
               onClose={() => setMenuVisible(false)}
               onEdit={() => {
                  setMenuVisible(false);
                  router.replace(AppRoute.EditPost(post.id));
               }}
               onDelete={() => {
               }}
               onShare={() => {
               }}
            />

            <ScrollView
               ref={scrollRef}
               contentContainerStyle={tw`p-4`}
               showsVerticalScrollIndicator={false}
               refreshControl={
                  <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
               }
            >
               {/* ----------- Title */}
               <Text
                  style={tw`font-vegur-bold text-3xl`}
               >{post.title}</Text>

               {/* ----------- Posted on & Author */}
               <View style={tw`flex-row`}>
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
                           router.push(AppRoute.Channel(post.channel.id));
                        }}
                     > !{post.channel.name}</Text>
                     <Text
                        style={tw`font-vegur-medium`}
                     > by
                     </Text>
                     <Text
                        style={tw`font-vegur-bold text-secondary-200`}
                        onPress={() => {
                           router.push(AppRoute.User(post.author.id));
                        }}
                     > @{post.author.username}</Text>
                  </Text>
               </View>

               {/* ----------- Date */}
               <Text
                  style={tw`font-vegur-light text-xs mb-3`}
               >{postDate.getDay()}/{postDate.getMonth()}/{postDate.getFullYear()}</Text>

               {/* ----------- Post content */}
               <Text style={tw`flex-row flex-wrap mb-3`}>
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

               <PostCardStatus
                  disableView={true}
                  status={returnStatus()}
               />

               {/* ----------- Expandable Tabs for Claims and Comments */}
               {post.claims && post.claims.length > 0 && (
                  <View style={tw`mt-1 w-full mb-1 mt-3`}>
                     <View style={tw`mb-2`}>
                        <TouchableOpacity
                           style={tw`flex-row items-center bg-secondary-300 p-3 rounded-lg`}
                           onPress={() => setShowClaimsTab((prev) => !prev)}
                           activeOpacity={0.7}
                        >
                           <Text style={tw`text-2xl font-vegur-bold text-primary-200`}>Claims </Text>
                           {showClaimsTab ? (
                              <ArrowDownIcon style={tw`ml-2`} fill={tw.color("text-primary-200")} />
                           ) : (
                              <DotsIcon style={tw`ml-2`} fill={tw.color("text-primary-200")} />
                           )}
                        </TouchableOpacity>
                     </View>
                  </View>
               )}

               {showClaimsTab && post.claims.map((item, index) => {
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

               <View style={tw` w-full mb-4 mt-1`}>
                  <View style={tw`mb-2`}>
                     <TouchableOpacity
                        style={tw`flex-row items-center bg-secondary-300 p-3 rounded-lg`}
                        onPress={() => setShowCommentsTab((prev) => !prev)}
                        activeOpacity={0.7}
                     >
                        <Text style={tw`text-2xl font-vegur-bold text-primary-200`}>Comments </Text>
                        {showCommentsTab ? <ArrowDownIcon style={tw`ml-2`} fill={tw.color("text-primary-200")} /> :
                           <DotsIcon style={tw`ml-2`} fill={tw.color("text-primary-200")} />}
                     </TouchableOpacity>
                  </View>
               </View>

               {showCommentsTab && (
                  <CommentSection
                     id={postId}
                     setOverlayVisible={setOverlayVisible}
                     setReplyingToId={setReplyingToId}
                     comments={comments}
                     onAuthorClick={(authorId: number) => {
                        router.push(AppRoute.User(authorId));
                     }}
                  />
               )}
            </ScrollView>
            {showCommentsTab && (
               <>
                  <CommentInputBar
                     value={commentText}
                     onPress={() => setOverlayVisible(true)}
                     placeholder={replyingToId ? `Replying to comment ${replyingToId}...` : "Join the discussion..."}
                  />
                  <CommentInputOverlay
                     visible={isOverlayVisible}
                     value={commentText}
                     onChange={setCommentText}
                     onDismiss={() => {
                        setOverlayVisible(false);
                        setReplyingToId(null);
                        setCommentText("");
                     }}
                     onSubmit={() => postComment(commentText)}
                  />
               </>
            )}
         </KeyboardAvoidingView>
      </SafeAreaView>
   );
}
