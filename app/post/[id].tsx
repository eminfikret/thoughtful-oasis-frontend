import { Text, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import { CommentInputBar } from "@/components/CommentInput/CommentInputBar/CommentInputBar";
import { CommentInputOverlay } from "@/components/CommentInput/CommentInputOverlay/CommentInputOverlay";
import { useLocalSearchParams } from "expo-router";
import React, { useRef, useState } from "react";
import tw from "@/utility/tw";
import { DetectedClaim, DetectedClaimRef, toVerdict } from "@/components/DetectedClaim/DetectedClaim";
import { AnalysisDto, PostDto } from "@/types/posts";
import { normalize } from "@/utility/normalize";

const MOCK_POST: PostDto = {
   
   "id": 1,
   "title": "Brocolli is a fruit",
   "channelId": 1,
   "content": "Broccoli is a fruit. I really like the weather lately. The weather is great. I don't know what else to say. Also, lemons are citrus fruits. I think that we should all go to the beach.",
   "authorId": 1,
   "createdAt": "2025-06-02T16:07:08.961613Z",
   "updatedAt": "2025-06-02T16:07:08.961613Z",
   "votes": {
      "upvotes": 0,
      "downvotes": 0,
      "score": 0
   },
   "claims": [
      {
         "claim": {
            "id": 5,
            "extractedClaim": "Broccoli is a fruit.",
            "sourceType": "comment",
            "createdAt": "2025-06-02T16:07:09.446969Z",
            "claimIndex": 1
         },
         "factCheck": {
            "id": 5,
            "verdict": "contradicted",
            "summary": "The claim that broccoli is a fruit is contradicted by the available evidence. The Wikipedia article on Broccoli states, \"Broccoli (Brassica oleracea var. italica) is an edible green plant in the cabbage family... whose large flowering head, stalk and small associated leaves are eaten as a vegetable.\" The evidence specifically states that Broccoli is eaten as a \"vegetable\".",
            "createdAt": "2025-06-02T16:07:10.567530Z",
            "sources": [
               {
                  "id": 13,
                  "url": "https://en.wikipedia.org/wiki/Broccoli",
                  "title": "Broccoli",
                  "description": "Broccoli (Brassica oleracea var. italica) is an edible green plant in the cabbage family (family Brassicaceae, genus Brassica) whose large flowering head, stalk and small associated leaves are eaten as a vegetable. Broccoli is classified in the Italica cultivar group of the species Brassica oleracea. Broccoli has large flower heads, or florets, usually dark green, arranged in a tree-like structure branching out from a thick stalk, which is usually light green. The mass of flower heads is surrounded by leaves. Broccoli resembles cauliflower, which is a different but closely related cultivar group of the same Brassica species."
               },
               {
                  "id": 14,
                  "url": "https://en.wikipedia.org/wiki/Broccolini",
                  "title": "Broccolini",
                  "description": "The entire vegetable (leaves, young stems, unopened flower shoots, and flowers) is edible. Its flavor is sweet, with notes of both broccoli and asparagus, although it is not closely related to the latter."
               },
               {
                  "id": 15,
                  "url": "https://en.wikipedia.org/wiki/Broccoli",
                  "title": "Broccoli",
                  "description": "Broccoli is very similar to cauliflower, but unlike it, its floral buds are well-formed and clearly visible. The inflorescence grows at the end of a central, thick stem and is dark green. Violet, yellow or even white heads have been created, but these varieties are rare. The flowers are yellow with four petals."
               }
            ]
         }
      },
      {
         "claim": {
            "id": 6,
            "extractedClaim": "Lemons are citrus fruits.",
            "sourceType": "comment",
            "createdAt": "2025-06-02T16:07:10.569769Z",
            "claimIndex": 2
         },
         "factCheck": {
            "id": 6,
            "verdict": "supported",
            "summary": "The claim that lemons are citrus fruits is supported by the available evidence. The Wikipedia article on \"Citrus\" states, \"More acidic citrus, such as lemons and limes, are generally not eaten on their own.\" This directly identifies lemons as a type of citrus fruit.",
            "createdAt": "2025-06-02T16:07:11.581969Z",
            "sources": [
               {
                  "id": 16,
                  "url": "https://en.wikipedia.org/wiki/Lime%20%28fruit%29",
                  "title": "Lime (fruit)",
                  "description": "A lime is a citrus fruit, which is typically round, green in color,  in diameter, and contains acidic juice vesicles."
               },
               {
                  "id": 17,
                  "url": "https://en.wikipedia.org/wiki/Lime%20%28fruit%29",
                  "title": "Lime (fruit)",
                  "description": "There are several species of citrus trees whose fruits are called limes, including the Key lime (Citrus aurantiifolia), Persian lime, Makrut lime, calamansi limes, finger limes, blood limes, limequats, and desert lime. Limes are a rich source of vitamin C, are sour, and are often used to accent the flavours of foods and beverages. They are grown year-round. Plants with fruit called \"limes\" have diverse genetic origins; limes do not form a monophyletic group. The term lime originated in other languages (from French lime, from Arabic līma, from Persian līmū, \"lemon\")."
               },
               {
                  "id": 18,
                  "url": "https://en.wikipedia.org/wiki/Citrus",
                  "title": "Citrus",
                  "description": "Many citrus fruits, such as oranges, tangerines, grapefruits, and clementines, are generally eaten fresh. They are typically peeled and can be easily split into segments. Grapefruit is more commonly halved and eaten out of the skin with a spoon. Special spoons (grapefruit spoons) with serrated tips are designed for this purpose. Orange and grapefruit juices are also popular breakfast beverages. More acidic citrus, such as lemons and limes, are generally not eaten on their own. Meyer lemons can be eaten out of hand with the fragrant skin; they are both sweet and sour. Lemonade or limeade are popular beverages prepared by diluting the juices of these fruits and adding sugar. Lemons and limes are also used in cooked dishes, or sliced and used as garnishes. Their juice is used as an ingredient in a variety of dishes; it can commonly be found in salad dressings and squeezed over cooked fish, meat, or vegetables."
               }
            ]
         }
      }
   ]
};

type ParsedContent =
   | { text: string }
   | { link: { id: number; text: string } };

const findMatchInContent = (content: string, normalizedClaim: string): { start: number; end: number } | null => {
   for (let i = 0; i < content.length; i++) {
      for (let len = 1; len <= content.length - i; len++) {
         const slice = content.slice(i, i + len);
         if (normalize(slice) === normalizedClaim) {
            return { start: i, end: i + len };
         }
      }
   }
   return null;
};

const buildRenderableContent = (content: string, analysis: AnalysisDto[]): ParsedContent[] => {
   const matches: {
      start: number;
      end: number;
      id: number;
      text: string;
   }[] = [];

   // where does each claim appear (first time)
   for (const current of analysis) {
      const { id, extractedClaim } = current.claim;
      const normalizedClaim = normalize(extractedClaim);

      const match = findMatchInContent(content, normalizedClaim);
      if (match) {
         matches.push({
            ...match,
            id,
            text: content.slice(match.start, match.end),
         });
      } else {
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
      segments.push({ link: { id: match.id, text: match.text } });
      cursor = match.end;
   }

   // push remaining text, taking into account position
   if (cursor < content.length) {
      segments.push({ text: content.slice(cursor) });
   }

   return segments;
};

export default function Index() {
   const { _id } = useLocalSearchParams();
   // const router = useRouter();

   // Comment field state
   const [overlayVisible, setOverlayVisible] = useState(false);
   const [commentText, setCommentText] = useState("");

   // Refs to control scroll position
   const scrollRef = useRef<ScrollView>(null); // one for the scroll block itself
   const blockRefs = useRef<Record<string, DetectedClaimRef | null | null>>({}); // another for the claims blocks

   const scrollToId = (id: number) => {
      const target = blockRefs.current[id];
      if (target && scrollRef.current) {
         target.measure((_x, _y, _w, _h, _px, pageY) => {
            scrollRef.current?.scrollTo({ y: pageY - 150, animated: true });
            target.animateHighlight();
         });
      }
   };

   const segments = buildRenderableContent(MOCK_POST.content, MOCK_POST.claims);
   const postDate: Date = new Date(MOCK_POST.createdAt);

   return (
      <KeyboardAvoidingView
         behavior={Platform.OS === "ios" ? "padding" : undefined}
         style={tw`flex-1`}
      >
         <SafeAreaView style={tw`flex-1 relative bg-primary-100`}>
            {/* -------------- Navbar */}
            <TopNavbar
               topLeftItem={"back"}
               showSearchIcon={true}
            />
            <ScrollView ref={scrollRef} contentContainerStyle={tw`p-4`}>
               {/* ----------- Title */}
               <Text
                  style={tw`font-vegur-bold text-3xl`}
               >{MOCK_POST.title}</Text>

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
                           console.log("Channel Id: " + MOCK_POST.channelId);
                           // router.push(`/profile/${id}`)
                        }}
                     > !{MOCK_POST.channelId}</Text>
                     <Text
                        style={tw`font-vegur-medium`}
                     > by
                     </Text>
                     <Text
                        style={tw`font-vegur-bold text-secondary-200`}
                        onPress={() => {
                           console.log("User Id: " + MOCK_POST.channelId);
                           // router.push(`/profile/${id}`)
                        }}
                     > @{MOCK_POST.channelId}</Text>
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
                              style={tw`text-blue-500 underline`}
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
               <Text
                  style={tw`text-blue-500 underline`}
               ></Text>

               {/* ----------- Claims */}
               {MOCK_POST.claims.map((item, index) => {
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

            <CommentInputOverlay
               visible={overlayVisible}
               value={commentText}
               onChange={setCommentText}
               onDismiss={() => setOverlayVisible(false)}
               onSubmit={(text) => console.log(text)}
            />
         </SafeAreaView>
      </KeyboardAvoidingView>
   );
}
