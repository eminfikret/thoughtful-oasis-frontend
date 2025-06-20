import {
   useCallback,
   useEffect,
   useState
} from "react";
import {
   Text,
   KeyboardAvoidingView,
   Platform,
   ScrollView,
   View,
   RefreshControl,
   ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {useLocalSearchParams, router, useFocusEffect} from "expo-router";
import { XMLParser } from "fast-xml-parser";

import {useDeletePostMutation, useGetPostQuery} from "@/redux/api/postsApi";
import {
   useGetCommentsQuery,
   useCreateCommentMutation,
   useReplyToCommentMutation
} from "@/redux/api/commentsApi";

import { Post } from "@/schemas/postSchema";
import { FactStatus } from "@/schemas/factCheckSchema";
import { Comment } from "@/schemas/commentSchema";

import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import { PostNotFound } from "@/components/NotFound/PostNotFound";
import { PostMenuModal } from "@/components/Post/Menu/PostMenuModal";
import CommentSection from "@/components/Thread/ThreadCommentSection";
import { CommentInputBar } from "@/components/CommentInput/CommentInputBar/CommentInputBar";
import { CommentInputOverlay } from "@/components/CommentInput/CommentInputOverlay/CommentInputOverlay";

import { AppRoute } from "@/constants/routes";
import { useAuthUser } from "@/hooks/auth/useAuthUser";
import tw from "@/utility/tw";
import {FactCheckBlurb} from "@/components/FactCheckBlurb/FactCheckBlurb";
import { ArrayOfClaimWithAnalyzedFactCheck } from "@/schemas/claimSchema";
import { ClaimsModal } from "@/components/ClaimsModal/ClaimsModal";

// vvv Claim parsing stuff (amen)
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

   const parsed = parser.parse(postData?.claimsXml ?? "");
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
   const [replyingToId, setReplyingToId] = useState<number | null>(null);
   const [refreshing, setRefreshing] = useState(false);
   const [comments, setComments] = useState<Comment[]>([]);
   const [_contentLoading, setContentLoading] = useState(false);
   const [claimsModalVisible, setClaimsModalVisible] = useState<boolean>(false);
   const [currentClaims, setCurrentClaims] = useState<any[] | undefined>(undefined);

   const { data: postData, isError, isLoading: postLoading, refetch: refetchPost } = useGetPostQuery(postId);
   const { data: commentsData, isLoading: commentsLoading, refetch: refetchComments } = useGetCommentsQuery(postId);

   const [handleReply] = useReplyToCommentMutation();
   const [handleCreate] = useCreateCommentMutation();
   const [handleDelete] = useDeletePostMutation();

   useFocusEffect(
      useCallback(() => {
         refetchPost();
      }, [refetchPost])
   );

   useEffect(() => {
      const interval = setInterval(async () => {
         await Promise.all([
            refetchPost(),
            refetchComments(),
         ]);
      }, 10000);
      return () => clearInterval(interval);
   }, [refetchPost, refetchComments]);

   useEffect(() => {
      if (commentsData) {
         setComments(commentsData);
      }
   }, [commentsData]);

   useEffect(() => {
      if (postData) {
         setParsing(true);
         setTimeout(() => {
            setSegments(buildRenderableContent(postData));
            setParsing(false);
         }, 0);
      }
   }, [postData]);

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
      } finally {
         setContentLoading(false);
         await onRefresh();
      }
   };

   if (_contentLoading || postLoading) {
      return (
         <View style={tw`flex-1 justify-center items-center`}>
            <ActivityIndicator size="large" color="#000" />
         </View>
      );
   }


   const postComment = async (text: string) => {
      await onPostCommentOrReply(text, replyingToId);
   };

   const onRefresh = async () => {
      setRefreshing(true);
      try {
         await Promise.all([
            refetchPost(),
            refetchComments(),
         ]);
      } finally {
         setRefreshing(false);

      }
   };
   const handleBlurbClick = (claims: ArrayOfClaimWithAnalyzedFactCheck | undefined ) => {
      setCurrentClaims(claims);
      setClaimsModalVisible(true);
   };

   const openModalForId = (id: number) => {
      const claim = postData?.claims.find(c => c.claim.id === id);
      handleBlurbClick(claim ? [claim] : undefined);
   };

   if ((typeof id !== "string" || isNaN(postId) || isError || !postData) && !postLoading) {
      return <PostNotFound id={id}/>;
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

            <ScrollView
               contentContainerStyle={tw`p-4`}
               showsVerticalScrollIndicator={false}
               refreshControl={
                  <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
               }
            >
               {postLoading ? (
                  <View style={tw`flex-1 justify-center items-center`}>
                     <ActivityIndicator size="large" color="#000" />
                  </View>
               ) : (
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
                                    onPress={() => openModalForId(item.link.id)}
                                 >
                                    {item.link.text}
                                 </Text>
                              )
                           )
                           : <Text>{postData.content}</Text>
                        }
                     </Text>

                     <PostMenuModal
                        isVisible={menuVisible}
                        post={postData}
                        user={authUser}
                        onClose={() => setMenuVisible(false)}
                        onEdit={() => {
                           setMenuVisible(false);
                           router.replace(AppRoute.EditPost(postData.id));
                        }}
                        onDelete={() => {
                           router.back();
                           handleDelete(postData);
                        }}
                        onShare={() => {}}
                     />

                     {/* ----------- Fact Check Blurb */}
                     <View style={tw`items-center scale-115`}>
                        <FactCheckBlurb
                           isLoading={false}
                           depth={0}
                           onPress={() => handleBlurbClick(postData.claims)}
                           claims={postData.claims}
                        />
                     </View>

                     <ClaimsModal
                        title="Claims:"
                        visible={claimsModalVisible}
                        onClose={() => {
                           setClaimsModalVisible(false);
                           setCurrentClaims(undefined);
                        }}
                        data={currentClaims}
                     />
                  </>
               )
               }


               <View style={tw`mb-5`} />
               {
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
                        refreshing={refreshing}
                     />
                  )
               }
            </ScrollView>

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
                  postTitle={postData?.title || ""}
                  postDescription={postData?.content || ""}
                  previousComments={comments?.filter(c => c.id !== replyingToId).map(c => c.content) || []}
                  parentComment={comments?.find(c => c.id === replyingToId)?.content || ""}
               />
            </>
         </KeyboardAvoidingView>
      </SafeAreaView>
   );
}
