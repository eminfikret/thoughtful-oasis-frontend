import { useEffect, useRef, useState } from "react";
import {
   Text,
   SafeAreaView,
   KeyboardAvoidingView,
   Platform,
   ScrollView,
   View,
   TouchableOpacity,
   RefreshControl,
   ActivityIndicator,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { XMLParser } from "fast-xml-parser";

import { useGetPostQuery } from "@/redux/api/postsApi";
import { useGetCommentsQuery, useCreateCommentMutation, useReplyToCommentMutation } from "@/redux/api/commentsApi";

import { Post } from "@/schemas/postSchema";
import { FactStatus } from "@/schemas/factCheckSchema";
import { Comment } from "@/schemas/commentSchema";

import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import { PostNotFound } from "@/components/NotFound/PostNotFound";
import { PostMenuModal } from "@/components/Post/Menu/PostMenuModal";
import { DetectedClaim, DetectedClaimRef, toVerdict } from "@/components/DetectedClaim/DetectedClaim";
import { PostCardStatus } from "@/components/Post/Card/Status/PostCardStatus";
import CommentSection from "@/components/Thread/ThreadCommentSection";
import { CommentInputBar } from "@/components/CommentInput/CommentInputBar/CommentInputBar";
import { CommentInputOverlay } from "@/components/CommentInput/CommentInputOverlay/CommentInputOverlay";

import { AppRoute } from "@/constants/routes";
import { useAuthUser } from "@/hooks/auth/useAuthUser";
import ArrowDownIcon from "@/assets/icons/ArrowDownIcon";
import DotsIcon from "@/assets/icons/DotsIcon";
import tw from "@/utility/tw";

// vvv Claim parsing stuff
type ParsedContent =
   | { text: string }
   | { link: { id: number; text: string; verdict: FactStatus } };

const buildRenderableContent = (postData: Post): ParsedContent[] => {
   const parser = new XMLParser({
      trimValues: false,
      ignoreAttributes: false,
      preserveOrder: true,
      attributeNamePrefix: "",
   });
   
   const parsed = parser.parse(postData.claimsXml);
   const contentRoot = parsed?.find((node: any) => "text" in node)?.text;
   if (!Array.isArray(contentRoot)) {
      console.warn("Unexpected XML structure");
      return [{ text: postData.content }];
   }

   const claimsMap = new Map<number, FactStatus>();
   for (const { claim, factCheck } of postData.claims) {
      claimsMap.set(claim.id, factCheck.verdict);
   }

   const segments: ParsedContent[] = [];
   for (const node of contentRoot) {
      if ("#text" in node) {
         segments.push({ text: node["#text"] });
      } else if ("link" in node) {
         const id: number = parseInt(node[":@"]?.id, 10);
         const text: string = node["link"][0]["#text"] ?? "";
         if (!isNaN(id) && claimsMap.has(id)) {
            segments.push({ link: { id, text, verdict: claimsMap.get(id)! } });
         } else {
            console.warn(`Link with id=${id} not found in postData.claims`);
            segments.push({ text });
         }
      }
   }
   return segments;
};
// ^^^ Claim parsing stuff

export default function Index() {
   const { id } = useLocalSearchParams();
   const postId: number = typeof id === "string" ? parseInt(id, 10) : NaN;

   const authUser = useAuthUser();

   const [segments, setSegments] = useState<ParsedContent[] | null>(null);
   const [parsing, setParsing] = useState(false);
   const [menuVisible, setMenuVisible] = useState(false);
   const [isOverlayVisible, setOverlayVisible] = useState(false);
   const [commentText, setCommentText] = useState("");
   const [showClaimsTab, setShowClaimsTab] = useState(true);
   const [showCommentsTab, setShowCommentsTab] = useState(false);
   const [replyingToId, setReplyingToId] = useState<number | null>(null);
   const [refreshing, setRefreshing] = useState(false);
   const [comments, setComments] = useState<Comment[]>([]);
   const [contentLoading, setContentLoading] = useState(false);

   const scrollRef = useRef<ScrollView>(null); // one for the scroll block itself
   const blockRefs = useRef<Record<string, DetectedClaimRef | null>>({}); // another for the claims blocks

   const { data: postData, isError, isLoading: postLoading, refetch: refetchPost } = useGetPostQuery(postId, { skip: isNaN(postId) });
   const { data: commentsData, isLoading: commentsLoading, refetch: refetchComments } = useGetCommentsQuery(postId);
   const [handleReply] = useReplyToCommentMutation();
   const [handleCreate] = useCreateCommentMutation();

   useEffect(() => {
      if (commentsData) {
         setComments(commentsData);
      }
   }, [commentsData]);

   useEffect(() => {
      if (postData) {
         setParsing(true);
         setTimeout(() => { // to make a separate thread for it
            setSegments(buildRenderableContent(postData));
            setParsing(false);
         }, 0);
      }
   }, [postData]);

   const onPostCommentOrReply = async (text: string, parentId: number | null) => {
      setContentLoading(true);
      try {
         if (parentId !== null)
            await handleReply({ parentCommentId: parentId, content: text });
         else
            await handleCreate({ postId: postId, content: text });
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

   const returnStatus = (): "supported" | "contradicted" | "not_found" | undefined => {
      if (!postData?.claims || postData.claims.length === 0) {
         return "not_found";
      }
      const statusCount: Record<"supported" | "contradicted" | "not_found", number> = {
         supported: 0,
         contradicted: 0,
         not_found: 0,
      };

      postData.claims.forEach(claim => {
         const verdict = claim.factCheck.verdict as "supported" | "contradicted" | "not_found";
         if (statusCount[verdict] !== undefined) {
            statusCount[verdict]++;
         }
      });

      const sorted = Object.entries(statusCount).sort((a, b) => b[1] - a[1]);
      return sorted[0][1] > 0 ? (sorted[0][0] as "supported" | "contradicted" | "not_found") : "not_found";
   };

   const scrollToId = (id: number) => {
      setShowClaimsTab(true);
      const target = blockRefs.current[id];
      if (target && scrollRef.current) {
         target.measure((_x, _y, _w, _h, _px, pageY) => {
            scrollRef.current?.scrollTo({ y: pageY - 150, animated: true });
            target.animateHighlight();
         });
      }
   };

   if (contentLoading || postLoading) {
      return (
         <View style={tw`flex-1 justify-center items-center`}>
            <ActivityIndicator size="large" color="#000" />
         </View>
      );
   }

   if (typeof id !== "string" || isNaN(postId) || isError || !postData) {
      return <PostNotFound id={id} />;
   }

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
               post={postData}
               user={authUser}
               onClose={() => setMenuVisible(false)}
               onEdit={() => {
                  setMenuVisible(false);
                  router.replace(AppRoute.EditPost(postData.id));
               }}
               onDelete={() => { }}
               onShare={() => { }}
            />

            <ScrollView
               ref={scrollRef}
               contentContainerStyle={tw`p-4`}
               showsVerticalScrollIndicator={false}
               refreshControl={
                  <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
               }
            >
               {!postLoading ?
                  <>
                     {/* ----------- Title */}
                     <Text
                        style={tw`font-vegur-bold text-3xl`}
                     >{postData.title}</Text>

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
                                 router.push(AppRoute.Channel(postData.channel.id));
                              }}
                           > !{postData.channel.name}</Text>
                           <Text
                              style={tw`font-vegur-medium`}
                           > by
                           </Text>
                           <Text
                              style={tw`font-vegur-bold text-secondary-200`}
                              onPress={() => {
                                 router.push(AppRoute.User(postData.author.id));
                              }}
                           > @{postData.author.username}</Text>
                        </Text>
                     </View>

                     {/* ----------- Date */}
                     <Text
                        style={tw`font-vegur-light text-xs mb-3`}
                     >{new Date(postData.createdAt).toDateString()}</Text>

                     {/* ----------- Post content */}
                     {parsing &&
                        <Text style={tw`text-xs italic text-gray-500`}> Highlighting claims...</Text>
                     }

                     <Text style={tw`flex-row flex-wrap mb-3`}>
                        {segments
                           ? segments.map((item, index) =>
                              "text" in item ? (
                                 <Text key={index}>{item.text}</Text>
                              ) : (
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
                              )
                           )
                           : <Text>{postData.content}</Text>
                        }
                     </Text>
                  </>
                  : <ActivityIndicator size="large" color="#000" />
               }

               <PostCardStatus
                  disableView={true}
                  status={returnStatus()}
               />

               {/* ----------- Expandable Tabs for Claims and Comments */}
               {postData.claims && postData.claims.length > 0 && (
                  <View style={tw`w-full mb-1 mt-3`}>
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

               {showClaimsTab && postData.claims.map((item, index) => {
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

               {
                  showCommentsTab && (
                     commentsLoading ? (
                        <ActivityIndicator size="large" color="#000" style={tw`mt-4`} />
                     ) : (
                        <CommentSection
                           id={postId}
                           setOverlayVisible={setOverlayVisible}
                           setReplyingToId={setReplyingToId}
                           comments={comments}
                           onAuthorClick={(authorId: number) => {
                              router.push(AppRoute.User(authorId));
                           }}
                        />
                     )
                  )
               }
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
