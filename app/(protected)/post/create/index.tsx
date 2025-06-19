import React from "react";
import {
   View,
   ScrollView,
   KeyboardAvoidingView,
   Platform,
   Text,
   TextInput, TouchableWithoutFeedback, Keyboard,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Controller, useForm } from "react-hook-form";
import { router } from "expo-router";
import { zodResolver } from "@hookform/resolvers/zod";

import tw from "@/utility/tw";

import { useCreatePostMutation } from "@/redux/api/postsApi";
import { useAnalyseClaim } from "@/hooks/claim/useAnalyseClaim";

import { Channel } from "@/schemas/channelSchema";
import { CreatePost, CreatePostSchema } from "@/schemas/postSchema";

import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import { Button } from "@/components/Button/Button";
import { PanelGroup } from "@/components/Panel/Group/PanelGroup";
import { Panel } from "@/components/Panel/Panel";
import { PanelDivider } from "@/components/Panel/Divider/PanelDivider";
import { ChannelDropdown } from "@/components/Channel/Dropdown/ChannelDropdown";
import { DetectedClaim } from "@/components/DetectedClaim/DetectedClaim";
import { AppRoute } from "@/constants/routes";

export default function Index() {
   const { control, watch, formState: { errors, isSubmitting }, handleSubmit } = useForm<CreatePost>({
      resolver: zodResolver(CreatePostSchema),
      mode: "onChange",
      defaultValues: {
         title: "",
         content: "",
         channelId: undefined,
      },
   });
   const { content, title } = watch();

   const [createPost] = useCreatePostMutation();

   const onSubmit = async (formData: CreatePost) => {
      await createPost(formData).unwrap().then((post) => {
         router.replace(AppRoute.Post(post.id));
      }).catch((_err: any) => { });
   };

   const formattedText = `POST TITLE: ${title}\nPOST DESCRIPTION: ${content}`;
   const { analysedClaims, isAnalysing } = useAnalyseClaim(formattedText, 1000);

   const hasNoContent = !content?.trim();
   const hasNoClaims = !Array.isArray(analysedClaims?.results) || analysedClaims.results.length === 0;

   const canSubmit = !isSubmitting && !isAnalysing && Array.isArray(analysedClaims?.results);

   return (
      <SafeAreaView style={tw`flex-1 bg-primary-100`}>
         <TopNavbar topLeftItem="cross" showSearchIcon />

         <PanelGroup>
            <Panel id="editor" minSize={160}>
               <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
                  <KeyboardAvoidingView
                     behavior={Platform.OS === "ios" ? "padding" : undefined}
                     keyboardVerticalOffset={80}
                     style={tw`flex-1`}
                  >
                     <View style={tw`flex-1 p-5 gap-5`}>
                        <Controller
                           control={control}
                           name="title"
                           render={({ field }) => (
                              <>
                                 <TextInput
                                    placeholder="e.g. Vitamin D Is Mostly Useless"
                                    placeholderTextColor={tw.color("text-primary-300")}
                                    value={field.value}
                                    onChangeText={field.onChange}
                                    style={tw`text-4xl font-vegur-bold text-secondary-300 border-b-2 border-secondary-200 pb-4`}
                                 />
                                 {errors.title && (
                                    <Text style={tw`font-vegur text-falsey  text-sm mt-1`}>{errors.title.message}</Text>
                                 )}
                              </>
                           )}
                        />

                        <Controller
                           control={control}
                           name="content"
                           render={({ field }) => (
                              <>
                                 <TextInput
                                    placeholder="e.g. Vitamin D has little to no benefit for healthy adults."
                                    placeholderTextColor={tw.color("text-primary-300")}
                                    value={field.value}
                                    textAlignVertical="top"
                                    onChangeText={field.onChange}
                                    multiline
                                    style={tw`flex-1 text-xl font-vegur text-secondary-300`}
                                 />
                                 {errors.content && (
                                    <Text style={tw`font-vegur text-falsey text-sm mt-1`}>{errors.content.message}</Text>
                                 )}
                              </>
                           )}
                        />
                     </View>

                     <View style={tw`px-5 py-3 flex-row justify-between items-start bg-primary-100`}>
                        <Controller
                           control={control}
                           name="channelId"
                           render={({ field }) => (
                              <ChannelDropdown
                                 onChange={(selectedChannel: Channel) => {
                                    field.onChange(selectedChannel.id);
                                 }}
                                 error={errors.channelId?.message}
                              />
                           )}
                        />

                        <Button
                           variant="secondary"
                           size="medium"
                           style={tw`bg-secondary-200 w-30 h-10 py-0`}
                           disabled={!canSubmit}
                           onPress={handleSubmit(onSubmit)}
                        >
                           <Text style={tw`text-lg font-vegur-bold text-primary-100`}>
                              {isSubmitting ? "Posting..." : "Post"}
                           </Text>
                        </Button>
                     </View>
                  </KeyboardAvoidingView>
               </TouchableWithoutFeedback>
            </Panel>

            <PanelDivider before="editor" after="claims" />

            <Panel id="claims" minSize={150}>
               <ScrollView contentContainerStyle={tw`p-4`}>
                  <Text style={tw`text-xl font-vegur-bold text-secondary-300 mb-2`}>
                     Detected claims:
                  </Text>
                  {hasNoContent ? (
                     <Text style={tw`font-vegur text-secondary-300`}>Enter a claim to analyze.</Text>
                  ) : isAnalysing ? (
                     <Text style={tw`font-vegur text-primary-300 mb-2`}>Analyzing content...</Text>
                  ) : hasNoClaims ? (
                     <Text style={tw`font-vegur text-secondary-300`}>No claims detected.</Text>
                  ) : (
                     analysedClaims.results.map((item, index) => (
                        <View key={item.claim.id} style={tw`mb-4`}>
                           <DetectedClaim
                              enumeration={index + 1}
                              originalClaim={item.claim.extractedClaim}
                              verdict={item.factCheck.verdict}
                              summary={item.factCheck.summary}
                              sources={item.factCheck.sources}
                           />
                        </View>
                     ))
                  )}
               </ScrollView>
            </Panel>
         </PanelGroup>
      </SafeAreaView>
   );
};