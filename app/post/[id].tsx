import { Text, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import { CommentInputBar } from "@/components/CommentInput/CommentInputBar/CommentInputBar";
import { CommentInputOverlay } from "@/components/CommentInput/CommentInputOverlay/CommentInputOverlay";
import { useLocalSearchParams } from "expo-router";
import React, { useRef, useState } from "react";
import tw from "@/utility/tw";

const postResponse = {
   title: "A really important study on ducks",
   date: "01/01/2025",
   channel: {
      name: "Biology",
      id: 1
   },
   user: {
      username: "jhondoe",
      id: "1"
   },
   content: [
      { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla nec lorem et dui condimentum faucibus id et lorem. Nunc eu mattis mauris. Nullam vestibulum metus nibh, at hendrerit sapien sagittis at. Maecenas nisi velit, interdum id dolor sit amet, ullamcorper tempus tortor. Nam imperdiet libero nec ullamcorper condimentum. Nam quis nulla sit amet dolor lacinia viverra sit amet a risus. Aenean ut enim vitae nisl aliquam egestas sit amet et ex. Sed vehicula mi non orci hendrerit dignissim. Cras dapibus condimentum est, non porta nibh vulputate nec. " },
      { link: { id: "ref1", text: "citation" } },
      { text: " Nam fermentum elit sed odio volutpat, non viverra ante faucibus. Nulla efficitur, orci non feugiat interdum, dui turpis commodo metus, pharetra hendrerit magna urna sed nunc. Quisque vel lacinia orci, id cursus augue. Donec purus libero, pharetra non malesuada quis, gravida nec est. Maecenas vel tempor leo. Ut ultrices nibh ac justo pharetra convallis. Suspendisse iaculis est vitae leo consectetur lacinia. Mauris cursus luctus diam. In vehicula consequat massa sed imperdiet. In ultricies placerat est, ut bibendum leo vulputate ut. Fusce accumsan felis vitae mauris blandit maximus. Aliquam lacinia urna et ex condimentum consectetur. Donec facilisis porta auctor. " }
   ]
};

export default function Index() {
   const { _id } = useLocalSearchParams();
   // const router = useRouter();

   // Comment field state
   const [overlayVisible, setOverlayVisible] = useState(false);
   const [commentText, setCommentText] = useState("");

   // Refs to control scroll position
   const scrollRef = useRef<ScrollView>(null); // one for the scroll block itself
   const blockRefs = useRef<Record<string, View | null>>({}); // another for the claims blocks

   const scrollToId = (id: string) => {
      const target = blockRefs.current[id];
      const scrollNode = scrollRef.current;
      if (target && scrollNode) {
         target.measure((_x, _y, _width, _height, _pageX, pageY) => {
            // ScrollView.scrollTo uses content coordinates, so we subtract scrollView's offset
            scrollNode.scrollTo({ y: pageY, animated: true });
         });
      }
   };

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
               >{postResponse.title}</Text>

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
                           console.log("Channel Id: " + postResponse.channel.id);
                           // router.push(`/profile/${id}`)
                        }}
                     > !{postResponse.channel.name}</Text>
                     <Text
                        style={tw`font-vegur-medium`}
                     > by
                     </Text>
                     <Text
                        style={tw`font-vegur-bold text-secondary-200`}
                        onPress={() => {
                           console.log("User Id: " + postResponse.channel.id);
                           // router.push(`/profile/${id}`)
                        }}
                     > @{postResponse.user.username}</Text>
                  </Text>
               </View>

               {/* ----------- Date */}
               <Text
                  style={tw`font-vegur-light text-xs mb-5`}
               >{postResponse.date}</Text>

               {/* ----------- Post content */}
               <Text style={tw`flex-row flex-wrap`}>
                  {postResponse.content.map((item, index) => {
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

               <View
                  ref={(ref) => {
                     blockRefs.current["ref1"] = ref;
                  }}
                  style={tw`mt-[1000px] mb-[500px] p-4 bg-gray-200`}
               >
                  <Text>Content block for citation 1</Text>
               </View>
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
