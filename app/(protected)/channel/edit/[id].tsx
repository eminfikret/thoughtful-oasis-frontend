import React, { useMemo } from "react";
import {
   Text, TextInput, View,
   TouchableWithoutFeedback, Keyboard, KeyboardAvoidingView, Platform, ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useForm, Controller } from "react-hook-form";
import { useLocalSearchParams, router } from "expo-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { useGetChannelQuery, useUpdateChannelMutation } from "@/redux/api/channelsApi";
import tw from "@/utility/tw";
import {UpdateChannel, UpdateChannelSchema} from "@/schemas/channelSchema";
import { TopNavbar } from "@/components/TopNavbar/TopNavbar";
import { Button } from "@/components/Button/Button";
import { AppRoute } from "@/constants/routes";
import {ChannelNotFound} from "@/components/NotFound/ChannelNotFound";

export default function Index() {
   const { id } = useLocalSearchParams();
   const channelId = typeof id === "string" && !isNaN(Number(id)) ?
      Number(id) : undefined;

   const {
      data: channel,
      isLoading: isChannelLoading,
      isError: isChannelError,
   } = useGetChannelQuery(channelId, {
      skip: isNaN(channelId),
   });

   const [updateChannel] = useUpdateChannelMutation();

   const {
      control,
      handleSubmit,
      setError,
      formState: { errors, isValid, isDirty, isSubmitting },
   } = useForm<UpdateChannel>({
      resolver: zodResolver(UpdateChannelSchema),
      defaultValues: useMemo(() => ({
         name: channel?.name ?? "",
         description: channel?.description ?? "",
      }), [channel]),
      mode: "onChange",
   });

   const onSubmit = async (data: UpdateChannel) => {
      await updateChannel({ id: channelId, data }).unwrap().then(async () => {
         router.replace(AppRoute.Channel(channelId));
      }).catch((error) => {
         setError("name", { message: error.data.error });
      });
   };

   const canSubmit = isValid && isDirty && !isSubmitting;

   if ((typeof id !== "string" || isNaN(channelId) || isChannelError || !channel) && !isChannelLoading) {
      return <ChannelNotFound id={postId}/>;
   }

   return (
      <SafeAreaView style={tw`flex-1 bg-primary-100`}>
         <TopNavbar topLeftItem="cross" showSearchIcon />

         {isChannelLoading ? (
            <View style={tw`flex-1 justify-center items-center`}>
               <ActivityIndicator size="large" color="#000" />
            </View>
         ) : (
            <KeyboardAvoidingView
               behavior={Platform.OS === "ios" ? "padding" : undefined}
               style={tw`flex-1`}
            >
               <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                  <View style={tw`flex-1`}>
                     <View style={tw`flex-1 p-5 gap-5 pb-24`}>
                        <Controller
                           control={control}
                           name="name"
                           render={({ field }) => (
                              <>
                                 <TextInput
                                    placeholder="e.g. Climate Science"
                                    placeholderTextColor={tw.color("text-primary-300")}
                                    value={field.value}
                                    onChangeText={field.onChange}
                                    style={tw`text-4xl font-vegur-bold text-secondary-300 border-b-2 border-secondary-200 pb-4`}
                                 />
                                 {errors.name && (
                                    <Text style={tw`font-vegur text-falsey  text-sm mt-1`}>{errors.name.message}</Text>
                                 )}
                              </>
                           )}
                        />

                        <Controller
                           control={control}
                           name="description"
                           render={({ field }) => (
                              <>
                                 <TextInput
                                    placeholder="e.g. A space to discuss and verify emerging climate facts."
                                    placeholderTextColor={tw.color("text-primary-300")}
                                    value={field.value}
                                    textAlignVertical="top"
                                    onChangeText={field.onChange}
                                    multiline
                                    style={tw`flex-1 text-xl font-vegur text-secondary-300`}
                                 />
                                 {errors.description && (
                                    <Text style={tw`font-vegur text-falsey text-sm mt-1`}>{errors.description.message}</Text>
                                 )}
                              </>
                           )}
                        />
                     </View>

                     <View style={tw`absolute bottom-5 left-5 right-5`}>
                        <Button
                           variant="secondary"
                           disabled={!canSubmit}
                           onPress={handleSubmit(onSubmit)}
                        >
                           <Text style={tw`text-lg font-vegur-bold text-white`}>
                              {isSubmitting ? "Editing..." : "Edit Channel"}
                           </Text>
                        </Button>
                     </View>
                  </View>

               </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
         )}
      </SafeAreaView>
   );
}
