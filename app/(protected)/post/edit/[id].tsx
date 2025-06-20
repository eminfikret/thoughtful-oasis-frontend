import React, { useMemo } from "react";
import {
   View,
   ScrollView,
   KeyboardAvoidingView,
   Platform,
   Text,
   TextInput, TouchableWithoutFeedback, Keyboard, ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Controller, useForm } from "react-hook-form";
import { router, useLocalSearchParams } from "expo-router";
import { zodResolver } from "@hookform/resolvers/zod";

import tw from "@/utility/tw";

import { useGetPostQuery, useUpdatePostMutation } from "@/redux/api/postsApi";
import { useAnalyseClaim } from "@/hooks/claim/useAnalyseClaim";

import { UpdatePost, UpdatePostSchema } from "@/schemas/postSchema";

import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import { Button } from "@/components/Button/Button";
import { PanelGroup } from "@/components/Panel/Group/PanelGroup";
import { Panel } from "@/components/Panel/Panel";
import { PanelDivider } from "@/components/Panel/Divider/PanelDivider";
import { ChannelDropdown } from "@/components/Channel/Dropdown/ChannelDropdown";
import { DetectedClaim } from "@/components/DetectedClaim/DetectedClaim";
import { PostNotFound } from "@/components/NotFound/PostNotFound";
import { AppRoute } from "@/constants/routes";

export default function Index() {
   const { id } = useLocalSearchParams();
   const postId = typeof id === "string" ? parseInt(id, 10) : NaN;

   const { data: post, isError, isLoading } = useGetPostQuery(postId, {
      skip: isNaN(postId),
   });

   const [updatePost] = useUpdatePostMutation();

   const { control, watch, formState: { errors, isDirty, isSubmitting }, handleSubmit } = useForm<UpdatePost>({
      resolver: zodResolver(UpdatePostSchema),
      mode: "onChange",
      defaultValues: useMemo(() => ({
         title: post?.title ?? "",
         content: post?.content ?? "",
      }), [post]),
   });

   const { content, title } = watch();

   const onSubmit = async (formData: UpdatePost) => {
      await updatePost({ id: postId, data: formData }).unwrap().then(async () => {
         router.replace(AppRoute.Post(postId));
      }).catch((_err: any) => { });
   };

   const isContentChanged = content !== post?.content;
   const formattedText = `POST TITLE: ${title}\nPOST DESCRIPTION: ${content}`;
   const { analysedClaims, isAnalysing } = useAnalyseClaim(formattedText, 1000, !isContentChanged);
   const claims = isContentChanged ? analysedClaims?.results : post?.claims;

   const hasNoContent = !content?.trim();
   const hasNoClaims = !Array.isArray(claims) || claims.length === 0;

   const canSubmit = isDirty && !isSubmitting && !isAnalysing && Array.isArray(claims);

   if (isError && !isLoading) {
      return <PostNotFound id={id} />;
   }

   return (
      <SafeAreaView style={tw`flex-1 bg-primary-100`}>
         <TopNavbar topLeftItem="cross" showSearchIcon />

         {isLoading ? (
            <View style={tw`flex-1 justify-center items-center`}>
               <ActivityIndicator size="large" color="#000" />
            </View>
         ) : (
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
                           <ChannelDropdown placeholder={post?.channel.name} disabled />

                           <Button
                              variant="secondary"
                              size="medium"
                              style={tw`bg-secondary-200 w-32 h-10 py-0`}
                              disabled={!canSubmit}
                              onPress={handleSubmit(onSubmit)}
                           >
                              <Text style={tw`text-lg font-vegur-bold text-primary-100`}>
                                 {isSubmitting ? "Reposting..." : "Repost"}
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
                        claims.map((item, index) => (
                           <View key={item.claim.id} style={tw`mb-4`}>
                              <DetectedClaim
                                 enumeration={index + 1}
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
         )}
      </SafeAreaView>
   );
};